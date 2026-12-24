// Mutation checks against a workspace-contained synthetic copy, never real host homes.
const fs = require('node:fs'),
  path = require('node:path'),
  cp = require('node:child_process'),
  assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..'),
  fixture = fs.mkdtempSync(path.join(root, 'local/skill-system-regressions-'));
const yamlPath = path.join(root, 'local/validation/node_modules/js-yaml'),
  yaml = require(yamlPath);
for (const name of [
  'devbrain.yaml',
  'docs/skill-system.md',
  'core/ui-interaction-intelligence.md',
  'evaluation/smoke-suite.yaml',
  'evaluation/fixtures/git-list/PROJECT.md',
  'evaluation/fixtures/form-placeholders/PROJECT.md',
  'evaluation/fixtures/fullstack-performance/PROJECT.md',
  'skills',
  'runtime/task-map.md',
  'runtime/routes',
  'workflows/impact-to-evidence.md',
  'evaluation/repeatability.cjs',
  'evaluation/test-repeatability.cjs',
  'evaluation/repeatability-contract.yaml',
  'evaluation/scenarios.yaml',
  'evaluation/v4.0-skill-audit.yaml',
]) {
  const dest = path.join(fixture, name);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(path.join(root, name), dest, { recursive: true });
}
const invoke = () =>
  cp.spawnSync(
    process.execPath,
    [path.join(__dirname, 'test-skill-system.cjs'), fixture, yamlPath],
    { encoding: 'utf8', windowsHide: true },
  );
assert.equal(invoke().status, 0, 'Clean fixture passes');
let rejected = 0;
function corrupt(file, mutate) {
  const dest = path.join(fixture, file),
    saved = fs.readFileSync(dest, 'utf8');
  try {
    fs.writeFileSync(dest, mutate(saved));
    assert.notEqual(invoke().status, 0, 'Reject ' + file);
    rejected++;
  } finally {
    fs.writeFileSync(dest, saved);
  }
}
function ymut(t, fn) {
  const v = yaml.load(t);
  fn(v);
  return yaml.dump(v);
}
corrupt('skills/catalog.yaml', (t) =>
  ymut(t, (v) => {
    v.skills[0].collaborates[0].skill = 'missing-owner';
  }),
);
corrupt('evaluation/v4.0-skill-audit.yaml', (t) =>
  ymut(t, (v) => {
    v.skills[0].source_sha256 = '0'.repeat(64);
  }),
);
corrupt('skills/catalog.yaml', (t) =>
  ymut(t, (v) => {
    v.skills.find((s) => s.id === 'git-command-listing').collaborates = [];
  }),
);
corrupt('devbrain.yaml', (t) =>
  ymut(t, (v) => {
    v.skills = v.skills.filter((name) => name !== 'api-contracts');
  }),
);
corrupt('runtime/routes/backend-data.md', (t) => t.replaceAll('`api-contracts`', 'api-contracts'));
corrupt('runtime/task-map.md', (t) => t.replace(/^.*\(routes\/backend-data\.md\).*\n/m, ''));
corrupt('evaluation/scenarios.yaml', (t) =>
  ymut(t, (v) => {
    v.scenarios.find((s) => s.id === '99-observability-debugging-boundary').skills_active = [
      'architecture-refactor',
    ];
  }),
);
corrupt('evaluation/scenarios.yaml', (t) =>
  ymut(t, (v) => {
    v.scenarios = v.scenarios.filter((s) => s.id !== '278-form-placeholder-writing-recovery');
  }),
);
corrupt('evaluation/scenarios.yaml', (t) =>
  ymut(t, (v) => {
    v.scenarios.find(
      (s) => s.id === '340-form-placeholder-writing-second-boundary',
    ).skills_unnecessary = [];
  }),
);
corrupt('devbrain.yaml', (t) =>
  ymut(t, (v) => {
    v.always_load.push('skills/catalog.yaml');
  }),
);
corrupt('skills/catalog.yaml', (t) =>
  ymut(t, (v) => {
    v.skills.find((s) => s.id === 'react-effects').negative.alternative = 'api-contracts';
  }),
);
corrupt('evaluation/smoke-suite.yaml', (t) =>
  ymut(t, (v) => {
    v.cases = v.cases.filter((item) => item.scenario_id !== '176-react-effects');
  }),
);
corrupt('skills/react-effects/SKILL.md', (t) =>
  t.replace('`frontend-state-management`', '`api-contracts`'),
);
corrupt('skills/git-command-listing/SKILL.md', (t) =>
  t.replace(
    'Use direct `git add -- ...` and `git commit -m ...` commands. Do not prefix these subcommands with `git -C` or `git -c`',
    'Use `git -C` before each Git subcommand',
  ),
);
assert.equal(invoke().status, 0, 'Restored fixture passes');
console.log(
  'PASS: clean/restored fixture and ' +
    rejected +
    ' intentional skill-system regressions rejected. Fixtures retained in local/.',
);
