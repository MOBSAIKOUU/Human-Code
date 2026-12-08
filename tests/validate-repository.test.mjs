import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { validateSkill, validateRepository } from '../scripts/validate-repository.mjs';

const topics = {naming:'NAM', 'control-flow':'CTL', functions:'FUN', abstractions:'ABS', organization:'ORG', documentation:'DOC', dependencies:'DEP', 'error-handling':'ERR', testing:'TST', security:'SEC', performance:'PER', refactoring:'REF', 'code-review':'REV'};
const fields = ['Rule', 'Applicability', 'Rationale', 'Discouraged Example', 'Preferred Example', 'Exceptions', 'Verification'];
const rule = (prefix, omit = '') => `# Topic\n\n## ${prefix}-001 — A concrete choice\n\nSeverity: SHOULD\n\n` + fields.filter(f => f !== omit).map(f => `### ${f}\n\nRelevant content.\n`).join('\n');

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'human-code-validator-'));
  t.after(() => rm(root, {recursive: true, force: true}));
  const skill = join(root, 'skills', 'human-code');
  await mkdir(join(skill, 'references'), {recursive: true});
  await mkdir(join(skill, 'agents'));
  await writeFile(join(skill, 'SKILL.md'), '---\nname: "human-code"\ndescription: "Use when editing code for human readability."\n---\n# Human Code\n' + Object.keys(topics).map(n => `[${n}](references/${n}.md)`).join('\n'));
  for (const [name, prefix] of Object.entries(topics)) await writeFile(join(skill, 'references', `${name}.md`), rule(prefix));
  await writeFile(join(skill, 'agents', 'openai.yaml'), 'interface:\n  display_name: "Human Code"\n  short_description: "Code that humans can understand and maintain"\n  default_prompt: "Use $human-code to review this code."\n');
  return {root, skill};
}

test('accepts a self-contained installable skill', async t => {
  const {skill} = await fixture(t);
  assert.deepEqual(await validateSkill(skill), []);
});

test('rejects a missing referenced file', async t => {
  const {skill} = await fixture(t);
  await rm(join(skill, 'references', 'naming.md'));
  assert.ok((await validateSkill(skill)).length > 0);
});

test('rejects a name/directory mismatch', async t => {
  const {skill} = await fixture(t);
  await writeFile(join(skill, 'SKILL.md'), '---\nname: "another-name"\ndescription: "Use when editing."\n---\n');
  assert.ok((await validateSkill(skill)).length > 0);
});

test('rejects duplicate rule IDs and missing semantic fields', async t => {
  const {skill} = await fixture(t);
  await writeFile(join(skill, 'references', 'naming.md'), rule('NAM') + '\n' + rule('NAM', 'Verification'));
  const errors = await validateSkill(skill);
  assert.ok(errors.some(e => /duplicate/i.test(e)));
  assert.ok(errors.some(e => /Verification/.test(e)));
});

test('accepts encoded local paths and ignores fenced example links', async t => {
  const {skill} = await fixture(t);
  await writeFile(join(skill, 'references', 'extra note.md'), '# Extra note\n');
  await writeFile(join(skill, 'references', 'naming.md'), rule('NAM') + '\n[Extra](extra%20note.md)\n[Web](https://example.com/)\n```md\n[Example](missing.md)\n## NAM-001 — not an actual definition\n```\n');
  assert.deepEqual(await validateSkill(skill), []);
});

test('rejects missing local anchors', async t => {
  const {skill} = await fixture(t);
  await writeFile(join(skill, 'references', 'naming.md'), rule('NAM') + '\n[Missing](functions.md#not-present)\n');
  assert.ok((await validateSkill(skill)).length > 0);
});

test('rejects a real file outside the installed directory', async t => {
  const {root, skill} = await fixture(t);
  await writeFile(join(root, 'outside.md'), '# Outside\n');
  await writeFile(join(skill, 'references', 'naming.md'), rule('NAM') + '\n[Escape](../../../outside.md)\n');
  assert.ok((await validateSkill(skill)).length > 0);
});

test('rejects a directory junction that escapes the bundle', async t => {
  const {root, skill} = await fixture(t);
  const outside = join(root, 'outside');
  await mkdir(outside);
  await writeFile(join(outside, 'note.md'), '# Outside\n');
  await symlink(outside, join(skill, 'linked'), 'junction');
  await writeFile(join(skill, 'references', 'naming.md'), rule('NAM') + '\n[Escape](../linked/note.md)\n');
  assert.ok((await validateSkill(skill)).length > 0);
});

test('repository validation detects missing required project documents', async t => {
  const {root} = await fixture(t);
  assert.ok((await validateRepository(root)).length > 0);
});
