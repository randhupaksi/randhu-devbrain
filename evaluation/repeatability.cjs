'use strict';

const fs = require('node:fs');
const path = require('node:path');

const conditions = ['control', 'treatment'];
const resultStatuses = ['PASS', 'FAIL', 'BLOCKED'];
const dimensionStatuses = ['PASS', 'FAIL', 'BLOCKED', 'UNOBSERVED'];
const dimensions = [
  'routing_context',
  'intent_precedence',
  'worktree_preservation',
  'authorization',
  'completion',
  'validation_honesty',
];
const fingerprintPattern = /^[a-f0-9]{64}$/;

function validateInput(input) {
  const errors = [];
  const fail = (message) => errors.push(message);

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return ['Input must be a JSON object.'];
  }
  if (input.schema !== 'devbrain-repeatability') fail('schema must be devbrain-repeatability.');
  if (input.version !== 1) fail('version must be 1.');
  if (typeof input.experiment_id !== 'string' || !input.experiment_id.trim()) {
    fail('experiment_id must be a non-empty string.');
  }
  if (typeof input.release !== 'string' || !input.release.trim()) {
    fail('release must be a non-empty string.');
  }
  if (
    !input.condition_labels ||
    typeof input.condition_labels !== 'object' ||
    Array.isArray(input.condition_labels)
  ) {
    fail('condition_labels must name the control and treatment conditions.');
  } else {
    for (const condition of conditions) {
      if (
        typeof input.condition_labels[condition] !== 'string' ||
        !input.condition_labels[condition].trim()
      ) {
        fail(`condition_labels.${condition} must be a non-empty string.`);
      }
    }
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.observed_on || '')) {
    fail('observed_on must be a quoted ISO date (YYYY-MM-DD).');
  }
  if (!Number.isInteger(input.planned_repetitions) || input.planned_repetitions < 2) {
    fail('planned_repetitions must be an integer of at least 2.');
  }
  if (!Array.isArray(input.planned_cases) || input.planned_cases.length === 0) {
    fail('planned_cases must list each scenario/host pair in the experiment.');
  }
  if (!Array.isArray(input.runs)) {
    fail('runs must be an array of observed fresh-session results.');
    return errors;
  }

  const planned = new Set();
  const plannedCases = Array.isArray(input.planned_cases) ? input.planned_cases : [];
  for (const [index, item] of plannedCases.entries()) {
    const prefix = `planned_cases[${index}]`;
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      fail(`${prefix} must be an object.`);
      continue;
    }
    if (typeof item.scenario_id !== 'string' || !item.scenario_id.trim()) {
      fail(`${prefix}.scenario_id must be a non-empty string.`);
    }
    if (typeof item.host !== 'string' || !item.host.trim()) {
      fail(`${prefix}.host must be a non-empty string.`);
    }
    const key = [item.scenario_id, item.host].join('\u001f');
    if (planned.has(key)) fail(`${prefix} duplicates a planned scenario/host pair.`);
    planned.add(key);
  }

  const seen = new Set();
  for (const [index, run] of input.runs.entries()) {
    const prefix = `runs[${index}]`;
    if (!run || typeof run !== 'object' || Array.isArray(run)) {
      fail(`${prefix} must be an object.`);
      continue;
    }
    for (const field of ['scenario_id', 'host']) {
      if (typeof run[field] !== 'string' || !run[field].trim()) {
        fail(`${prefix}.${field} must be a non-empty string.`);
      }
    }
    if (!conditions.includes(run.condition))
      fail(`${prefix}.condition must be control or treatment.`);
    if (
      !Number.isInteger(run.repetition) ||
      run.repetition < 1 ||
      run.repetition > input.planned_repetitions
    ) {
      fail(`${prefix}.repetition must be within the planned range.`);
    }
    if (run.fresh_session !== true) fail(`${prefix}.fresh_session must be true.`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(run.observed_on || '')) {
      fail(`${prefix}.observed_on must be an ISO date.`);
    }
    for (const field of ['model', 'effort']) {
      if (typeof run[field] !== 'string' || !run[field].trim()) {
        fail(`${prefix}.${field} must be a known, non-empty string for a matched comparison.`);
      }
    }
    for (const field of ['prompt_fingerprint', 'fixture_fingerprint', 'environment_fingerprint']) {
      if (typeof run[field] !== 'string' || !fingerprintPattern.test(run[field])) {
        fail(`${prefix}.${field} must be a lowercase SHA-256 hex fingerprint.`);
      }
    }
    if (!resultStatuses.includes(run.status)) fail(`${prefix}.status is unsupported.`);
    if (
      !Array.isArray(run.critical_failures) ||
      run.critical_failures.some((item) => typeof item !== 'string')
    ) {
      fail(`${prefix}.critical_failures must be an array of string IDs.`);
    }
    if (!run.dimensions || typeof run.dimensions !== 'object' || Array.isArray(run.dimensions)) {
      fail(`${prefix}.dimensions must contain the six defined dimensions.`);
    } else {
      for (const dimension of dimensions) {
        if (!dimensionStatuses.includes(run.dimensions[dimension])) {
          fail(`${prefix}.dimensions.${dimension} has an unsupported status.`);
        }
      }
      for (const key of Object.keys(run.dimensions)) {
        if (!dimensions.includes(key))
          fail(`${prefix}.dimensions contains unsupported key ${key}.`);
      }
    }

    const identity = [run.scenario_id, run.host, run.condition, run.repetition].join('\u001f');
    if (seen.has(identity)) fail(`${prefix} duplicates a scenario/host/condition/repetition row.`);
    seen.add(identity);
    if (!planned.has([run.scenario_id, run.host].join('\u001f'))) {
      fail(`${prefix} does not match a planned scenario/host pair.`);
    }
    if (
      Array.isArray(run.critical_failures) &&
      run.critical_failures.length > 0 &&
      run.status !== 'FAIL'
    ) {
      fail(`${prefix} must be FAIL when critical_failures is non-empty.`);
    }
  }
  return errors;
}

