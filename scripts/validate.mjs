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
  assert.deepEqual(loom.source, { type: 'fleuriste', slug: null, importedVersion: null, importedName: null, importedAt: 0 });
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

export function validate() {
  const m = readJson('manifest.json');
  assert.equal(readJson('package.json').version, m.version, 'package/manifest version mismatch');
  assert.match(m.cover, /^assets\/[A-Za-z0-9._-]+\.webp$/);
  assert.ok(fs.statSync(path.join(root, m.cover)).isFile());
  const { loom, regex } = compile(m);
  validateLoom(loom);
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
