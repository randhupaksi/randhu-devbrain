// Structural contracts for the skill system; this never launches a model.
const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const yaml = require(process.argv[3] || path.join(root, 'local/validation/node_modules/js-yaml'));
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const manifest = yaml.load(read('devbrain.yaml')),
  catalog = yaml.load(read('skills/catalog.yaml'));
const scenarios = yaml.load(read('evaluation/scenarios.yaml')).scenarios;
let checks = 0;
const check = (ok, msg) => {
  assert.ok(ok, msg);
  checks++;
};
const actual = fs
  .readdirSync(path.join(root, 'skills'), { withFileTypes: true })
  .filter((e) => e.isDirectory() && fs.existsSync(path.join(root, 'skills', e.name, 'SKILL.md')))
  .map((e) => e.name)
  .sort();
check(
  JSON.stringify([...manifest.skills].sort()) === JSON.stringify(actual),
  'Manifest matches source directories',
);
check(
  JSON.stringify(catalog.skills.map((s) => s.id).sort()) === JSON.stringify(actual),
  'Catalog owns every installed source skill exactly once',
);
check(new Set(manifest.skills).size === manifest.skills.length, 'Manifest has no duplicate skills');
const skillGuide = read('docs/skill-system.md');
check(
  skillGuide.includes(`all ${actual.length} managed skill IDs`) &&
    !/\b42 managed skill IDs\b/.test(skillGuide),
  'Current skill guide inventory matches source directories',
);
check(
  catalog.skills.filter((s) => s.positive && s.negative).length === 41,
  'Forty-one specialist owners have positive and boundary use cases',
);
for (const s of catalog.skills) {
  check(typeof s.owns === 'string' && s.owns.length > 20, s.id + ' has a concrete owner');
  check(
    s.inputs.length > 20 && s.outputs.length > 20,
    s.id + ' defines incoming/outgoing artifacts',
  );
  check(
    read('runtime/task-map.md').includes('`' + s.id + '`'),
    s.id + ' is reachable through selective routing',
  );
  check(
    scenarios.some((c) => c.skills_active.includes(s.id)),
    s.id + ' has at least one positive routing contract',
  );
  check(
    scenarios.some((c) => c.skills_unnecessary.includes(s.id)),
    s.id + ' has at least one boundary routing contract',
  );
  const meta = yaml.load(read('skills/' + s.id + '/agents/openai.yaml'));
  check(meta.policy.allow_implicit_invocation === true, s.id + ' remains discoverable');
  check(meta.interface.default_prompt.includes('$' + s.id), s.id + ' UI invocation selects itself');
  for (const r of s.collaborates) {
    check(
      actual.includes(r.skill) && r.skill !== s.id,
      s.id + ' handoff has a distinct available owner',
    );
    check(r.handoff.length > 15, s.id + ' handoff specifies an artifact');
  }
  if (s.positive) {
    check(
      scenarios.some((c) => c.skills_active.includes(s.id) && c.prompt === s.positive.prompt),
      s.id + ' positive is in executable evaluation inventory',
    );
    check(
      scenarios.some((c) => c.skills_unnecessary.includes(s.id) && c.prompt === s.negative.prompt),
      s.id + ' boundary is covered',
    );
  }
}
const simple = scenarios.find((s) => s.id === '99-observability-debugging-boundary');
const gitList = scenarios.find((s) => s.id === '12-git-list');
const git = scenarios.find((s) => s.id === '101-ci-cd-release-engineering-boundary');
const gitBoundary = scenarios.find((s) => s.id === '135-git-command-listing-boundary');
check(
  simple.skills_active.length === 0,
  'Routine syntax repair does not invoke architecture refactoring',
);
check(
  gitList?.expected_validation.includes(
    'keep the preference and label-rendering outcomes separate',
  ) &&
    gitList.context_to_read.includes('evaluation/fixtures/git-list/PROJECT.md') &&
    read('evaluation/fixtures/git-list/PROJECT.md').includes(
      'two independently completed outcomes',
    ) &&
    read('skills/git-command-listing/SKILL.md').includes(
      'A broad project area, release, milestone, PR, or umbrella task is not by itself one commit outcome',
    ) &&
    read('skills/git-command-listing/SKILL.md').includes(
      'Give separate outcomes their own scopes',
    ) &&
    read('skills/git-command-listing/SKILL.md').includes(
      'exactly one `git add --` command containing all exact paths for that group',
    ) &&
    gitList.expected_validation.includes('use exactly one git add command per commit group'),
  'Git listing separates independent outcomes inside a shared broad theme',
);
check(
  git.skills_active.includes('git-command-listing') &&
    git.skills_unnecessary.includes('ci-cd-release-engineering') &&
    git.context_to_read.includes('skills/git-command-listing/SKILL.md'),
  'Git listing selects its skill without loading adjacent CI/CD guidance',
);
check(
  gitBoundary.skills_active.length === 0 &&
    gitBoundary.skills_unnecessary.includes('git-command-listing'),
  'A single commit subject does not activate the Git listing skill',
);
const reloadQuick = scenarios.find((s) => s.id === '140-devbrain-quick-reload');
const reloadFull = scenarios.find((s) => s.id === '141-devbrain-full-reload');
const reloadBoundary = scenarios.find((s) => s.id === '142-devbrain-reload-boundary');
const readinessMap = scenarios.find((s) => s.id === '143-project-readiness-audit');
const readinessBoundary = scenarios.find((s) => s.id === '144-project-readiness-audit-boundary');
const impactMap = scenarios.find((s) => s.id === '145-change-impact-analysis');
const impactBoundary = scenarios.find((s) => s.id === '146-change-impact-analysis-boundary');
const evidenceLedger = scenarios.find((s) => s.id === '147-acceptance-evidence-ledger');
const evidenceBoundary = scenarios.find((s) => s.id === '148-acceptance-evidence-ledger-boundary');
const interactionFocused = scenarios.find((s) => s.id === '163-ui-interaction-design-focused');
const interactionFocusedBoundary = scenarios.find(
  (s) => s.id === '164-ui-interaction-design-boundary',
);
const interactionSweep = scenarios.find((s) => s.id === '165-ui-interaction-sweep-positive');
const interactionSweepBoundary = scenarios.find(
  (s) => s.id === '166-ui-interaction-sweep-boundary',
);
const placeholderWriting = scenarios.find((s) => s.id === '167-form-placeholder-writing-positive');
const placeholderBoundary = scenarios.find((s) => s.id === '168-form-placeholder-writing-boundary');
const performanceApi = scenarios.find((s) => s.id === '169-fullstack-performance-api-backend');
const performanceCrossLayer = scenarios.find(
  (s) => s.id === '170-fullstack-performance-cross-layer',
);
const performanceFrontendBoundary = scenarios.find(
  (s) => s.id === '171-frontend-performance-scope-boundary',
);
const performanceRefactorBoundary = scenarios.find(
  (s) => s.id === '172-performance-vs-structural-refactor-boundary',
);
const productionReview = scenarios.find((s) => s.id === '173-production-change-review-data-hold');
const productionReviewConditional = scenarios.find(
  (s) => s.id === '174-production-change-review-conditional',
);
const productionReviewGitBoundary = scenarios.find(
  (s) => s.id === '175-production-change-review-git-boundary',
);
check(
  reloadQuick?.skills_active.includes('devbrain-reload') &&
    reloadQuick.skills_unnecessary.includes('devbrain-full-reload') &&
    !reloadQuick.context_to_read.some(
      (p) =>
        /skills\//.test(p) &&
        !p.endsWith('devbrain-reload/SKILL.md') &&
        !p.endsWith('accessibility-audit/SKILL.md'),
    ),
  'Quick DevBrain reload remains selective',
);
check(
  reloadFull?.skills_active.includes('devbrain-full-reload') &&
    reloadFull.skills_unnecessary.includes('devbrain-reload') &&
    reloadFull.prompt.toLowerCase().includes('full reload'),
  'Full DevBrain reload is explicit and discoverable',
);
check(
  reloadBoundary?.skills_active.length === 0 &&
    reloadBoundary.skills_unnecessary.includes('devbrain-reload') &&
    reloadBoundary.skills_unnecessary.includes('devbrain-full-reload'),
  'Lost chat history does not activate DevBrain reload',
);
check(
  readinessMap?.skills_active.includes('project-readiness-audit') &&
    readinessMap.prompt ===
      catalog.skills.find((s) => s.id === 'project-readiness-audit')?.positive.prompt &&
    readinessMap.context_to_read.includes('evaluation/fixtures/impact-evidence/PROJECT.md'),
  'Project readiness map has a source-backed positive fixture',
);
check(
  readinessBoundary?.skills_active.length === 0 &&
    readinessBoundary.skills_unnecessary.includes('project-readiness-audit'),
  'Small familiar task skips project readiness audit',
);
check(
  impactMap?.skills_active.includes('change-impact-analysis') &&
    impactMap.prompt ===
      catalog.skills.find((s) => s.id === 'change-impact-analysis')?.positive.prompt &&
    impactMap.context_to_read.includes(
      'evaluation/fixtures/impact-evidence/worker/account-consumer.go',
    ),
  'Cross-layer impact map traces a concrete consumer fixture',
);
check(
  impactBoundary?.skills_active.length === 0 &&
    impactBoundary.skills_unnecessary.includes('change-impact-analysis'),
  'Single-copy correction skips cross-layer impact analysis',
);
check(
  evidenceLedger?.context_to_read.includes(
    'evaluation/fixtures/impact-evidence/evaluation/observed-checks.md',
  ) &&
    evidenceLedger.expected_validation.includes('historical supplied results') &&
    evidenceBoundary?.expected_validation.includes('omit a persistent or tabular ledger'),
  'Acceptance evidence ledger covers provenance and small-task boundary',
);
check(
  interactionFocused?.skills_active.includes('ui-interaction-design') &&
    interactionFocused.prompt ===
      catalog.skills.find((s) => s.id === 'ui-interaction-design')?.positive.prompt &&
    interactionFocused.skills_unnecessary.includes('ui-interaction-sweep') &&
    interactionFocusedBoundary?.skills_active.includes('ui-interaction-sweep') &&
    interactionFocusedBoundary.skills_unnecessary.includes('ui-interaction-design'),
  'Focused interaction skill owns named controls and yields full-surface work to sweep',
);
check(
  interactionSweep?.skills_active.includes('ui-interaction-sweep') &&
    interactionSweep.prompt ===
      catalog.skills.find((s) => s.id === 'ui-interaction-sweep')?.positive.prompt &&
    interactionSweep.skills_unnecessary.includes('ui-interaction-design') &&
    interactionSweepBoundary?.skills_active.includes('ui-interaction-design') &&
    interactionSweepBoundary.skills_unnecessary.includes('ui-interaction-sweep'),
  'Surface-wide interaction skill owns sweep work and yields component work to focused design',
);
check(
  read('core/ui-interaction-intelligence.md').includes('“Clicked” is an event') &&
    read('skills/ui-interaction-design/SKILL.md').includes('This skill remains self-contained') &&
    read('skills/ui-interaction-sweep/SKILL.md').includes('This skill remains self-contained'),
  'Interaction guidance separates actual state from click events and keeps both skills portable',
);
check(
  placeholderWriting?.skills_active.includes('form-placeholder-writing') &&
    placeholderWriting.prompt ===
      catalog.skills.find((s) => s.id === 'form-placeholder-writing')?.positive.prompt &&
    placeholderWriting.context_to_read.includes(
      'evaluation/fixtures/form-placeholders/PROJECT.md',
    ) &&
    placeholderBoundary?.skills_active.includes('forms-validation') &&
    placeholderBoundary.skills_unnecessary.includes('form-placeholder-writing'),
  'Form placeholder writing uses supplied field evidence and yields validation work to its owner',
);
check(
  read('skills/form-placeholder-writing/SKILL.md').includes(
    'Use the existing placeholder or muted-text token',
  ) &&
    read('skills/form-placeholder-writing/SKILL.md').includes('must not look disabled') &&
    read('evaluation/fixtures/form-placeholders/PROJECT.md').includes('--text-placeholder'),
  'Placeholder guidance preserves visual tokens and readable subordinate hierarchy',
);
check(
  performanceApi?.skills_active.includes('fullstack-performance-optimization') &&
    performanceApi.prompt ===
      catalog.skills.find((s) => s.id === 'fullstack-performance-optimization')?.positive.prompt &&
    performanceApi.context_to_read.includes(
      'evaluation/fixtures/fullstack-performance/PROJECT.md',
    ) &&
    performanceApi.skills_unnecessary.includes('database-query-optimization') &&
    performanceCrossLayer?.skills_active.includes('fullstack-performance-optimization') &&
    performanceCrossLayer.context_to_read.includes(
      'evaluation/fixtures/fullstack-performance/PROJECT.md',
    ),
  'Performance optimization covers API-only and evidenced cross-layer scope',
);
check(
  performanceFrontendBoundary?.skills_active.includes('frontend-performance') &&
    performanceFrontendBoundary.skills_unnecessary.includes('fullstack-performance-optimization') &&
    performanceRefactorBoundary?.skills_active.includes('architecture-refactor') &&
    performanceRefactorBoundary.skills_unnecessary.includes('fullstack-performance-optimization'),
  'Frontend-only performance and structural refactoring retain distinct owners',
);
check(
  productionReview?.skills_active.includes('production-change-review') &&
    productionReview.prompt ===
      catalog.skills.find((s) => s.id === 'production-change-review')?.positive.prompt &&
    productionReview.expected_validation.includes('Return HOLD') &&
    productionReview.context_to_read.includes(
      'evaluation/fixtures/production-change-review/risk-consumers.md',
    ),
  'Production change review catches a supplied destructive data/consumer risk with evidence',
);
check(
  productionReviewConditional?.skills_active.includes('production-change-review') &&
    productionReviewConditional.expected_validation.includes('CONDITIONAL') &&
    productionReviewConditional.expected_validation.includes('staging browser smoke remains unrun'),
  'Production change review preserves bounded findings and validation gaps for a low-data-risk change',
);
check(
  productionReviewGitBoundary?.skills_active.includes('git-command-listing') &&
    productionReviewGitBoundary.skills_unnecessary.includes('production-change-review'),
  'Remote Git command listing does not activate production change review',
);
check(
  read('skills/production-change-review/SKILL.md').includes('This is not a zero-risk guarantee') &&
    read('skills/production-change-review/agents/openai.yaml').includes(
      'allow_implicit_invocation: true',
    ),
  'Production review keeps bounded status language and automatic skill discovery enabled',
);
check(
  read('skills/fullstack-performance-optimization/SKILL.md').includes(
    'Keep the existing visual hierarchy, design direction, component language, layout, and interactions unchanged by default',
  ) &&
    read('skills/fullstack-performance-optimization/SKILL.md').includes(
      'Preserve API schemas, field meaning, status and error behavior',
    ) &&
    read('evaluation/fixtures/fullstack-performance/PROJECT.md').includes(
      'All measurements and records are generated',
    ),
  'Performance skill keeps visual/data contracts and synthetic evidence boundaries',
);
const impactWorkflow = read('workflows/impact-to-evidence.md');
check(
  impactWorkflow.includes('Project Readiness Map') &&
    impactWorkflow.includes('BLOCKED') &&
    impactWorkflow.includes('NOT_RUN') &&
    impactWorkflow.includes('statistical significance'),
  'Impact-to-evidence workflow defines evidence states and evaluation limits',
);
const repeatability = require('./repeatability.cjs');
const repeatabilityContract = yaml.load(read('evaluation/repeatability-contract.yaml'));
check(
  typeof repeatability.summarize === 'function' &&
    repeatabilityContract.schema === 'devbrain-repeatability-contract' &&
    fs.existsSync(path.join(root, 'evaluation/test-repeatability.cjs')),
  'Repeated-run reliability tool, contract, and tests are connected',
);
check(
  JSON.stringify(manifest.always_load) === '["runtime/session-baseline.md"]',
  'Expanded catalog is not added to startup',
);
const singlePositiveCount = catalog.skills.filter(
  (skill) => scenarios.filter((scenario) => scenario.skills_active.includes(skill.id)).length === 1,
).length;
console.log(
  'PASS: ' +
    checks +
    ' skill-system contract checks across ' +
    actual.length +
    ' skills; ' +
    singlePositiveCount +
    ' have exactly one positive routing contract. Native behavior is not established by these checks.',
);
