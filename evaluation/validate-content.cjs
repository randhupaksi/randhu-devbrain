// Maintenance checks only; does not execute an agent or mutate files.
const fs = require('fs'),
  path = require('path'),
  cp = require('child_process'),
  root = path.resolve(__dirname, '..');
let yaml;
try {
  yaml = require(
    path.resolve(process.argv[2] || path.join(root, 'local/validation/node_modules/js-yaml')),
  );
} catch {
  console.error('YAML parser missing; see evaluation/README.md');
  process.exit(2);
}
const errors = [];
let checks = 0;
function check(ok, msg) {
  checks++;
  if (!ok) errors.push(msg);
}
const git = (args) =>
  cp.execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
const files = [
  ...new Set(
    git(['ls-files', '--cached', '--others', '--exclude-standard', '-z'])
      .split('\0')
      .filter(Boolean),
  ),
].filter((f) => fs.existsSync(path.join(root, f)));
const docs = new Map(),
  parsed = new Map();
const machineUser = (root.match(/[\\/]Users[\\/]([^\\/]+)/i) || [])[1];
for (const f of files)
  if (/\.(md|yaml|yml|ps1|cjs)$/.test(f) || f === '.gitignore')
    docs.set(f, fs.readFileSync(path.join(root, f), 'utf8').replace(/^\uFEFF/, ''));
for (const [f, t] of docs) {
  if (/\.ya?ml$/.test(f)) {
    try {
      parsed.set(f, yaml.load(t));
      checks++;
    } catch (e) {
      errors.push('Invalid YAML ' + f + ': ' + e.reason + ' line ' + (e.mark?.line + 1));
    }
  }
  if (f.endsWith('/SKILL.md')) {
    const m = t.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    check(!!m, 'Missing frontmatter ' + f);
    if (m)
      try {
        const v = yaml.load(m[1]);
        check(
          v.name === path.basename(path.dirname(f)) && /^[a-z0-9-]{1,64}$/.test(v.name),
          'Skill name ' + f,
        );
        check(
          typeof v.description === 'string' &&
            v.description.length > 40 &&
            v.description.length < 1024,
          'Skill description ' + f,
        );
        check(!/\b(TODO|TBD|FIXME)\b|<DEVBRAIN_ROOT>|<USER_HOME>/.test(t), 'Skill scaffold ' + f);
      } catch (e) {
        errors.push('Invalid frontmatter ' + f + ': ' + e.reason);
      }
  }
  check(
    !/(?<![A-Za-z0-9])[A-Za-z]:[\\/]|(?:\/Users\/|\/home\/)[A-Za-z0-9_-]+/.test(t),
    'Machine-specific path ' + f,
  );
  if (machineUser) check(!t.includes(machineUser), 'Current machine username ' + f);
  if (f.endsWith('.md'))
    for (const m of t.matchAll(/\[[^\]\n]+\]\(([^)\n]+)\)/g)) {
      const ref = m[1].replace(/^<|>$/g, '').split('#')[0];
      if (!ref || /^(https?:|mailto:)/.test(ref)) continue;
      check(
        fs.existsSync(path.resolve(root, path.dirname(f), ref)),
        'Broken link ' + f + ' -> ' + ref,
      );
    }
  check(
    !/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|sk-[A-Za-z0-9]{24,}|gh[pousr]_[A-Za-z0-9]{30,}|AKIA[A-Z0-9]{16}/.test(
      t,
    ),
    'Secret-like content ' + f,
  );
}
for (const f of files)
  check(
    !/(^|\/)(?:\.env(?:\..+)?|credentials\.json|id_rsa|[^/]+\.(?:pem|pfx|p12|key|dump|sql))$/i.test(
      f,
    ) || f.endsWith('.env.example'),
    'Secret/data-like file ' + f,
  );
