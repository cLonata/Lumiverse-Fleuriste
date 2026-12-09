import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { root, readJson, compile } from '../scripts/build.mjs';
import { validate, validateLoom, validateFoundation, CONTEXT_MACROS, macrosOf } from '../scripts/validate.mjs';

const CF = fs.readFileSync(path.join(root, 'src/loom/native-context/character-fidelity.md'), 'utf8');
const AGENCY = fs.readFileSync(path.join(root, 'src/loom/core/agency.md'), 'utf8');
const WORLD = fs.readFileSync(path.join(root, 'src/loom/core/world-simulation.md'), 'utf8');
const KNOWLEDGE = fs.readFileSync(path.join(root, 'src/loom/core/knowledge-boundaries.md'), 'utf8');
const PSYCHOLOGY = fs.readFileSync(path.join(root, 'src/loom/core/character-psychology.md'), 'utf8');
const IDS = ['core', 'agency', 'worldSimulation', 'knowledgeBoundaries', 'characterPsychology', 'nativeContext', 'characterSystemPrompt', 'worldInfoBefore', 'databank', 'worldInfoAfter', 'dialogueExamples', 'chatHistory', 'postHistoryInstructions'];
const MARKERS = ['category', null, null, null, null, 'category', 'system_prompt', 'world_info_before', null, 'world_info_after', 'dialogue_examples', 'chat_history', 'post_history_instructions'];

