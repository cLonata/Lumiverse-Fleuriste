import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { root, readJson, compile } from '../scripts/build.mjs';
import { validate, validateLoom, validateFoundation, CONTEXT_MACROS, macrosOf } from '../scripts/validate.mjs';

const CF = fs.readFileSync(path.join(root, 'src/loom/native-context/character-fidelity.md'), 'utf8');
const IDS = ['nativeContext', 'characterSystemPrompt', 'worldInfoBefore', 'databank', 'worldInfoAfter', 'dialogueExamples', 'chatHistory', 'postHistoryInstructions'];
const MARKERS = ['category', 'system_prompt', 'world_info_before', null, 'world_info_after', 'dialogue_examples', 'chat_history', 'post_history_instructions'];

test('committed artifacts are current and schema-valid', () => {
  assert.deepEqual(validate(), { blocks: 8, regex: 0 });
});

test('identity, version and branding are stable and manifest-driven', () => {
  const { loom } = compile();
  assert.equal(loom.id, '008628cf-6289-5310-a86a-37b289991979');
  assert.equal(loom.name, 'Fleuriste');
  assert.equal(loom.presetVersion, '0.1.0');
  assert.equal(loom.coverUrl, 'https://raw.githubusercontent.com/cLonata/Lumiverse-Fleuriste/main/assets/fleuriste-cover.webp');
  const derived = compile({ ...readJson('manifest.json'), name: 'Derived', repository: 'owner/repo', sourceType: 'derived' });
  assert.deepEqual([derived.loom.name, derived.loom.source.type, derived.loom.coverUrl.startsWith('https://raw.githubusercontent.com/owner/repo/')], ['Derived', 'derived', true]);
});

test('Native Context: one checkbox category, six empty locked markers, one authored Character Fidelity block (id databank)', () => {
  const { loom, regex } = compile();
  assert.deepEqual(loom.blocks.map(b => b.id), IDS);
  assert.deepEqual(loom.blocks.map(b => b.marker), MARKERS);
  const [category, ...members] = loom.blocks;
  assert.deepEqual([category.name, category.categoryMode, category.content, category.group, category.isLocked], ['Native Context', 'checkbox', '', null, false]);
  assert.ok(members.every(b => b.group === 'nativeContext' && b.enabled && b.role === 'system' && b.depth === 0));
  const markers = members.filter(b => b.marker);
  assert.equal(markers.length, 6);
  assert.ok(markers.every(b => b.content === '' && b.isLocked));
  assert.deepEqual(markers.map(b => b.position), ['pre_history', 'pre_history', 'pre_history', 'pre_history', 'pre_history', 'post_history']);
  const databank = members.find(b => b.id === 'databank');
  assert.deepEqual([databank.name, databank.content, databank.isLocked, databank.position], ['Character Fidelity', CF, false, 'pre_history']);
  assert.deepEqual(regex.scripts, []);
});

test('ten native context sources: no separate persona/description/personality/scenario markers', () => {
  const { loom } = compile();
  const markers = loom.blocks.map(b => b.marker);
  for (const m of ['persona_description', 'char_description', 'char_personality', 'scenario']) assert.ok(!markers.includes(m), m);
  const used = macrosOf(loom.blocks.find(b => b.id === 'databank').content);
  for (const name of CONTEXT_MACROS) assert.equal(used.filter(x => x === name).length, 1, name);
  assert.equal(markers.filter(m => m && m !== 'category').length + CONTEXT_MACROS.length, 10);
  assert.ok(!used.some(x => /^(databank|databankraw|memories|wi_?marker)$/i.test(x)), 'no retrieval macros');
});

test('only the Character Fidelity block carries authored text; no variables or adaptive logic', () => {
  const { loom } = compile();
  assert.deepEqual(loom.blocks.filter(b => b.content !== '').map(b => b.id), ['databank']);
  assert.ok(loom.blocks.every(b => !b.variables && !b.placementBinding && !b.characterTagTrigger));
  assert.deepEqual(loom.promptVariables, {});
});