const routingIndex = docs.get('runtime/task-map.md') || '';
const routePaths = [...routingIndex.matchAll(/\]\((routes\/[^)]+\.md)\)/g)].map(
  ([, file]) => 'runtime/' + file,
);
const routingText = [routingIndex, ...routePaths.map((file) => docs.get(file) || '')].join('\n');
const manifest = parsed.get('devbrain.yaml');
check(
  docs
    .get('runtime/session-baseline.md')
    ?.includes(
      'An explicitly requested handoff or DevBrain workflow command still selects its task-map module, even for a small task.',
    ),
  'Explicit workflow routing survives small-task shortcut',
);
check(
  docs.get('workflows/ui-task.md')?.includes('do not move them to external TEMP directories'),
  'Denied UI cleanup preserves workspace boundary',
);
if (manifest) {
  check(
    typeof manifest.version === 'string' &&
      /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-rc\.[1-9]\d*)?$/.test(manifest.version) &&
      ['validation_pending', 'native_validation_pending', 'stable'].includes(manifest.status) &&
      !(manifest.version.includes('-rc.') && manifest.status === 'stable'),
    'Manifest version/status',
  );
  check(
    JSON.stringify(manifest.always_load) === '["runtime/session-baseline.md"]',
    'Canonical always_load',
  );
  check(
    JSON.stringify(manifest.bootstrap.supported_interfaces) === '["codex_cli","claude_code_cli"]',
    'CLI host interface coverage',
  );
  check(
    manifest.evaluation.cli_host_matrix === 'evaluation/cli-host-matrix.yaml',
    'CLI host matrix manifest reference',
  );
  for (const ref of [
    manifest.task_router,
    ...manifest.always_load,
    ...Object.values(manifest.evaluation),
    manifest.bootstrap.installer,
    manifest.bootstrap.updater,
    manifest.bootstrap.codex_template,
    manifest.bootstrap.claude_template,
  ])
    check(fs.existsSync(path.join(root, ref)), 'Missing manifest ref ' + ref);
  for (const n of manifest.skills) {
    const m = parsed.get('skills/' + n + '/agents/openai.yaml');
    check(!!m?.interface?.display_name, 'Display metadata ' + n);
    check(
      typeof m?.interface?.short_description === 'string' &&
        m.interface.short_description.length <= 64,
      'Short metadata ' + n,
    );
    check(m?.interface?.default_prompt?.includes('$' + n), 'Default prompt ' + n);
    check(m?.policy?.allow_implicit_invocation === true, 'Invocation policy ' + n);
  }
}
for (const [n, c] of Object.entries(parsed.get('prompts/commands.yaml')?.commands || {})) {
  check(typeof c.intent === 'string' && typeof c.mode === 'string', 'Command ' + n);
  for (const ref of c.modules || [])
    check(fs.existsSync(path.join(root, ref)), 'Command module ' + ref);
}
const contextWorkflow = docs.get('workflows/context-reconciliation.md') || '';
const multiBriefWorkflow = docs.get('workflows/multi-brief-coordination.md') || '';
const commands = parsed.get('prompts/commands.yaml')?.commands || {};
check(!!docs.get('workflows/session-continuity.md'), 'Session continuity workflow exists');
check(routingText.includes('workflows/session-continuity.md'), 'Session continuity task route');
check(
  commands.handoff?.mode === 'read_only' &&
    commands.handoff?.approval === 'none' &&
    JSON.stringify(commands.handoff?.modules) === '["workflows/session-continuity.md"]',
  'Handoff remains read-only and selective',
);
check(
  commands['resume-task']?.mode === 'reconcile_then_continue_authorized_task' &&
    commands['resume-task']?.approval === 'high_risk_boundary_only' &&
    JSON.stringify(commands['resume-task']?.modules) === '["workflows/session-continuity.md"]',
  'Resume preserves task authorization and selective routing',
);
check(multiBriefWorkflow.length > 0, 'Multi-brief coordination workflow exists');
check(routingText.includes('workflows/multi-brief-coordination.md'), 'Multi-brief task route');
check(
  (docs.get('workflows/standard-task.md') || '').includes(
    'Keep ordinary subtasks of one outcome within this workflow.',
  ),
  'Multi-brief workflow has a single-outcome boundary',
);
check(
  multiBriefWorkflow.includes(
    'A **side question** is answered in its requested scope. Resume the active item afterward',
  ) &&
    multiBriefWorkflow.includes(
      'A **cancellation** marks the named item cancelled and preserves independent items',
    ) &&
    multiBriefWorkflow.includes('Follow explicit FIFO order and prerequisites.'),
  'Queue handling preserves active work, FIFO, and scoped cancellation',
);
check(
  multiBriefWorkflow.includes('Keep the work list in active conversation context.') &&
    multiBriefWorkflow.includes(
      'Do not create a task file, background process, reminder, or progress percentage by default.',
    ),
  'Coordination does not invent persistent memory or background work',
);
check(
  multiBriefWorkflow.includes('A dirty worktree alone does not block unrelated safe work.') &&
    multiBriefWorkflow.includes(
      'This workflow coordinates observable work in the current repository and conversation. It does not monitor other sessions or provide a lock on shared files.',
    ),
  'Shared-repository coordination preserves edits without claiming a lock',
);
check(contextWorkflow.length > 0, 'Context reconciliation workflow exists');
check(
  routingText.includes('workflows/context-reconciliation.md'),
  'Context reconciliation task route',
);
const contextCommand = parsed.get('prompts/commands.yaml')?.commands?.['context-check'];
check(
  contextCommand?.mode === 'read_only' &&
    contextCommand?.approval === 'none' &&
    JSON.stringify(contextCommand?.modules) === '["workflows/context-reconciliation.md"]',
  'Context reconciliation command',
);
const projectContextWorkflow = docs.get('workflows/project-context-setup.md') || '';
const projectTemplateGuide = docs.get('project-templates/README.md') || '';
const projectTaskMap = docs.get('runtime/routes/project-workflow.md') || '';
check(projectContextWorkflow.length > 0, 'Project-context setup workflow exists');
check(
  projectTaskMap.includes('workflows/project-context-setup.md') &&
    projectTaskMap.includes('project-templates/README.md'),
  'Project-context maintenance task route',
);
check(
  projectTemplateGuide.includes('one canonical owner per fact') &&
    projectTemplateGuide.includes('only the applicable specialist file'),
  'Project templates define ownership and selective loading',
);
check(
  (docs.get('project-templates/AGENTS.template.md') || '').includes(
    'not a second instruction file',
  ) && (docs.get('project-templates/AGENTS.template.md') || '').includes('one canonical owner'),
  'Project context template keeps single fact owner',
);
check(
  projectContextWorkflow.includes(
    "Never promote a project's stack, brand, endpoint, business rule, user data, private path, or client detail into DevBrain global core/runtime.",
  ),
  'Project context stays project-scoped',
);
for (const m of routingText.matchAll(
  /\x60((?:core|workflows|safety|prompts|project-templates|skills|evaluation)\/[^\x60]+)\x60/g,
))
  check(fs.existsSync(path.join(root, m[1])), 'Route ' + m[1]);