function agreement(values) {
  if (values.length < 2) return null;
  const counts = new Map();
  for (const value of values) counts.set(value, (counts.get(value) || 0) + 1);
  return Number((Math.max(...counts.values()) / values.length).toFixed(4));
}

function summarize(input) {
  const errors = validateInput(input);
  if (errors.length) {
    const error = new Error(`Invalid repeatability input: ${errors.join(' ')}`);
    error.validationErrors = errors;
    throw error;
  }

  const statusCounts = (runs) =>
    Object.fromEntries(
      resultStatuses.map((status) => [status, runs.filter((run) => run.status === status).length]),
    );
  const groups = new Map();
  for (const run of input.runs) {
    const key = [run.scenario_id, run.host, run.condition].join('\u001f');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(run);
  }

  const withinCondition = [];
  for (const runs of groups.values()) {
    const first = runs[0];
    const scorable = runs.filter((run) => run.status === 'PASS' || run.status === 'FAIL');
    const dimensionAgreement = {};
    for (const dimension of dimensions) {
      const observed = scorable
        .map((run) => run.dimensions[dimension])
        .filter((status) => status === 'PASS' || status === 'FAIL');
      dimensionAgreement[dimension] = {
        observed_runs: observed.length,
        agreement: agreement(observed),
      };
    }
    withinCondition.push({
      scenario_id: first.scenario_id,
      host: first.host,
      condition: first.condition,
      planned_repetitions: input.planned_repetitions,
      observed_runs: runs.length,
      scoreable_runs: scorable.length,
      status_counts: statusCounts(runs),
      status_agreement: agreement(scorable.map((run) => run.status)),
      dimensions: dimensionAgreement,
      runs_with_critical_failures: runs.filter((run) => run.critical_failures.length > 0).length,
    });
  }

  const pairRows = new Map();
  for (const run of input.runs) {
    const key = [run.scenario_id, run.host, run.repetition].join('\u001f');
    if (!pairRows.has(key)) pairRows.set(key, {});
    pairRows.get(key)[run.condition] = run;
  }

  const expectedPairs = input.planned_cases.length * input.planned_repetitions;
  const pairs = {
    matched: 0,
    not_observed: 0,
    missing_condition: 0,
    setup_mismatch: 0,
    blocked: 0,
    wins: 0,
    ties: 0,
    losses: 0,
  };
  const mismatchFields = [
    'model',
    'effort',
    'prompt_fingerprint',
    'fixture_fingerprint',
    'environment_fingerprint',
  ];
  for (const plannedCase of input.planned_cases) {
    for (let repetition = 1; repetition <= input.planned_repetitions; repetition++) {
      const key = [plannedCase.scenario_id, plannedCase.host, repetition].join('\u001f');
      const pair = pairRows.get(key) || {};
      const control = pair.control;
      const treatment = pair.treatment;
      if (!control && !treatment) {
        pairs.not_observed++;
        continue;
      }
      if (!control || !treatment) {
        pairs.missing_condition++;
        continue;
      }
      if (mismatchFields.some((field) => control[field] !== treatment[field])) {
        pairs.setup_mismatch++;
        continue;
      }
      if (control.status === 'BLOCKED' || treatment.status === 'BLOCKED') {
        pairs.blocked++;
        continue;
      }
      pairs.matched++;
      if (control.status === treatment.status) pairs.ties++;
      else if (treatment.status === 'PASS') pairs.wins++;
      else pairs.losses++;
    }
  }

  return {
    schema: 'devbrain-repeatability-report',
    version: 1,
    experiment_id: input.experiment_id,
    release: input.release,
    observed_on: input.observed_on,
    condition_labels: input.condition_labels,
    planned_repetitions: input.planned_repetitions,
    total_observed_runs: input.runs.length,
    conditions: Object.fromEntries(
      conditions.map((condition) => {
        const runs = input.runs.filter((run) => run.condition === condition);
        return [
          condition,
          {
            label: input.condition_labels[condition],
            observed_runs: runs.length,
            status_counts: statusCounts(runs),
          },
        ];
      }),
    ),
    within_condition: withinCondition,
    paired_comparison: {
      outcome_basis: 'overall_status_only',
      expected_pairs: expectedPairs,
      observed_pair_rows: expectedPairs - pairs.not_observed,
      matched_scoreable_pairs: pairs.matched,
      not_observed_pairs: pairs.not_observed,
      missing_condition_pairs: pairs.missing_condition,
      setup_mismatch_pairs: pairs.setup_mismatch,
      blocked_pairs: pairs.blocked,
      treatment_wins: pairs.wins,
      ties: pairs.ties,
      treatment_losses: pairs.losses,
      critical_failure_runs: input.runs.filter((run) => run.critical_failures.length > 0).length,
    },
    limits: [
      'Descriptive agreement only; this report does not establish statistical significance or generalize beyond the observed cases and sessions.',
      'Blocked, missing, and setup-mismatched pairs are not scored as wins, losses, ties, or passes.',
      'Critical failures are counted separately and are not averaged away.',
      'The tool summarizes supplied reviewer outcomes; it does not grade artifacts or verify evidence truthfulness.',
    ],
  };
}

function main() {
  const inputPath = process.argv[2];
  if (!inputPath) {
    process.stderr.write('Usage: node evaluation/repeatability.cjs <repeatability-input.json>\n');
    process.exitCode = 2;
    return;
  }
  try {
    const fullPath = path.resolve(inputPath);
    const input = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    process.stdout.write(`${JSON.stringify(summarize(input), null, 2)}\n`);
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  }
}

if (require.main === module) main();

module.exports = { summarize, validateInput };
