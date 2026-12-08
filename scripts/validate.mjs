import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { root, outputs, readJson, serialize, compile } from './build.mjs';

const ROLES = ['system', 'user', 'assistant', 'user_append', 'assistant_append'];
const POSITIONS = ['pre_history', 'post_history', 'in_history'];
const BLOCK_KEYS = ['id', 'name', 'content', 'role', 'enabled', 'position', 'depth', 'marker', 'isLocked', 'color', 'injectionTrigger', 'group', 'categoryMode'];

/** Checks a compiled Loom artifact against the native schema-v1 shape. */
export function validateLoom(loom) {
  assert.equal(loom.schemaVersion, 1);
  assert.equal(typeof loom.id, 'string');
  assert.match(loom.id, /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  assert.deepEqual(loom.source, { type: loom.source.type, slug: null, importedVersion: null, importedName: null, importedAt: 0 });
  assert.ok(typeof loom.source.type === 'string' && loom.source.type);
  assert.ok(loom.lumihubMeta === null && loom.lastProfileKey === null);
  assert.ok(Array.isArray(loom.blocks) && loom.blocks.length > 0);
  const ids = new Set(), categories = new Set(loom.blocks.filter(b => b.marker === 'category').map(b => b.id));
  for (const b of loom.blocks) {
    assert.deepEqual(Object.keys(b), BLOCK_KEYS, `block fields: ${b.id}`);
    assert.ok(b.id && !ids.has(b.id), `duplicate block id: ${b.id}`);
    ids.add(b.id);
    assert.ok(ROLES.includes(b.role) && POSITIONS.includes(b.position));
    assert.ok(Number.isFinite(b.depth) && b.depth >= 0);
    assert.ok(b.group === null || categories.has(b.group));
    assert.ok(Array.isArray(b.injectionTrigger));
  }
  assert.equal(typeof loom.samplerOverrides.enabled, 'boolean');
  for (const key of ['customBody', 'promptBehavior', 'completionSettings', 'advancedSettings']) assert.ok(loom[key]);
}

// The approved reusable foundation, stated independently of the manifest so drift is caught.
export const FOUNDATION = [
  ['characterSystemPrompt', 'Character System Prompt', 'system_prompt'],
  ['worldInfoBefore', 'World Info Before', 'world_info_before'],
  ['databank', 'Character Fidelity', null],
  ['worldInfoAfter', 'World Info After', 'world_info_after'],
  ['dialogueExamples', 'Dialogue Examples', 'dialogue_examples'],
  ['chatHistory', 'Chat History', 'chat_history'],
  ['postHistoryInstructions', 'Post-History Instructions', 'post_history_instructions'],
];
// The four native context injectors that must each appear exactly once in the authored block,
// and the only macros that block may use. Anything else (for example {{databank}}, memory or
// variable macros) would change retrieval or add state and needs its own approval.
export const CONTEXT_MACROS = ['persona', 'description', 'personality', 'scenario'];
export const ALLOWED_MACROS = [...CONTEXT_MACROS, 'user', 'char', 'trim'];
export const macrosOf = text => [...text.matchAll(/\{\{\s*([A-Za-z_]\w*)[^}]*\}\}/g)].map(m => m[1]);

/** Checks the Native Context architecture: one category, six empty markers, one authored context block. */
export function validateFoundation(loom, regex) {
  const { blocks } = loom;
  assert.equal(blocks.length, 8, 'exactly eight blocks');
  const [category, ...members] = blocks;
  assert.deepEqual([category.id, category.name, category.marker, category.categoryMode, category.group, category.content, category.enabled, category.isLocked],
    ['nativeContext', 'Native Context', 'category', 'checkbox', null, '', true, false]);
  assert.equal(blocks.filter(b => b.marker === 'category').length, 1, 'exactly one category');
  assert.deepEqual(members.map(b => [b.id, b.name, b.marker]), FOUNDATION, 'block order, names and markers');
  assert.ok(members.every(b => b.group === category.id && b.categoryMode === null), 'category membership');
  assert.equal(members.filter(b => b.marker).length, 6, 'exactly six structural markers');
  for (const b of members) {
    assert.equal(b.enabled, true, `${b.id} enabled`);
    assert.equal(b.role, 'system', `${b.id} role`);
    assert.equal(b.depth, 0);
    assert.deepEqual(b.injectionTrigger, []);
    if (b.marker) {
      assert.equal(b.content, '', `${b.id} marker content`);
      assert.equal(b.isLocked, true, `${b.id} locked`);
      assert.equal(b.position, b.marker === 'post_history_instructions' ? 'post_history' : 'pre_history', `${b.id} position`);
    } else {
      assert.ok(b.content.trim(), 'authored block has content');
      const used = macrosOf(b.content);
      for (const name of CONTEXT_MACROS) assert.equal(used.filter(x => x === name).length, 1, 'context macro exactly once: ' + name);
      assert.deepEqual(used.filter(x => !ALLOWED_MACROS.includes(x)), [], 'only allowed macros');
      assert.equal(b.isLocked, false);
      assert.equal(b.position, 'pre_history');
    }
  }
  assert.ok(blocks.every(b => !('variables' in b) && !('placementBinding' in b)), 'no block variables');
  assert.deepEqual(regex.scripts, [], 'zero regex scripts');
  assert.deepEqual(loom.promptVariables, {});
  assert.equal(loom.samplerOverrides.enabled, false, 'sampler overrides disabled');
  assert.deepEqual(loom.customBody, { enabled: false, rawJson: '{}' });
  assert.ok(Object.values(loom.promptBehavior).every(v => v === ''), 'no behavior strings');
  assert.ok(loom.completionSettings.assistantPrefill === '' && loom.completionSettings.reasoningPrefill === '' && loom.completionSettings.assistantImpersonation === '');
}

export function validate() {
  const m = readJson('manifest.json');
  assert.equal(readJson('package.json').version, m.version, 'package/manifest version mismatch');
  assert.match(m.cover, /^assets\/[A-Za-z0-9._-]+\.webp$/);
  assert.ok(fs.statSync(path.join(root, m.cover)).isFile());
  const { loom, regex } = compile(m);
  validateLoom(loom);
  validateFoundation(loom, regex);
  assert.equal(regex.type, 'lumiverse_regex_scripts');
  assert.equal(regex.version, 1);
  for (const [key, value] of [['loom', loom], ['regex', regex]]) {
    assert.equal(fs.readFileSync(path.join(root, outputs[key]), 'utf8'), serialize(value), `${outputs[key]} is stale; run npm run build`);
  }
  assert.deepEqual(fs.readdirSync(path.join(root, 'dist')).sort(), Object.values(outputs).map(f => path.basename(f)).sort());
  return { blocks: loom.blocks.length, regex: regex.scripts.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = validate();
  console.log(`Validated ${r.blocks} blocks and ${r.regex} regex scripts`);
}
