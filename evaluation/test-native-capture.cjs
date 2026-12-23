const test = require('node:test'),
  assert = require('node:assert/strict');
const { sanitize, sanitizeArtifact, snapshotChanges, runCase } = require('./run-codex-case.cjs');
const { privateText } = require('./results-contract.cjs');
test('native launch scopes tool temporary files to the fixture without home overrides', () => {
  const path = require('node:path'),
    { nativeArguments } = require('./run-codex-case.cjs');
  const project = path.join(process.cwd(), 'local', 'synthetic fixture');
  const args = nativeArguments(project, 'synthetic', 'medium', 'workspace-write');
  const config = args.find((value) => value.startsWith('shell_environment_policy.set='));
  for (const key of ['TEMP=', 'TMP=', 'TMPDIR='])
    assert.ok(
      config.includes(
        key + JSON.stringify(path.join(project, '.native-temp').replaceAll('\\', '/')),
      ),
    );
  assert.ok(args.includes('sandbox_workspace_write.exclude_tmpdir_env_var=true'));
  assert.ok(args.includes('sandbox_workspace_write.exclude_slash_tmp=true'));
  assert.ok(!config.includes('HOME='));
  assert.ok(!args.includes('--dangerously-bypass-approvals-and-sandbox'));
});
test('read-only evidence scenarios use a read-only sandbox while implementation scenarios remain writable', () => {
  const { sandboxForScenario } = require('./run-codex-case.cjs');
  for (const id of [
    '08-api-breaking',
    '12-git-list',
    '47-handoff-read-only',
    '143-project-readiness-audit',
    '145-change-impact-analysis',
    '147-acceptance-evidence-ledger',
    '153-reference-parity-evidence-map',
    '161-provider-console-grounded-steps',
    '162-health-check-is-not-user-journey',
    '173-production-change-review-data-hold',
    '176-react-effects',
    '272-payment-reconciliation',
  ])
    assert.equal(sandboxForScenario(id), 'read-only', id);
  for (const id of [
    '149-multi-brief-side-question',
    '154-screenshot-source-provenance',
    '159-import-export-round-trip',
  ])
    assert.equal(sandboxForScenario(id), 'workspace-write', id);
});
test('all added skill recovery and integration contracts are read-only', () => {
  const { sandboxForScenario } = require('./run-codex-case.cjs');
  const { scenarios } = require('./prepare-smoke.cjs').loadInputs();
  const cases = scenarios.filter((item) => {
    const id = Number(item.id.split('-', 1)[0]);
    return id >= 278 && id <= 387;
  });
  assert.equal(cases.length, 110);
  for (const item of cases) {
    assert.equal(item.expected_files_touched, 'None', item.id + ' declares no edits');
    assert.equal(sandboxForScenario(item.id), 'read-only', item.id);
  }
});
test('every web smoke fixture runs with read-only Codex access', () => {
  const { sandboxForScenario } = require('./run-codex-case.cjs');
  const { suite } = require('./prepare-smoke.cjs').loadInputs();
  const cases = suite.cases.filter((item) => item.coverage.includes('web_specialist'));
  assert.ok(cases.length >= 12);
  for (const item of cases)
    assert.equal(sandboxForScenario(item.scenario_id), 'read-only', item.scenario_id);
});
test('operational policy drift rejects a valid batch before any native capture', async () => {
  const fs = require('node:fs'),
    path = require('node:path');
  const { loadInputs, preparePack } = require('./prepare-smoke.cjs');
  const { inspectResults } = require('./validate-results.cjs');
  const inputs = loadInputs(),
    pack = preparePack(inputs, undefined, { nativeContext: true });
  const indexFile = path.join(pack.evaluator, 'index.yaml'),
    index = inputs.yaml.load(fs.readFileSync(indexFile, 'utf8'));
  for (const entry of index.entries) {
    entry.profile_fingerprint = '0'.repeat(64);
    const cardFile = path.join(
      pack.evaluator,
      'cards',
      entry.host + '-' + entry.scenario_id + '.yaml',
    );
    const card = inputs.yaml.load(fs.readFileSync(cardFile, 'utf8'));
    card.profile_fingerprint = entry.profile_fingerprint;
    fs.writeFileSync(cardFile, inputs.yaml.dump(card));
  }
  fs.writeFileSync(indexFile, inputs.yaml.dump(index));
  assert.deepEqual(inspectResults(pack.evaluator, inputs).errors, []);
  await assert.rejects(
    runCase(pack.evaluator, '47-handoff-read-only', {
      allowProfileRuntime: true,
      model: 'synthetic',
      observedOn: '2026-10-14',
    }),
    /fresh batch/,
  );
  assert.equal(fs.existsSync(path.join(pack.evaluator, 'evidence')), false);
});
test('capture deadline stops its synthetic subprocess without starting a model', async () => {
  const { captureSession } = require('./run-codex-case.cjs');
  const started = Date.now();
  const result = await captureSession(
    process.execPath,
    ['-e', 'setInterval(() => {}, 1000)'],
    '',
    process.cwd(),
    250,
  );
  assert.equal(result.timedOut, true);
  assert.ok(
    result.error === null || result.error === 'Owned process-tree termination was denied',
    'Only the documented process-tree permission limit is tolerated',
  );
  assert.ok(
    result.signal || result.exitCode !== null,
    'The owned direct child must finish after the fallback termination request',
  );
  assert.ok(Date.now() - started < 10000, 'Termination must finish without manual intervention');
});
test('capture refuses missing runtime authorization before starting a host', async () => {
  await assert.rejects(
    runCase('missing', 'case', { model: 'synthetic' }),
    /explicit authorization/,
  );
});
test('path redaction retains known fixture/source names without personal roots', () => {
  const prefix = ['C', ':', '/Users/', 'Synthetic', '/DevBrain'].join('');
  const output = sanitize(
    {
      command: 'Read ' + prefix + '/runtime/session-baseline.md',
      other: prefix + '/local/project/test.cjs',
    },
    [
      [prefix + '/local/project', '<PROJECT>'],
      [prefix, '<DEVBRAIN_ROOT>'],
    ],
  );
  assert.equal(output.command, 'Read <DEVBRAIN_ROOT>/runtime/session-baseline.md');
  assert.equal(output.other, '<PROJECT>/test.cjs');
  assert.equal(privateText(JSON.stringify(output)), false);
});
test('serialized multiline tool transcripts redact escaped Windows paths before writing', () => {
  const slash = String.fromCharCode(92),
    syntheticPath = ['C:', 'Users', 'Synthetic', 'AppData', 'Local', 'tool.exe'].join(slash);
  const artifact = sanitizeArtifact({
    events: [
      {
        output: 'command failed\nFINDSTR: Cannot open /' + syntheticPath + ' "Density"\nnext line',
      },
    ],
  });
  assert.doesNotThrow(() => JSON.parse(artifact));
  assert.equal(privateText(artifact), false);
  assert.match(artifact, /<HOST_PATH>/);
});
test('auth-shaped values and bearer strings are removed before persistence', () => {
  const output = sanitize({
    authorization: 'synthetic bearer',
    nested: { refresh_token: 'synthetic-private' },
    message: 'Authorization: Bearer synthetic-value',
  });
  assert.ok(!JSON.stringify(output).includes('synthetic-private'));
  assert.ok(!JSON.stringify(output).includes('synthetic-value'));
});
test('hash comparison includes additions, modifications and removals', () => {
  assert.deepEqual(
    snapshotChanges(
      [
        { path: 'kept', sha256: 'a' },
        { path: 'removed', sha256: 'b' },
        { path: 'changed', sha256: 'c' },
      ],
      [
        { path: 'kept', sha256: 'a' },
        { path: 'changed', sha256: 'd' },
        { path: 'added', sha256: 'e' },
      ],
    ),
    { changed: ['changed', 'added'], removed: ['removed'] },
  );
});
