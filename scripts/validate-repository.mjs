import { readFile, readdir, realpath, stat } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const topics = {naming:'NAM', 'control-flow':'CTL', functions:'FUN', abstractions:'ABS', organization:'ORG', documentation:'DOC', dependencies:'DEP', 'error-handling':'ERR', testing:'TST', security:'SEC', performance:'PER', refactoring:'REF', 'code-review':'REV'};
const ruleFields = ['Rule', 'Applicability', 'Rationale', 'Discouraged Example', 'Preferred Example', 'Exceptions', 'Verification'];
const requiredDocuments = ['README.md', 'CONTRIBUTING.md', 'CHANGELOG.md', 'docs/philosophy.md', 'docs/installation.md', 'docs/rule-specification.md', 'docs/verification.md', 'benchmarks/README.md', 'benchmarks/rubric.md', 'benchmarks/results/run-template.json', 'benchmarks/results/authoring-evaluation.md'];

function within(root, target) {
  const path = relative(root, target);
  return path !== '..' && !path.startsWith('..\\') && !path.startsWith('../') && !isAbsolute(path);
}

// Mask fenced examples so illustrative rules and links are never interpreted.
function activeMarkdown(source) {
  let fence = null;
  return source.replaceAll('\r\n', '\n').split('\n').map(line => {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (!fence && marker) { fence = marker[1]; return '[code example]'; }
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && marker[2].trim() === '') fence = null;
      return '';
    }
    return line;
  }).join('\n');
}