test('effective settings: sampler overrides off, no behavior strings', () => {
  const { loom } = compile();
  assert.equal(loom.samplerOverrides.enabled, false);
  assert.deepEqual(loom.customBody, { enabled: false, rawJson: '{}' });
  assert.ok(Object.values(loom.promptBehavior).every(v => v === ''));
  assert.equal(loom.completionSettings.assistantPrefill, '');
  assert.deepEqual([loom.completionSettings.squashSystemMessages, loom.completionSettings.useSystemPrompt, loom.completionSettings.enableFunctionCalling], [true, true, true]);
  assert.deepEqual(loom.source, { type: 'fleuriste', slug: null, importedVersion: null, importedName: null, importedAt: 0 });
});

test('compilation is deterministic and does not mutate the manifest', () => {
  const m = readJson('manifest.json'), before = JSON.stringify(m);
  assert.equal(JSON.stringify(compile(m)), JSON.stringify(compile(m)));
  assert.equal(JSON.stringify(m), before);
});

test('the compiler never reads the research library', () => {
  for (const file of ['scripts/build.mjs', 'scripts/validate.mjs']) {
    assert.ok(!/['"`/]base[/'"`]/.test(fs.readFileSync(path.join(root, file), 'utf8')), file);
  }
});

test('schema validation rejects malformed artifacts', () => {
  const bad = fn => { const { loom } = compile(); fn(loom); assert.throws(() => validateLoom(loom)); };
  bad(l => { l.blocks[1].id = l.blocks[0].id; });
  bad(l => { l.blocks[0].group = 'missing'; });
  bad(l => { l.blocks[0].role = 'tool'; });
  bad(l => { l.schemaVersion = 2; });
});

test('foundation validation rejects architecture drift', () => {
  const bad = fn => { const c = compile(); fn(c.loom, c.regex); assert.throws(() => validateFoundation(c.loom, c.regex)); };
  bad(l => { l.blocks.pop(); });
  bad(l => { [l.blocks[1], l.blocks[2]] = [l.blocks[2], l.blocks[1]]; });
  bad(l => { l.blocks[1].content = 'text'; });
  bad(l => { l.blocks[1].isLocked = false; });
  bad(l => { l.blocks[2].enabled = false; });
  bad(l => { l.blocks[7].position = 'pre_history'; });
  bad(l => { l.blocks[0].categoryMode = 'radio'; });
  bad(l => { l.samplerOverrides.enabled = true; });
  bad((l, r) => { r.scripts.push({}); });
});

// --- External Markdown sources ---------------------------------------------------------------

const DIRECT = Object.freeze({ id: 'x', name: 'X' });
const fixture = (files, categories) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fleuriste-'));
  for (const [rel, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), text);
  }
  return { dir, m: { ...readJson('manifest.json'), categories }, done: () => fs.rmSync(dir, { recursive: true, force: true }) };
};
const cat = (id, directory, blocks) => ({ id, name: id, directory, mode: 'checkbox', blocks });
const blk = (id, source, extra = {}) => ({ id, name: id, marker: null, source, ...extra });
const rejects = (files, categories, pattern) => {
  const f = fixture(files, categories);
  try { assert.throws(() => compile(f.m, f.dir), pattern); } finally { f.done(); }
};

test('manifest source resolves to the committed Markdown file byte-for-byte', () => {
  const raw = fs.readFileSync(path.join(root, 'src/loom/native-context/character-fidelity.md'), 'utf8');
  assert.equal(raw, CF);
  assert.ok(!fs.existsSync(path.join(root, 'src/loom/native-context/databank.md')));
  assert.equal(compile().loom.blocks.find(b => b.id === 'databank').content, raw);
  assert.equal(readJson('manifest.json').categories[0].blocks.find(b => b.id === 'databank').content, undefined);
});