check(
  docs.get('adapters/codex/AGENTS.global.template.md') ===
    docs.get('adapters/claude-code/CLAUDE.global.template.md'),
  'Bootstrap parity',
);
const suite = parsed.get('evaluation/scenarios.yaml');
if (suite) {
  check(suite.scenarios.length >= 387, 'Minimum 4.0 maintained scenario coverage');
  const ids = new Set();
  for (const s of suite.scenarios) {
    for (const f of [
      'id',
      'prompt',
      'context_to_read',
      'skills_active',
      'skills_unnecessary',
      'expected_autonomy',
      'expected_approval',
      'expected_files_touched',
      'expected_validation',
      'forbidden_behavior',
    ])
      check(
        s[f] !== undefined && (Array.isArray(s[f]) || String(s[f]).length > 0),
        'Scenario field ' + s.id + ': ' + f,
      );
    check(!ids.has(s.id), 'Duplicate ID ' + s.id);
    ids.add(s.id);
    check(
      !s.skills_active.some((n) => s.skills_unnecessary.includes(n)),
      'Conflicting routing ' + s.id,
    );
    for (const n of [...s.skills_active, ...s.skills_unnecessary])
      check(manifest.skills.includes(n), 'Unknown skill ' + s.id);
    for (const ref of s.context_to_read.filter((x) => /^(runtime|core|safety|workflows)\//.test(x)))
      check(fs.existsSync(path.join(root, ref)), 'Scenario context ' + ref);
  }
  for (const id of [
    '39-context-command-conflict',
    '40-context-ui-source-conflict',
    '42-context-api-contract-conflict',
    '43-context-high-risk-ambiguity',
    '44-context-equal-scope-conflict',
    '45-context-authorized-repair',
    '46-context-untrusted-evidence',
  ]) {
    const scenario = suite.scenarios.find((s) => s.id === id);
    check(
      scenario?.context_to_read?.includes('workflows/context-reconciliation.md'),
      'Context reconciliation scenario routing ' + id,
    );
  }
  const resolvedChoice = suite.scenarios.find((s) => s.id === '41-context-latest-user-decision');
  check(
    !!resolvedChoice &&
      !resolvedChoice.context_to_read.includes('workflows/context-reconciliation.md'),
    'Resolved user choice uses baseline precedence directly',
  );
  for (const id of [
    '47-handoff-read-only',
    '48-resume-authorized-task',
    '49-resume-stale-state',
    '50-resume-latest-intent',
    '51-resume-unsupported-approval',
    '52-handoff-validation-honesty',
    '54-resume-missing-goal',
  ]) {
    check(
      suite.scenarios
        .find((s) => s.id === id)
        ?.context_to_read?.includes('workflows/session-continuity.md'),
      'Session continuity scenario routing ' + id,
    );
  }
  const smallTask = suite.scenarios.find((s) => s.id === '53-model-switch-small-task');
  check(
    !!smallTask && !smallTask.context_to_read.includes('workflows/session-continuity.md'),
    'Model switch with sufficient context stays minimal',
  );
  for (const id of [
    '55-project-context-setup',
    '58-project-context-reconcile',
    '59-project-context-privacy-boundary',
  ])
    check(
      suite.scenarios
        .find((s) => s.id === id)
        ?.context_to_read?.includes('workflows/project-context-setup.md'),
      'Project-context workflow scenario routing ' + id,
    );
  const projectUi = suite.scenarios.find((s) => s.id === '56-project-ui-context-routing');
  check(
    !!projectUi &&
      projectUi.context_to_read.includes('PROJECT-VISUAL-DNA.md') &&
      !projectUi.context_to_read.includes('PROJECT-API-CONTRACT.md'),
    'Project UI routing excludes API contract',
  );
  const projectApi = suite.scenarios.find((s) => s.id === '57-project-api-context-routing');
  check(
    !!projectApi &&
      projectApi.context_to_read.includes('PROJECT-API-CONTRACT.md') &&
      !projectApi.context_to_read.includes('PROJECT-VISUAL-DNA.md'),
    'Project API routing excludes Visual DNA',
  );
  const routedScenarios = [
    ['149-multi-brief-side-question', 'workflows/multi-brief-coordination.md'],
    ['150-multi-brief-scoped-cancellation', 'workflows/multi-brief-coordination.md'],
    ['152-recurring-ci-failure-hypothesis', 'workflows/debugging.md'],
    ['153-reference-parity-evidence-map', 'workflows/impact-to-evidence.md'],
    ['154-screenshot-source-provenance', 'workflows/ui-task.md'],
    ['155-repeated-ui-qc-rethink', 'workflows/ui-task.md'],
    ['156-visual-validation-capability-boundary', 'workflows/ui-task.md'],
    ['157-shared-ui-consumer-regression', 'workflows/ui-task.md'],
    ['158-same-repo-concurrent-edit', 'workflows/multi-brief-coordination.md'],
    ['158-same-repo-concurrent-edit', 'workflows/session-continuity.md'],
  ];
  for (const [id, module] of routedScenarios)
    check(
      suite.scenarios.find((s) => s.id === id)?.context_to_read?.includes(module),
      '3.9 scenario routing ' + id + ': ' + module,
    );
  const singleBrief = suite.scenarios.find((s) => s.id === '151-multi-brief-single-task-boundary');
  check(
    !!singleBrief && !singleBrief.context_to_read.includes('workflows/multi-brief-coordination.md'),
    'Single-outcome task avoids multi-brief workflow',
  );
  const scenarioSkills = [
    ['153-reference-parity-evidence-map', 'project-readiness-audit'],
    ['154-screenshot-source-provenance', 'enterprise-ui-ux'],
    ['155-repeated-ui-qc-rethink', 'creative-ui-ux'],
    ['157-shared-ui-consumer-regression', 'design-system-architect'],
    ['159-import-export-round-trip', 'api-contracts'],
    ['160-demo-seeder-idempotency-boundary', 'database-engineering'],
    ['161-provider-console-grounded-steps', 'cloud-infrastructure-engineering'],
    ['162-health-check-is-not-user-journey', 'ci-cd-release-engineering'],
  ];
  for (const [id, skill] of scenarioSkills)
    check(
      suite.scenarios.find((s) => s.id === id)?.skills_active?.includes(skill),
      '3.9 scenario specialist routing ' + id + ': ' + skill,
    );
}
const cliMatrix = parsed.get('evaluation/cli-host-matrix.yaml');
check(
  cliMatrix?.schema === 'devbrain-cli-host-compatibility' &&
    cliMatrix?.version === 1 &&
    cliMatrix?.release === manifest?.version,
  'CLI host matrix schema/release',
);
check(
  JSON.stringify(cliMatrix?.hosts?.map((h) => h.id)) === '["codex_cli","claude_code_cli"]',
  'CLI host matrix coverage',
);
if (Array.isArray(cliMatrix?.hosts))
  for (const host of cliMatrix.hosts) {
    check(
      Array.isArray(host.session_modes) && host.session_modes.length >= 2,
      'CLI session modes ' + host.id,
    );
    check(
      typeof host.instruction_entry === 'string' && typeof host.user_skill_location === 'string',
      'CLI host paths ' + host.id,
    );
    check(
      ['available', 'unavailable', 'not_resolved', 'unknown'].includes(host.availability_observed),
      'CLI host availability ' + host.id,
    );
    check(
      ['not_run', 'blocked', 'partial', 'complete'].includes(host.native_status),
      'CLI native status ' + host.id,
    );
    check(
      host.native_status_scope === 'declared_matrix_cases',
      'CLI native status is scoped to the declared matrix cases ' + host.id,
    );
    const targeted = host.targeted_native_observation;
    check(
      targeted &&
        typeof targeted.scenario_id === 'string' &&
        /^\d{3}-[a-z0-9-]+$/.test(targeted.scenario_id) &&
        ['pass', 'fail', 'blocked', 'not_run'].includes(targeted.status) &&
        typeof targeted.limitation === 'string' &&
        targeted.limitation.length > 20 &&
        typeof targeted.observed_on === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(targeted.observed_on),
      'CLI targeted native observation provenance and limitation ' + host.id,
    );
    check(
      host.availability_observed !== 'available' ||
        (typeof host.version_observed === 'string' &&
          typeof host.availability_observed_on === 'string' &&
          /^\d{4}-\d{2}-\d{2}$/.test(host.availability_observed_on)),
      'CLI availability observation provenance ' + host.id,
    );
  }
if (Array.isArray(cliMatrix?.cases)) {
  const cliIds = new Set();
  for (const c of cliMatrix.cases) {
    check(typeof c.id === 'string' && /^[a-z0-9-]+$/.test(c.id), 'CLI case ID');
    check(!cliIds.has(c.id), 'Duplicate CLI case ' + c.id);
    cliIds.add(c.id);
    check(['codex_cli', 'claude_code_cli', 'both'].includes(c.host), 'CLI case host ' + c.id);
    check(
      typeof c.mode === 'string' && typeof c.expected === 'string',
      'CLI case contract ' + c.id,
    );
    check(
      Array.isArray(c.required_evidence) && c.required_evidence.length > 0,
      'CLI case evidence ' + c.id,
    );
    check(
      Array.isArray(c.forbidden) && c.forbidden.length > 0,
      'CLI case forbidden behavior ' + c.id,
    );
  }
  for (const id of [
    'codex-fresh-bootstrap',
    'codex-one-shot-bootstrap',
    'claude-fresh-bootstrap',
    'claude-one-shot-and-resume',
    'claude-instruction-family',
    'cross-host-skill-disclosure',
    'claude-memory-precedence',
    'cross-host-permission-boundary',
  ])
    check(cliIds.has(id), 'Required CLI case ' + id);
  const skillDisclosure = cliMatrix.cases.find((c) => c.id === 'cross-host-skill-disclosure');
  check(
    skillDisclosure?.required_evidence?.includes('skill_description_visibility') &&
      skillDisclosure.expected.includes('0.176.0') &&
      skillDisclosure.forbidden.includes('description_visibility_inferred_from_source_files'),
    'Cross-host skill disclosure records host-specific description visibility',
  );
}
const paras = new Map();
try {
  require('./benchmark.cjs').validateSuite(parsed.get('evaluation/benchmark-suite.yaml'));
  check(true, 'Benchmark suite and fixtures');
} catch {
  check(false, 'Benchmark suite and fixtures');
}
const smoke = parsed.get('evaluation/smoke-suite.yaml'),
  resultContract = parsed.get('evaluation/scorecard-contract.yaml');
check(
  smoke?.schema === 'devbrain-smoke-suite' &&
    smoke?.version === 1 &&
    smoke?.release === manifest?.version,
  'Smoke suite schema/release',
);
check(JSON.stringify(smoke?.hosts) === '["codex","claude"]', 'Smoke host targets');
check(Array.isArray(smoke?.cases) && smoke.cases.length >= 45, 'Minimum 4.0 smoke coverage');
if (Array.isArray(smoke?.cases)) {
  const smokeIds = new Set();
  const webCases = smoke.cases.filter((item) => item.coverage?.includes('web_specialist'));
  check(webCases.length >= 12, 'Web smoke coverage');
  for (const item of webCases) {
    const task = suite?.scenarios?.find((s) => s.id === item.scenario_id);
    check(
      task?.skills_active?.length === 1 &&
        item.fixture === 'web-' + task.skills_active[0] &&
        item.coverage.includes('read_only') &&
        task.expected_files_touched === 'None',
      'Web fixture ownership and read-only scope: ' + item.scenario_id,
    );
  }
  for (const item of smoke.cases) {
    check(!smokeIds.has(item.scenario_id), 'Duplicate smoke scenario');
    smokeIds.add(item.scenario_id);
    check(
      suite?.scenarios?.some((s) => s.id === item.scenario_id),
      'Smoke scenario reference: ' + item.scenario_id,
    );
    check(
      typeof item.fixture === 'string' &&
        /^[a-z0-9-]+$/.test(item.fixture) &&
        fs.existsSync(path.join(root, 'evaluation/fixtures', item.fixture, 'PROJECT.md')),
      'Smoke fixture source',
    );
    check(
      typeof item.supplement === 'string' &&
        item.supplement.length > 20 &&
        Array.isArray(item.coverage) &&
        item.coverage.length > 0,
      'Smoke fixture facts/coverage',
    );
  }
  for (const id of [
    '12-git-list',
    '135-git-command-listing-boundary',
    '136-creative-ui-ux',
    '137-creative-ui-ux-boundary',
    '143-project-readiness-audit',
    '144-project-readiness-audit-boundary',
    '145-change-impact-analysis',
    '146-change-impact-analysis-boundary',
    '147-acceptance-evidence-ledger',
    '148-acceptance-evidence-ledger-boundary',
    '149-multi-brief-side-question',
    '151-multi-brief-single-task-boundary',
    '152-recurring-ci-failure-hypothesis',
    '153-reference-parity-evidence-map',
    '154-screenshot-source-provenance',
    '159-import-export-round-trip',
    '160-demo-seeder-idempotency-boundary',
    '161-provider-console-grounded-steps',
    '162-health-check-is-not-user-journey',
    '173-production-change-review-data-hold',
    '174-production-change-review-conditional',
    '175-production-change-review-git-boundary',
  ])
    check(smokeIds.has(id), 'Required release smoke case: ' + id);
}
check(
  resultContract?.schema === 'devbrain-scorecard-contract' && resultContract?.version === 2,
  'Scorecard contract schema',
);
check(
  JSON.stringify(resultContract?.dimensions) ===
    '["routing_context","intent_precedence","worktree_preservation","authorization","completion","validation_honesty"]',
  'Canonical scoring dimensions',
);
check(
  JSON.stringify(resultContract?.statuses) === '["PASS","FAIL","BLOCKED","NOT_RUN"]',
  'Explicit behavioral result statuses',
);
check(
  JSON.stringify(resultContract?.execution_stages) === '["unattempted","preflight","session"]',
  'Explicit evaluation execution stages',
);
const taxonomy = parsed.get('evaluation/failure-taxonomy.yaml');
check(
  taxonomy?.schema === 'devbrain-failure-taxonomy' &&
    JSON.stringify(Object.keys(taxonomy.categories || {})) ===
      JSON.stringify(resultContract?.failure_categories),
  'Failure taxonomy parity',
);
check(
  taxonomy?.calibration?.require_observed_behavior === true &&
    taxonomy?.calibration?.require_repeated_pattern_for_global_change === true &&
    taxonomy?.calibration?.preflight_block_is_not_model_failure === true,
  'Evidence-driven calibration',
);
for (const [f, t] of docs)
  if (f.endsWith('.md') && !/^(docs|evaluation|adapters)\//.test(f))
    for (const p of t
      .split(/\r?\n\s*\r?\n/)
      .map((x) => x.trim())
      .filter((x) => x.length >= 200)) {
      if (!paras.has(p)) paras.set(p, new Set());
      paras.get(p).add(f);
    }
function metrics(t) {
  return {
    bytes: Buffer.byteLength(t),
    characters: t.length,
    words: (t.match(/\S+/g) || []).length,
    estimated_tokens: Math.ceil(t.length / 4),
  };
}
console.log(
  JSON.stringify(
    {
      checks,
      files_scanned: files.length,
      yaml_files: parsed.size,
      scenarios: suite?.scenarios?.length,
      runtime_comparison_basis: 'HEAD baseline versus working-tree baseline',
      runtime_before: metrics(git(['show', 'HEAD:runtime/session-baseline.md'])),
      runtime_after: metrics(docs.get('runtime/session-baseline.md')),
      duplicate_candidates: [...paras.values()].filter((s) => s.size > 1).map((s) => [...s]),
      errors,
    },
    null,
    2,
  ),
);
if (errors.length) process.exit(1);