function links(source) {
  return [...activeMarkdown(source).replace(/`+[^`\n]*`+/g, '').matchAll(/\[[^\]]*\]\(([^)]+)\)/g)].map(m => m[1].replace(/^<|>$/g, ''));
}

function anchors(source) {
  const text = activeMarkdown(source);
  const found = new Set([...text.matchAll(/<a\s+id="([^"]+)"\s*><\/a>/g)].map(m => m[1]));
  const counts = new Map();
  for (const heading of text.matchAll(/^#{1,6}\s+(.+)$/gm)) {
    const slug = heading[1].toLowerCase().replace(/[^\p{L}\p{N}_\-\s]/gu, '').replace(/\s/g, '-');
    const count = counts.get(slug) ?? 0;
    found.add(count ? `${slug}-${count}` : slug);
    counts.set(slug, count + 1);
  }
  return found;
}

async function markdownFiles(root, errors, skip = new Set()) {
  const files = [];
  async function visit(directory) {
    for (const entry of await readdir(directory, {withFileTypes: true})) {
      if (skip.has(entry.name)) continue;
      const path = join(directory, entry.name);
      let actual;
      try { actual = await realpath(path); }
      catch { errors.push(`Unresolvable path: ${path}`); continue; }
      if (!within(root, actual)) { errors.push(`Path escapes bundle: ${path}`); continue; }
      // Do not traverse links, including cycles; validate their link targets separately.
      if (entry.isSymbolicLink()) continue;
      if (entry.isDirectory()) await visit(path);
      else if (entry.name.endsWith('.md')) files.push(path);
    }
  }
  await visit(root);
  return files;
}

async function checkLinks(files, boundary, errors) {
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    for (const target of links(source)) {
      if (/^(https?:|mailto:)/i.test(target)) continue;
      const [encodedPath, encodedAnchor] = target.split('#');
      let destination, anchor;
      try {
        destination = encodedPath ? resolve(dirname(file), decodeURIComponent(encodedPath)) : file;
        anchor = encodedAnchor === undefined ? null : decodeURIComponent(encodedAnchor);
      } catch { errors.push(`Invalid encoded link in ${file}: ${target}`); continue; }
      try {
        const actual = await realpath(destination);
        if (!within(boundary, actual)) { errors.push(`Link escapes bundle in ${file}: ${target}`); continue; }
        if (anchor && (await stat(actual)).isFile() && !anchors(await readFile(actual, 'utf8')).has(anchor)) errors.push(`Missing anchor in ${file}: ${target}`);
      } catch { errors.push(`Unresolved link in ${file}: ${target}`); }
    }
  }
}

function checkFrontmatter(source, skillDirectory, errors) {
  const front = source.replaceAll('\r\n', '\n').match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!front) { errors.push('SKILL.md needs closed YAML frontmatter'); return; }
  const values = {};
  for (const line of front[1].split('\n')) {
    const pair = line.match(/^(name|description):\s*(.+)$/);
    if (!pair || Object.hasOwn(values, pair[1])) { errors.push(`Unsupported or duplicate frontmatter line: ${line}`); continue; }
    try { values[pair[1]] = pair[2].startsWith('"') ? JSON.parse(pair[2]) : pair[2]; }
    catch { errors.push(`Invalid quoted frontmatter scalar: ${pair[1]}`); }
  }
  if (typeof values.name !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(values.name) || values.name.length > 64 || values.name !== basename(skillDirectory)) errors.push('Skill name must match its directory and use a valid lowercase identifier');
  if (typeof values.description !== 'string' || !values.description.trim() || values.description.length > 1024) errors.push('Skill description must contain 1–1024 characters');
}

export async function validateSkill(skillDirectory) {
  const errors = [];
  let root;
  try { root = await realpath(skillDirectory); }
  catch { return [`Missing skill directory: ${skillDirectory}`]; }
  const files = await markdownFiles(root, errors);
  const entry = join(root, 'SKILL.md');
  let source;
  try { source = await readFile(entry, 'utf8'); }
  catch { return [...errors, 'Missing SKILL.md']; }
  checkFrontmatter(source, resolve(skillDirectory), errors);
  const entryLinks = links(source);
  const ids = new Set();
  for (const [name, prefix] of Object.entries(topics)) {
    const ref = join(root, 'references', `${name}.md`);
    if (!entryLinks.includes(`references/${name}.md`)) errors.push(`Entry point must link to ${name}.md`);
    if (!files.includes(ref)) { errors.push(`Missing canonical reference: ${name}.md`); continue; }
    const content = activeMarkdown(await readFile(ref, 'utf8'));
    const rules = [...content.matchAll(/^## ([A-Z]{3}-\d{3}) — .+$/gm)];
    if (!rules.length) errors.push(`No rule definitions: ${name}.md`);
    for (let i = 0; i < rules.length; i++) {
      const id = rules[i][1];
      if (ids.has(id)) errors.push(`Duplicate rule ID: ${id}`);
      ids.add(id);
      if (!id.startsWith(prefix + '-')) errors.push(`Wrong topic prefix: ${id} in ${name}.md`);
      const block = content.slice(rules[i].index, rules[i + 1]?.index ?? content.length);
      const severity = [...block.matchAll(/^Severity: (MUST NOT|MUST|SHOULD|MAY)$/gm)];
      if (severity.length !== 1) errors.push(`${id} needs exactly one valid Severity`);
      for (const field of ruleFields) {
        const parts = [...block.matchAll(new RegExp(`^### ${field}\\s*$`, 'gm'))];
        if (parts.length !== 1) { errors.push(`${id} needs exactly one ${field} field`); continue; }
        const rest = block.slice(parts[0].index + parts[0][0].length).split(/^### /m)[0];
        if (!rest.trim()) errors.push(`${id} has empty ${field}`);
      }
    }
  }
  try {
    const uiPath = join(root, 'agents', 'openai.yaml');
    if (!within(root, await realpath(uiPath))) errors.push('OpenAI metadata escapes bundle');
    else {
      const ui = await readFile(uiPath, 'utf8');
      const values = {};
      for (const match of ui.matchAll(/^  (display_name|short_description|default_prompt): (".*")$/gm)) {
        try { values[match[1]] = JSON.parse(match[2]); } catch { errors.push(`Invalid UI scalar: ${match[1]}`); }
      }
      if (values.display_name !== 'Human Code') errors.push('Missing Human Code display name');
      if (typeof values.short_description !== 'string' || values.short_description.length < 25 || values.short_description.length > 64) errors.push('UI short description must have 25–64 characters');
      if (!values.default_prompt?.includes('$human-code')) errors.push('UI default prompt must mention $human-code');
    }
  } catch { errors.push('Missing agents/openai.yaml'); }
  await checkLinks(files, root, errors);
  return errors;
}

export async function validateRepository(rootDirectory) {
  let root;
  try { root = await realpath(rootDirectory); }
  catch { return [`Missing repository: ${rootDirectory}`]; }
  const errors = await validateSkill(join(root, 'skills', 'human-code'));
  for (const document of requiredDocuments) {
    try { if (!(await stat(join(root, document))).isFile()) errors.push(`Not a file: ${document}`); }
    catch { errors.push(`Missing project file: ${document}`); }
  }
  const files = await markdownFiles(root, errors, new Set(['.git', '.superpowers', '.worktrees', 'node_modules']));
  await checkLinks(files, root, errors);
  return [...new Set(errors)];
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2);
  const root = resolve(args.find(arg => arg !== '--skill-only') ?? '.');
  const errors = await (args.includes('--skill-only') ? validateSkill(root) : validateRepository(root));
  for (const error of errors) console.error(error);
  if (errors.length) process.exitCode = 1;
  else console.log('PASS structural validation (repository-specific scalar YAML checks; not a general YAML validator)');
}