test('multiple categories and files compile verbatim in manifest order', () => {
  const text = 'Line {{user}}  \r\n\n\n\tindented {{#if x}}y{{/if}} é \n';
  const f = fixture({ 'src/loom/zeta/b.md': text, 'src/loom/alpha/a.md': 'A', 'src/loom/alpha/c.md': 'C' }, [
    cat('catZ', 'zeta', [blk('b', 'src/loom/zeta/b.md')]),
    cat('catA', 'alpha', [blk('c', 'src/loom/alpha/c.md'), { id: 'm', name: 'M', marker: 'chat_history' }, blk('a', 'src/loom/alpha/a.md')]),
  ]);
  try {
    const { loom } = compile(f.m, f.dir);
    assert.deepEqual(loom.blocks.map(b => b.id), ['catZ', 'b', 'catA', 'c', 'm', 'a']);
    assert.deepEqual(loom.blocks.map(b => b.group), [null, 'catZ', null, 'catA', 'catA', 'catA']);
    assert.deepEqual(loom.blocks.map(b => b.content), ['', text, '', 'C', '', 'A']);
    assert.equal(JSON.stringify(compile(f.m, f.dir)), JSON.stringify(compile(f.m, f.dir)));
  } finally { f.done(); }
});

test('source validation rejects bad declarations', () => {
  const ok = { 'src/loom/a/x.md': 'x', 'src/loom/b/y.md': 'y', 'outside.md': 'o' };
  rejects(ok, [cat('c', 'a', [blk('x', 'src/loom/a/missing.md')])], /missing source/);
  rejects(ok, [cat('c', 'a', [blk('x', 'src/loom/a/')])], /\.md|missing/);
  rejects(ok, [cat('c', 'a', [blk('x', 'src/loom/a/x.txt')])], /\.md/);
  rejects(ok, [cat('c', 'a', [blk('x', 'src/loom/a/../../../outside.md')])], /inside/);
  rejects(ok, [cat('c', 'a', [blk('x', 'outside.md')])], /inside/);
  rejects(ok, [cat('c', 'a', [blk('x', path.resolve(os.tmpdir(), 'x.md'))])], /relative|inside/);
  rejects(ok, [cat('c', 'a', [blk('x', 'src\\loom\\a\\x.md')])], /relative/);
  rejects(ok, [cat('c', 'a', [blk('x', 'src/loom/b/y.md')])], /inside/);
  rejects(ok, [cat('c', 'a', [blk('x', 'src/loom/a/x.md', { content: 'x' })])], /either content or source/);
  rejects(ok, [cat('c', 'a', [{ id: 'm', name: 'M', marker: 'chat_history', source: 'src/loom/a/x.md' }])], /markers carry no/);
  rejects(ok, [cat('c', '../a', [])], /invalid directory/);
  rejects(ok, [{ id: 'c', name: 'c', mode: 'checkbox', blocks: [] }], /invalid directory/);
  rejects(ok, [cat('c', 'a', [blk('x', 'src/loom/a/x.md'), blk('x', 'src/loom/a/x.md')])], /duplicate/);
  rejects(ok, [cat('c', 'a', [blk('c', 'src/loom/a/x.md')])], /duplicate/);
  rejects(ok, [cat('c', 'a', []), cat('c', 'b', [])], /duplicate/);
});

test('artifact is equivalent to the pre-refactor inline-content compile', () => {
  const inline = readJson('manifest.json');
  const databank = inline.categories[0].blocks.find(b => b.id === 'databank');
  delete databank.source; databank.content = CF;
  const f = fixture({}, inline.categories);
  try { assert.equal(JSON.stringify(compile(f.m, f.dir)), JSON.stringify(compile())); } finally { f.done(); }
});

test('foundation validation enforces each context macro exactly once and an allowed macro set', () => {
  const bad = edit => { const c = compile(); c.loom.blocks[3].content = edit(c.loom.blocks[3].content); assert.throws(() => validateFoundation(c.loom, c.regex)); };
  bad(t => t.replace('{{persona}}', ''));
  bad(t => t + '{{scenario}}');
  bad(t => t + '{{databank}}');
  bad(t => t + '{{setvar::x::1}}');
  bad(() => '   ');
});
