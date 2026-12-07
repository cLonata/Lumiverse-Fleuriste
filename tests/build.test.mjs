import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { root, readJson, readText } from '../scripts/lib.mjs';
import { compile } from '../scripts/build.mjs';
import { validate } from '../scripts/validate.mjs';
import { validateHistorical } from '../scripts/validate-historical.mjs';

test('fresh canvas validates and historical implementation remains recoverable', () => {
  assert.deepEqual(validate(), { blocks:8, regex:0, active:100001 });
  assert.deepEqual(validateHistorical(), { blocks:142, regex:47 });
});

test('compiler preserves identity, context insertion and empty regex export', () => {
  const m = readJson('manifest.json');
  const { loom, regex } = compile(m);
  assert.equal(loom.name, 'Fleuriste');
  assert.equal(loom.presetVersion, '0.1.0');
  assert.equal(loom.coverUrl, m.coverUrl);
  assert.deepEqual(loom.blocks.map(b => b.marker), ['world_info_before','persona_description','char_description','char_personality','scenario','world_info_after','dialogue_examples','chat_history']);
  assert.ok(loom.blocks.every(b => b.enabled && b.isLocked && b.content === '' && b.group === null));
  assert.deepEqual(regex.scripts, []);
  assert.deepEqual(compile(m), compile(m));
});

test('invalid references and duplicate order entries are rejected', () => {
  for (const id of ['missing', 'worldInfoBefore']) {
    const m = readJson('manifest.json');
    m.promptOrders.find(o => o.characterId === m.activeCharacterId).entries.push({ id, enabled:true });
    assert.throws(() => compile(m), /Invalid ordered block/);
  }
});

test('compiler isolates source edits and fresh-canvas validation rejects instructions', () => {
  const m = readJson('manifest.json');
  const first = compile(m);
  const entry = m.blocks.find(b => b.id === first.loom.blocks[0].id);
  const file = path.join(root, entry.file);
  const original = readText(entry.file);
  try {
    fs.writeFileSync(file, 'FLEURISTE_TEST_EDIT');
    const edited = compile(m);
    assert.equal(edited.loom.blocks[0].content, 'FLEURISTE_TEST_EDIT');
    assert.deepEqual(edited.loom.blocks.slice(1), first.loom.blocks.slice(1));
    assert.deepEqual(edited.regex, first.regex);
    assert.throws(() => validate(), /must not contain authored instructions/);
  } finally {
    fs.writeFileSync(file, original);
  }
});
