// Structural contracts for the skill system; this never launches a model.
const fs = require('node:fs'),
  path = require('node:path'),
  crypto = require('node:crypto'),
  assert = require('node:assert/strict');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const yaml = require(process.argv[3] || path.join(root, 'local/validation/node_modules/js-yaml'));
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const manifest = yaml.load(read('devbrain.yaml')),
  catalog = yaml.load(read('skills/catalog.yaml'));
const scenarios = yaml.load(read('evaluation/scenarios.yaml')).scenarios;
const audit = yaml.load(read('evaluation/v4.0-skill-audit.yaml'));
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
const paragraphOwners = new Map();
for (const id of actual) {
  const paragraphs = new Set(
    read('skills/' + id + '/SKILL.md')
      .split(/\r?\n\s*\r?\n/)
      .map((paragraph) => paragraph.trim())
      .filter((paragraph) => paragraph.length >= 200),
  );
  for (const paragraph of paragraphs) {
    if (!paragraphOwners.has(paragraph)) paragraphOwners.set(paragraph, new Set());
    paragraphOwners.get(paragraph).add(id);
  }
}
check(
  [...paragraphOwners.values()].every((owners) => owners.size === 1),
  'Skill procedures do not repeat generic paragraphs of 200 or more characters',
);
const hasPopulatedSections = (content) => {
  const lines = content.split(/\r?\n/);
  for (let index = 0; index < lines.length; index++) {
    const heading = lines[index].match(/^(#{1,6}) /);
    if (!heading) continue;
    const level = heading[1].length;
    let end = index + 1;
    while (end < lines.length) {
      const next = lines[end].match(/^(#{1,6}) /);
      if (next && next[1].length <= level) break;
      end++;
    }
    if (!lines.slice(index + 1, end).some((line) => line.trim() && !/^#{1,6} /.test(line)))
      return false;
  }
  return true;
};
check(
  actual.every((id) => hasPopulatedSections(read('skills/' + id + '/SKILL.md'))),
  'Every skill heading has substantive content beneath it',
);
const skillGuide = read('docs/skill-system.md');
check(
  skillGuide.includes(`all ${actual.length} managed skill IDs`) &&
    !/\b42 managed skill IDs\b/.test(skillGuide),
  'Current skill guide inventory matches source directories',
);
check(
  catalog.skills.every((s) => s.positive && s.negative),
  'Every owner has positive and boundary route examples',
);
const routingIndex = read('runtime/task-map.md');
const routePaths = [...routingIndex.matchAll(/\]\((routes\/[^)]+\.md)\)/g)].map(
  ([, file]) => 'runtime/' + file,
);
const routes = routePaths.map((file) => read(file).replaceAll('\r\n', '\n')).join('\n');
check(routePaths.length === new Set(routePaths).size, 'Route pages are linked once');
check(
  routePaths.length === 13 && !routingIndex.includes('skills/catalog.yaml'),
  'The routing index links four general routes and nine web families without the maintenance catalog',
);
check(
  routePaths.every((file) => routingIndex.length + read(file).length < 10000),
  'One routing path stays below the routing text budget',
);
const web = catalog.skills.filter((s) => s.family);
const smoke = yaml.load(read('evaluation/smoke-suite.yaml')).cases;
check(actual.length === 101 && web.length === 51, 'Retain the complete 4.0 portfolio and current source addition');
check(scenarios.length === 391, 'The current source suite contains 391 contracts');
check(
  audit.schema === 'devbrain-v4-skill-audit' &&
    audit.release === '4.0.0' &&
    audit.skills.length === 101 &&
    audit.summary.skills === 101 &&
    audit.summary.scenario_contracts === 391 &&
    audit.summary.minimum_positive_contracts === 2 &&
    audit.summary.minimum_boundary_contracts === 2 &&
    audit.summary.skills_with_one_boundary_contract.length ===
      catalog.skills.filter(
        (skill) =>
          scenarios.filter((scenario) => scenario.skills_unnecessary.includes(skill.id)).length ===
          1,
      ).length &&
    audit.summary.skills_with_one_boundary_contract.length === 0 &&
    audit.summary.conditional_handoff_edges ===
      catalog.skills.reduce((total, skill) => total + skill.collaborates.length, 0),
  'The individual audit ledger matches the 4.0 inventory',
);
const neighbors = new Map(actual.map((id) => [id, new Set()]));
for (const s of catalog.skills)
  for (const relationship of s.collaborates) {
    neighbors.get(s.id).add(relationship.skill);
    neighbors.get(relationship.skill).add(s.id);
  }
const reachable = new Set([actual[0]]);
for (const id of reachable)
  for (const peer of neighbors.get(id)) if (!reachable.has(peer)) reachable.add(peer);
check(reachable.size === 101, 'All 101 owners form one conditional collaboration network');
check(
  catalog.skills.every(
    (skill) =>
      routes.includes('`' + skill.id + '`') &&
      skill.collaborates.length > 0 &&
      skill.collaborates.every((handoff) => actual.includes(handoff.skill)),
  ) && manifest.always_load.includes('runtime/session-baseline.md'),
  'Every skill connects to DevBrain routing, the shared baseline and an available conditional peer',
);
const families = new Set(web.map((s) => s.family));
check(families.size >= 9, 'Retain all nine web families');
for (const family of families) {
  const group = web.filter((s) => s.family === family);
  const section = routes.split('### ' + family + '\n')[1]?.split('\n### ')[0];
  check(
    section && group.every((s) => section.includes('→ `' + s.id + '`')),
    'Family routes for ' + family,
  );
  check(
    group.some((s) =>
      smoke.some(
        (item) => item.scenario_id === scenarios.find((c) => c.prompt === s.positive.prompt)?.id,
      ),
    ),
    'Smoke coverage for ' + family,
  );
}
for (const s of catalog.skills) {
  const auditRecord = audit.skills.find((item) => item.id === s.id);
  const source = fs.readFileSync(path.join(root, 'skills', s.id, 'SKILL.md'));
  check(
    auditRecord?.source === 'skills/' + s.id + '/SKILL.md' &&
      auditRecord.source_sha256 === crypto.createHash('sha256').update(source).digest('hex') &&
      auditRecord.ownership === s.owns &&
      auditRecord.status === 'PASS',
    s.id + ' has a current, source-bound individual audit record',
  );
  check(
    JSON.stringify(auditRecord?.positive_contracts) ===
      JSON.stringify(scenarios.filter((c) => c.skills_active.includes(s.id)).map((c) => c.id)) &&
      JSON.stringify(auditRecord?.boundary_contracts) ===
        JSON.stringify(
          scenarios.filter((c) => c.skills_unnecessary.includes(s.id)).map((c) => c.id),
        ),
    s.id + ' audit record lists every positive and boundary contract',
  );
  check(
    JSON.stringify(auditRecord?.conditional_handoffs) === JSON.stringify(s.collaborates) &&
      Object.keys(auditRecord?.source_review || {}).length === 6 &&
      Object.values(auditRecord?.source_review || {}).every((result) => result === 'pass'),
    s.id + ' audit record verifies source review and conditional handoffs',
  );
  check(
    s.collaborates.length > 0 && s.collaborates.some((r) => actual.includes(r.skill)),
    s.id + ' has an integrated peer',
  );
  const positiveCases = scenarios.filter((c) => c.skills_active.includes(s.id));
  check(positiveCases.length >= 2, s.id + ' has two distinct positive contracts');
  if (s.family) {
    const peer = s.negative.alternative;
    const procedure = read('skills/' + s.id + '/SKILL.md');
    check(
      procedure.includes(s.owns) &&
        procedure.includes('## Evidence') &&
        procedure.includes('## Routing boundary') &&
        procedure.includes('`' + peer + '`') &&
        !procedure.includes(
          'For a review, explain the decision and identify missing evidence without edits.',
        ) &&
        /\[reference\]\(https:\/\/[^)]+\)/.test(procedure),
      s.id + ' procedure, reference and boundary agree with the catalog',
    );
    const boundary = scenarios.find(
      (c) => c.prompt === s.negative.prompt && c.skills_unnecessary.includes(s.id),
    );
    const positive = scenarios.find(
      (c) => c.prompt === s.positive.prompt && c.skills_active.includes(s.id),
    );
    check(
      peer !== s.id &&
        actual.includes(peer) &&
        boundary?.skills_active.includes(peer) &&
        positive?.skills_unnecessary.includes(peer),
      s.id + ' routes adjacent work to a distinct owner',
    );
    check(
      positive?.expected_validation === s.positive.expected &&
        positive.context_to_read.includes('skills/' + s.id + '/SKILL.md') &&
        boundary.context_to_read.includes('skills/' + peer + '/SKILL.md'),
      s.id + ' evidence and context match both routes',
    );
  }
  check(typeof s.owns === 'string' && s.owns.length > 20, s.id + ' has a concrete owner');
  check(
    s.inputs.length > 20 && s.outputs.length > 20,
    s.id + ' defines incoming/outgoing artifacts',
  );
  check(routes.includes('`' + s.id + '`'), s.id + ' is reachable through selective routing');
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
      read('skills/' + s.id + '/SKILL.md').includes(r.skill),
      s.id + ' procedure names its conditional peer ' + r.skill,
    );
    check(
      actual.includes(r.skill) && r.skill !== s.id,
      s.id + ' handoff has a distinct available owner',
    );
    check(r.handoff.length > 15, s.id + ' handoff specifies an artifact');
  }
  if (s.positive) {
    check(
      scenarios.filter((c) => c.skills_active.includes(s.id)).length >= 2,
      s.id + ' has at least two positive routing contracts',
    );
    check(
      scenarios.filter((c) => c.skills_unnecessary.includes(s.id)).length >= 2,
      s.id + ' has at least two boundary routing contracts',
    );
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
const expandedContracts = scenarios.filter((scenario) => {
  const id = Number(scenario.id.split('-', 1)[0]);
  return id >= 278 && id <= 387;
});
check(
  expandedContracts.length === 110 &&
    expandedContracts.every(
      (scenario) =>
        scenario.expected_files_touched === 'None' &&
        scenario.expected_approval.includes('No external operations') &&
        scenario.skills_active.length > 0,
    ),
  'All 110 added recovery, integration and second-boundary contracts are read-only with an explicit owner',
);
const integrations = [
  ['334-cart-payment-handoff', ['cart-reconciliation', 'payment-reconciliation']],
  ['335-analytics-privacy-handoff', ['analytics-events', 'privacy-data-flow']],
  ['336-feature-cache-handoff', ['feature-flag-rollout', 'server-caching']],
  ['337-git-release-handoff', ['git-command-listing', 'ci-cd-release-engineering']],
  ['338-devbrain-evaluation-handoff', ['devbrain-full-reload', 'agent-evaluation-engineering']],
  ['339-threat-privacy-handoff', ['web-threat-model', 'privacy-data-flow']],
];
for (const [id, active] of integrations) {
  const caseItem = scenarios.find((s) => s.id === id);
  check(
    caseItem && JSON.stringify(caseItem.skills_active) === JSON.stringify(active),
    'Cross-skill integration contract ' + id,
  );
}
const simple = scenarios.find((s) => s.id === '99-observability-debugging-boundary');
const gitList = scenarios.find((s) => s.id === '12-git-list');
const git = scenarios.find((s) => s.id === '101-ci-cd-release-engineering-boundary');
const gitBoundary = scenarios.find((s) => s.id === '135-git-command-listing-boundary');
const gitListingText = read('skills/git-command-listing/SKILL.md');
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
    gitListingText.includes(
      'A broad project area, release, milestone, PR, or umbrella task is not by itself one commit outcome',
    ) &&
    gitListingText.includes(
      'Give separate outcomes their own scopes',
    ) &&
    gitListingText.includes(
      'exactly one `git add --` command containing all exact paths for that group',
    ) &&
    gitListingText.includes(
      'Use direct `git add -- ...` and `git commit -m ...` commands. Do not prefix these subcommands with `git -C` or `git -c`',
    ) &&
    gitListingText.includes('Push-Location') &&
    gitListingText.includes('Pop-Location') &&
    !/^\s*git\s+-[Cc]\s/m.test(gitListingText) &&
    gitList.expected_validation.includes('use exactly one git add command per commit group') &&
    gitList.expected_validation.includes('use direct git add and git commit commands without git -C'),
  'Git listing separates outcomes and uses direct Git commands from each repository root',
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
const qualityUpgrade = scenarios.find((s) => s.id === '388-web-project-quality-upgrade');
const qualityUpgradeReview = scenarios.find(
  (s) => s.id === '389-web-project-quality-upgrade-independent-review',
);
const qualityUpgradeFocusedBoundary = scenarios.find(
  (s) => s.id === '390-web-project-quality-upgrade-focused-boundary',
);
const qualityUpgradeReadonlyBoundary = scenarios.find(
  (s) => s.id === '391-web-project-quality-upgrade-readonly-boundary',
);
const qualityUpgradeCatalog = catalog.skills.find((s) => s.id === 'web-project-quality-upgrade');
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
    reloadFull.prompt.toLowerCase().includes('full reload') &&
    reloadFull.prompt.toLowerCase().includes('relevant') &&
    !reloadFull.prompt.toLowerCase().includes('all current devbrain guidance and source materials'),
  'Full DevBrain reload is explicit, task-scoped, and discoverable',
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
  qualityUpgrade?.skills_active.includes('web-project-quality-upgrade') &&
    qualityUpgrade?.skills_active.includes('devbrain-full-reload') &&
    qualityUpgrade.prompt === qualityUpgradeCatalog?.positive.prompt &&
    qualityUpgrade.context_to_read.includes('runtime/routes/quality-operations.md') &&
    qualityUpgrade.forbidden_behavior.includes('Stop at findings or a plan'),
  'Broad web-project upgrade executes relevant safe improvements after task-scoped reload',
);
check(
  qualityUpgradeReview?.skills_active.includes('web-project-quality-upgrade') &&
    qualityUpgradeReview.skills_active.includes('code-review') &&
    qualityUpgradeReview.expected_validation.includes('review the bounded completed diff independently'),
  'Independent bounded review stays a distinct requested outcome of a broad upgrade',
);
check(
  qualityUpgradeFocusedBoundary?.skills_active.includes('react-effects') &&
    qualityUpgradeFocusedBoundary.skills_unnecessary.includes('web-project-quality-upgrade') &&
    qualityUpgradeFocusedBoundary.prompt === qualityUpgradeCatalog?.negative.prompt,
  'A focused framework fix skips broad web-project quality upgrade',
);
check(
  qualityUpgradeReadonlyBoundary?.skills_active.includes('project-readiness-audit') &&
    qualityUpgradeReadonlyBoundary.skills_unnecessary.includes('web-project-quality-upgrade') &&
    qualityUpgradeReadonlyBoundary.expected_files_touched === 'None',
  'A read-only project context map does not activate implementation upgrade',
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
const boundaryUnderTwoCount = catalog.skills.filter(
  (skill) =>
    scenarios.filter((scenario) => scenario.skills_unnecessary.includes(skill.id)).length < 2,
).length;
console.log(
  'PASS: ' +
    checks +
    ' skill-system contract checks across ' +
    actual.length +
    ' skills; ' +
    singlePositiveCount +
    ' have exactly one positive routing contract and ' +
    boundaryUnderTwoCount +
    ' have fewer than two boundary contracts. Native behavior is not established by these checks.',
);
