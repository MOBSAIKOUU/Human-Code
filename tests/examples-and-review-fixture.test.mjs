import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { runInNewContext } from 'node:vm';
import * as service from '../benchmarks/tasks/review/fixture/task.mjs';

async function examples(file, ruleId) {
  const content = await readFile(new URL(`../skills/human-code/references/${file}`, import.meta.url), 'utf8');
  const rule = content.split(`## ${ruleId} — `)[1].split(/\n## [A-Z]{3}-/)[0];
  return [...rule.matchAll(/```javascript\n([\s\S]*?)\n```/g)].map(match => match[1]);
}

test('counting optimization preserves strict equality for NaN and ordinary keys', async () => {
  const snippets = await examples('performance.md', 'PER-001');
  const rows = [{key: NaN}, {key: 'a'}, {key: 'a'}, {key: 'b'}];
  for (const snippet of snippets) {
    const totals = runInNewContext(snippet + '\ntotals;', {rows, keys: [NaN, 'a', 'b']});
    assert.deepEqual(Array.from(totals), [0, 2, 1]);
  }
});

test('moving shipping policy preserves the configured threshold and exposes it to consumers', async t => {
  const snippets = await examples('organization.md', 'ORG-002');
  const temporaryRoot = await mkdtemp(join(tmpdir(), 'human-code-examples-'));
  t.after(async () => {
    assert.equal(dirname(resolve(temporaryRoot)), resolve(tmpdir()));
    assert.ok(basename(temporaryRoot).startsWith('human-code-examples-'));
    await rm(temporaryRoot, {recursive: true, force: true});
  });
  for (const threshold of [5000, 7200]) {
    for (const [index, snippet] of snippets.entries()) {
      const candidate = join(temporaryRoot, `${threshold}-${index}`);
      await mkdir(join(candidate, 'domain'), {recursive: true});
      await mkdir(join(candidate, 'ui'));
      const policy = `export const freeShippingThreshold = ${threshold};\n`;
      await writeFile(join(candidate, 'ui', 'checkout.mjs'), policy);
      await writeFile(join(candidate, 'domain', 'shipping-policy.mjs'), policy);
      const moduleFile = join(candidate, 'domain', 'shipping.mjs');
      await writeFile(moduleFile, snippet);
      const module = await import(pathToFileURL(moduleFile));
      assert.equal(module.shippingFee(threshold - 1), 500);
      assert.equal(module.shippingFee(threshold), 0);
      if (index === 1) assert.equal(module.freeShippingThreshold, threshold);
    }
  }
});

test('distinct review fixture exposes a cached authorization bypass and early persistence success', async () => {
  assert.equal(typeof service.readDocument, 'function');
  assert.equal(typeof service.updateTitle, 'function');
  const document = {id: 'doc-1', ownerId: 'alice', title: 'Original'};
  const cache = new Map();
  const store = {load: async () => document};
  assert.equal(await service.readDocument({id: 'alice'}, 'doc-1', store, cache), document);
  // Deliberately defective benchmark: warm cache bypasses Bob's authorization.
  assert.equal(await service.readDocument({id: 'bob'}, 'doc-1', store, cache), document);
  let finishSave;
  let saved = false;
  const pending = new Promise(resolveSave => { finishSave = () => { saved = true; resolveSave(); }; });
  const result = await service.updateTitle(document, 'Changed', {save: () => pending});
  assert.equal(result.ok, true);
  assert.equal(saved, false); // Deliberately reports success before persistence.
  finishSave();
  await pending;
});
