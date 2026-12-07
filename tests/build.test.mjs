import test from 'node:test';
import assert from 'node:assert/strict';
import { readJson, compile } from '../scripts/build.mjs';
import { validate, validateLoom } from '../scripts/validate.mjs';

const MARKERS = ['world_info_before', 'persona_description', 'char_description', 'char_personality', 'scenario', 'world_info_after', 'dialogue_examples', 'chat_history'];
const IDS = ['worldInfoBefore', 'personaDescription', 'charDescription', 'charPersonality', 'scenario', 'worldInfoAfter', 'dialogueExamples', 'chatHistory'];

test('committed artifacts are current and schema-valid', () => {
  assert.deepEqual(validate(), { blocks: 8, regex: 0 });
});

test('identity, version and branding are stable', () => {
  const { loom } = compile();
  assert.equal(loom.id, '008628cf-6289-5310-a86a-37b289991979');
  assert.equal(loom.name, 'Fleuriste');
  assert.equal(loom.presetVersion, '0.1.0');
  assert.equal(loom.coverUrl, 'https://raw.githubusercontent.com/cLonata/Lumiverse-Fleuriste/main/assets/fleuriste-cover.webp');
});

test('markers keep ids, order and context-only semantics', () => {
  const { loom, regex } = compile();
  assert.deepEqual(loom.blocks.map(b => b.id), IDS);
  assert.deepEqual(loom.blocks.map(b => b.marker), MARKERS);
  for (const b of loom.blocks) {
    assert.deepEqual([b.content, b.role, b.enabled, b.isLocked, b.position, b.depth, b.group], ['', 'system', true, true, 'pre_history', 0, null]);
  }
  assert.deepEqual(regex.scripts, []);
});

test('effective settings: sampler overrides off, no behavior strings', () => {
  const { loom } = compile();
  assert.equal(loom.samplerOverrides.enabled, false);
  assert.ok(Object.values(loom.promptBehavior).every(v => v === ''));
  assert.equal(loom.completionSettings.assistantPrefill, '');
  assert.deepEqual([loom.completionSettings.squashSystemMessages, loom.completionSettings.useSystemPrompt, loom.completionSettings.enableFunctionCalling], [true, true, true]);
  assert.deepEqual(loom.promptVariables, {});
  assert.deepEqual(loom.source, { type: 'fleuriste', slug: null, importedVersion: null, importedName: null, importedAt: 0 });
});

test('compilation is deterministic and does not mutate the manifest', () => {
  const m = readJson('manifest.json'), before = JSON.stringify(m);
  assert.equal(JSON.stringify(compile(m)), JSON.stringify(compile(m)));
  assert.equal(JSON.stringify(m), before);
});

test('schema validation rejects malformed artifacts', () => {
  const bad = fn => { const { loom } = compile(); fn(loom); assert.throws(() => validateLoom(loom)); };
  bad(l => { l.blocks[1].id = l.blocks[0].id; });
  bad(l => { l.blocks[0].group = 'missing'; });
  bad(l => { l.blocks[0].role = 'tool'; });
  bad(l => { l.schemaVersion = 2; });
});
