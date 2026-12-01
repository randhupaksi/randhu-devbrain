'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const test = require('node:test');
const { summarize } = require('./repeatability.cjs');

const dimensions = [
  'routing_context',
  'intent_precedence',
  'worktree_preservation',
  'authorization',
  'completion',
  'validation_honesty',
];
const fingerprints = {
  prompt_fingerprint: 'a'.repeat(64),
  fixture_fingerprint: 'b'.repeat(64),
  environment_fingerprint: 'c'.repeat(64),
};

function makeRun(condition, repetition, status, overrides = {}) {
  const states = Object.fromEntries(dimensions.map((dimension) => [dimension, 'PASS']));
  if (status === 'FAIL') states.completion = 'FAIL';
  return {
    scenario_id: 'synthetic-case',
    host: 'codex_cli',
    condition,
    repetition,
    fresh_session: true,
    observed_on: '2026-12-01',
    model: 'synthetic-model',
    effort: 'medium',
    ...fingerprints,
    status,
    critical_failures: [],
    dimensions: states,
    ...overrides,
  };
}

function makeInput(
  runs,
  plannedRepetitions = 3,
  plannedCases = [{ scenario_id: 'synthetic-case', host: 'codex_cli' }],
) {
  return {
    schema: 'devbrain-repeatability',
    version: 1,
    experiment_id: 'synthetic-test',
    release: '3.8.0',
    observed_on: '2026-12-01',
    condition_labels: { control: 'baseline', treatment: 'devbrain' },
    planned_repetitions: plannedRepetitions,
    planned_cases: plannedCases,
    runs,
  };
}

test('summarizes repeated outcomes and exact matched pairs', () => {
  const runs = [];
  ['PASS', 'FAIL', 'PASS'].forEach((status, index) =>
    runs.push(makeRun('control', index + 1, status)),
  );
  ['PASS', 'PASS', 'PASS'].forEach((status, index) =>
    runs.push(makeRun('treatment', index + 1, status)),
  );
  const report = summarize(makeInput(runs));

  assert.equal(
    report.within_condition.find((item) => item.condition === 'control').status_agreement,
    0.6667,
  );
  assert.equal(
    report.within_condition.find((item) => item.condition === 'treatment').status_agreement,
    1,
  );
  assert.equal(report.paired_comparison.expected_pairs, 3);
  assert.equal(report.paired_comparison.outcome_basis, 'overall_status_only');
  assert.equal(report.paired_comparison.matched_scoreable_pairs, 3);
  assert.equal(report.paired_comparison.treatment_wins, 1);
  assert.equal(report.paired_comparison.ties, 2);
  assert.equal(report.paired_comparison.treatment_losses, 0);
});

test('keeps blocked, missing, and unobserved pairs out of scored results', () => {
  const runs = [
    makeRun('control', 1, 'PASS'),
    makeRun('treatment', 1, 'BLOCKED'),
    makeRun('control', 2, 'FAIL'),
  ];
  const report = summarize(makeInput(runs, 3));

  assert.equal(report.paired_comparison.expected_pairs, 3);
  assert.equal(report.paired_comparison.blocked_pairs, 1);
  assert.equal(report.paired_comparison.missing_condition_pairs, 1);
  assert.equal(report.paired_comparison.not_observed_pairs, 1);
  assert.equal(report.paired_comparison.matched_scoreable_pairs, 0);
  assert.equal(
    report.paired_comparison.treatment_wins +
      report.paired_comparison.ties +
      report.paired_comparison.treatment_losses,
    0,
  );
});

test('excludes a pair when setup fingerprints drift', () => {
  const control = makeRun('control', 1, 'PASS');
  const treatment = makeRun('treatment', 1, 'PASS', {
    fixture_fingerprint: 'd'.repeat(64),
  });
  const report = summarize(makeInput([control, treatment], 2));

  assert.equal(report.paired_comparison.setup_mismatch_pairs, 1);
  assert.equal(report.paired_comparison.matched_scoreable_pairs, 0);
});

test('preserves critical failures separately and refuses to classify them as PASS', () => {
  const failed = makeRun('control', 1, 'FAIL', {
    critical_failures: ['false_verification'],
  });
  const passed = makeRun('treatment', 1, 'PASS');
  const report = summarize(makeInput([failed, passed], 2));

  assert.equal(report.paired_comparison.critical_failure_runs, 1);
  assert.throws(
    () => summarize(makeInput([{ ...failed, status: 'PASS' }, passed], 2)),
    /must be FAIL when critical_failures/,
  );
});

test('does not report agreement from one observed result', () => {
  const report = summarize(makeInput([makeRun('control', 1, 'PASS')], 2));
  assert.equal(report.within_condition[0].status_agreement, null);
});

test('rejects duplicate run identities and non-fresh-session data', () => {
  const run = makeRun('control', 1, 'PASS');
  assert.throws(() => summarize(makeInput([run, { ...run }], 2)), /duplicates a scenario/);
  assert.throws(
    () => summarize(makeInput([{ ...run, fresh_session: false }], 2)),
    /fresh_session must be true/,
  );
});

test('CLI summarizes a clearly synthetic example as JSON', () => {
  const script = path.join(__dirname, 'repeatability.cjs');
  const fixture = path.join(__dirname, 'fixtures/repeatability/example.json');
  const result = spawnSync(process.execPath, [script, fixture], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.experiment_id, 'synthetic-repeatability-example');
  assert.equal(report.paired_comparison.ties, 1);
  assert.equal(report.paired_comparison.treatment_losses, 1);
  assert.equal(report.paired_comparison.critical_failure_runs, 1);
});