test('committed artifacts are current and schema-valid', () => {
  assert.deepEqual(validate(), { blocks: 13, regex: 0 });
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
  const core = loom.blocks[0], i = loom.blocks.findIndex(b => b.id === 'nativeContext'), category = loom.blocks[i], members = loom.blocks.slice(i + 1);
  assert.deepEqual([core.name, core.marker, core.categoryMode, core.content, core.group, core.enabled, core.isLocked], ['Core', 'category', 'checkbox', '', null, true, false]);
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

test('Core: Agency, World Simulation, Knowledge Boundaries then Character Psychology are authored, unmarked, enabled system blocks in pre-history, verbatim from their files', () => {
  const { loom } = compile();
  for (const [id, name, text] of [['agency', 'Agency', AGENCY], ['worldSimulation', 'World Simulation', WORLD], ['knowledgeBoundaries', 'Knowledge Boundaries', KNOWLEDGE], ['characterPsychology', 'Character Psychology', PSYCHOLOGY]]) {
    const a = loom.blocks.find(b => b.id === id);
    assert.deepEqual([a.name, a.marker, a.group, a.role, a.position, a.depth, a.enabled, a.isLocked, a.content], [name, null, 'core', 'system', 'pre_history', 0, true, false, text]);
  }
  assert.deepEqual(loom.blocks.slice(0, 5).map(b => b.id), ['core', 'agency', 'worldSimulation', 'knowledgeBoundaries', 'characterPsychology']);
  assert.deepEqual([...new Set(macrosOf(AGENCY))].sort(), ['trim', 'user']);
  assert.deepEqual([...new Set(macrosOf(WORLD))].sort(), ['trim', 'user']);
  assert.deepEqual(macrosOf(KNOWLEDGE), ['trim']);
  assert.deepEqual(macrosOf(PSYCHOLOGY), ['trim']);
  for (const t of [AGENCY, WORLD, KNOWLEDGE, PSYCHOLOGY]) assert.equal(macrosOf(t).filter(x => x === 'trim').length, 1);
  assert.deepEqual(readJson('manifest.json').categories.map(c => c.id), ['core', 'nativeContext']);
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

test('only the Core blocks and Character Fidelity carry authored text; no variables or adaptive logic', () => {
  const { loom } = compile();
  assert.deepEqual(loom.blocks.filter(b => b.content !== '').map(b => b.id), ['agency', 'worldSimulation', 'knowledgeBoundaries', 'characterPsychology', 'databank']);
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
  const at = (l, id) => l.blocks.findIndex(b => b.id === id);
  bad(l => { const a = at(l, 'characterSystemPrompt'), b = at(l, 'worldInfoBefore'); [l.blocks[a], l.blocks[b]] = [l.blocks[b], l.blocks[a]]; });
  bad(l => { l.blocks[at(l, 'characterSystemPrompt')].content = 'text'; });
  bad(l => { l.blocks[at(l, 'characterSystemPrompt')].isLocked = false; });
  bad(l => { l.blocks[at(l, 'worldInfoBefore')].enabled = false; });
  bad(l => { l.blocks[at(l, 'postHistoryInstructions')].position = 'pre_history'; });
  bad(l => { l.blocks[at(l, 'nativeContext')].categoryMode = 'radio'; });
  bad(l => { l.blocks[at(l, 'nativeContext')].name = 'Context'; });
  bad(l => { l.blocks.splice(at(l, 'nativeContext'), 1); });
  bad(l => { l.blocks.unshift(l.blocks.splice(1, 1)[0]); });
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
  assert.equal(readJson('manifest.json').categories.find(c => c.id === 'nativeContext').blocks.find(b => b.id === 'databank').content, undefined);
});

test('multiple categories and files compile verbatim in manifest order', () => {
  const text = 'Line {{user}}  \n\n\n\tindented {{#if x}}y{{/if}} é \n';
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
  rejects({ ...ok, 'src/loom/a/crlf.md': 'a\r\nb\r\n' }, [cat('c', 'a', [blk('x', 'src/loom/a/crlf.md')])], /CR/);
  rejects({ ...ok, 'src/loom/a/cr.md': 'a\rb' }, [cat('c', 'a', [blk('x', 'src/loom/a/cr.md')])], /CR/);
  rejects({ ...ok, 'src/loom/a/mixed.md': 'a\nb\r\nc' }, [cat('c', 'a', [blk('x', 'src/loom/a/mixed.md')])], /CR/);
  rejects(ok, [cat('c', 'a', [blk('x', 'src/loom/a/x.md', { content: 'x' })])], /either content or source/);
  rejects(ok, [cat('c', 'a', [{ id: 'm', name: 'M', marker: 'chat_history', source: 'src/loom/a/x.md' }])], /markers carry no/);
  rejects(ok, [cat('c', '../a', [])], /invalid directory/);
  rejects(ok, [{ id: 'c', name: 'c', mode: 'checkbox', blocks: [] }], /invalid directory/);
  rejects(ok, [cat('c', 'a', [blk('x', 'src/loom/a/x.md'), blk('x', 'src/loom/a/x.md')])], /duplicate/);
  rejects(ok, [cat('c', 'a', [blk('c', 'src/loom/a/x.md')])], /duplicate/);
  rejects(ok, [cat('c', 'a', []), cat('c', 'b', [])], /duplicate/);
});

test('inline content compiles identically to an external source', () => {
  const inline = readJson('manifest.json');
  for (const b of inline.categories.flatMap(c => c.blocks).filter(x => x.source)) {
    b.content = fs.readFileSync(path.join(root, b.source), 'utf8'); delete b.source;
  }
  const f = fixture({}, inline.categories);
  try { assert.equal(JSON.stringify(compile(f.m, f.dir)), JSON.stringify(compile())); } finally { f.done(); }
});

test('foundation validation enforces each context macro exactly once and an allowed macro set', () => {
  const bad = edit => { const c = compile(); const cf = c.loom.blocks.find(b => b.id === 'databank'); cf.content = edit(cf.content); assert.throws(() => validateFoundation(c.loom, c.regex)); };
  bad(t => t.replace('{{persona}}', ''));
  bad(t => t + '{{scenario}}');
  bad(t => t + '{{databank}}');
  bad(t => t + '{{setvar::x::1}}');
  bad(() => '   ');
});

test('additional authored blocks are accepted but cannot weaken native context safeguards', () => {
  const ok = fn => { const c = compile(); fn(c.loom); validateFoundation(c.loom, c.regex); };
  const bad = fn => { const c = compile(); fn(c.loom); assert.throws(() => validateFoundation(c.loom, c.regex)); };
  const extra = (loom, over = {}) => loom.blocks.splice(2, 0, { ...loom.blocks[1], id: 'extra', name: 'Extra', content: 'Text {{user}}{{trim}}', ...over });
  ok(l => extra(l));
  ok(l => extra(l, { enabled: false, role: 'user', position: 'post_history' }));
  bad(l => extra(l, { content: 'Text {{persona}}' }));
  bad(l => extra(l, { content: 'Text {{scenario}}' }));
  bad(l => extra(l, { content: 'Text {{databank}}' }));
  bad(l => extra(l, { content: 'Text {{getvar::x}}' }));
  bad(l => extra(l, { content: '' }));
  bad(l => extra(l, { marker: 'chat_history', content: '' }));
  bad(l => extra(l, { group: 'nativeContext' }));
  bad(l => { l.blocks[1].content += '{{description}}'; });
  bad(l => { l.blocks[2].content += '{{persona}}'; });
  bad(l => { l.blocks[3].content += '{{scenario}}'; });
  bad(l => { l.blocks[1].marker = 'scenario'; l.blocks[1].content = ''; });
  bad(l => { l.blocks[0].name = 'Native Context'; });
});

test('LF-only convention: committed prompt sources have no CR and Git enforces LF for them', () => {
  const dir = path.join(root, 'src/loom');
  const files = fs.readdirSync(dir, { recursive: true }).filter(f => f.endsWith('.md'));
  assert.ok(files.includes(path.join('core', 'agency.md')) && files.includes(path.join('native-context', 'character-fidelity.md')));
  for (const f of files) assert.ok(!fs.readFileSync(path.join(dir, f), 'utf8').includes('\r'), f);
  const rules = fs.readFileSync(path.join(root, '.gitattributes'), 'utf8').split(/\r?\n/).map(l => l.trim());
  assert.ok(rules.includes('src/loom/**/*.md text eol=lf'));
  assert.ok(rules.includes('base/** -text'));
});
