import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { root, readJson, readText, sha, orderedEntries, toRegex, mappedSettings } from './lib.mjs';
import { compile } from './build.mjs';
import { validateHistorical } from './validate-historical.mjs';

export function validate({ baseline = false } = {}) {
  const m = readJson('manifest.json');
  assert.equal(m.name, 'Fleuriste');
  assert.equal(typeof m.description, 'string');
  assert.ok(m.description.length > 0);
  assert.equal(typeof m.coverAsset, 'string');
  assert.match(m.coverAsset, /^assets\/[A-Za-z0-9._-]+\.webp$/);
  assert.ok(fs.statSync(path.join(root, m.coverAsset)).isFile());
  const coverUrl = new URL(m.coverUrl);
  assert.equal(coverUrl.protocol, 'https:');
  assert.equal(coverUrl.href, `https://raw.githubusercontent.com/cLonata/Lumiverse-Fleuriste/main/${m.coverAsset}`);
  assert.equal(m.activeCharacterId, 100001);
  assert.equal(new Set(m.blocks.map(x => x.id)).size, m.blocks.length);
  assert.equal(new Set(m.regex.map(x => x.id)).size, m.regex.length);
  assert.equal(new Set(m.blocks.map(x => x.file)).size, m.blocks.length);
  const expected = new Map([
    ['worldInfoBefore', 'world_info_before'], ['personaDescription', 'persona_description'],
    ['charDescription', 'char_description'], ['charPersonality', 'char_personality'],
    ['scenario', 'scenario'], ['worldInfoAfter', 'world_info_after'],
    ['dialogueExamples', 'dialogue_examples'], ['chatHistory', 'chat_history'],
  ]);
  assert.deepEqual(new Set(m.blocks.map(b => b.id)), new Set(expected.keys()));
  assert.deepEqual(m.regex, [], 'Fresh canvas has no regex scripts');
  for (const block of m.blocks) {
    assert.equal(block.loomMarker, expected.get(block.id));
    assert.equal(block.sourceCategory, 'context');
    assert.match(block.file, /^src\/loom\/context\/[a-z-]+\.txt$/);
    assert.equal(readText(block.file), '', 'Context markers must not contain authored instructions');
    assert.equal(block.enabled, true);
  }
  for (const order of m.promptOrders) {
    assert.deepEqual(order.entries, [...expected.keys()].map(id => ({ id, enabled:true })));
  }
  const record = readJson('baselines/fresh-canvas/record.json');
  assert.equal(m.version, record.version);
  assert.equal(readJson('package.json').version, record.packageVersion);
  for (const file of Object.keys(record.files).filter(f => f.startsWith('base/') || f.startsWith('assets/') || f === 'docs/research/comparative-rp-preset-architecture.md')) {
    assert.equal(sha(fs.readFileSync(path.join(root, file))), record.files[file], file + ' changed');
  }
  assert.equal(sha(fs.readFileSync(path.join(root, m.upstream.file))), m.upstream.sha256);
  assert.deepEqual(m.compatibility.unsupportedSettings, Object.fromEntries(Object.entries(m.settings).filter(([k]) => !mappedSettings.has(k))));
  for (const key of ['impersonation_prompt','new_chat_prompt','new_group_chat_prompt','new_example_chat_prompt','continue_nudge_prompt','group_nudge_prompt','scenario_format','personality_format','wi_format','continue_postfix','empty_send_nudge_prompt','send_if_empty','assistant_prefill','assistant_impersonation']) {
    assert.equal(m.settings[key], '', 'Instruction-bearing setting: ' + key);
  }
  if (baseline) validateHistorical();
  const { loom, regex } = compile(m);
  assert.equal(loom.schemaVersion, 1);
  assert.equal(loom.samplerOverrides.enabled, false, 'Generation settings come from the host/model configuration');
  for (const block of loom.blocks) {
    assert.equal(block.isLocked, true);
    assert.equal(block.group, null);
    assert.equal(block.position, 'pre_history');
  }
  assert.deepEqual(loom.promptVariables, {});
  assert.deepEqual(loom.modelProfiles, {});
  for (const value of Object.values(loom.promptBehavior)) assert.equal(value, '');
  assert.equal(loom.description, m.description);
  assert.equal(loom.coverUrl, m.coverUrl);
  assert.equal(typeof loom.id, 'string');
  assert.equal(loom.blocks.length, m.blocks.length);
  assert.equal(new Set(loom.blocks.map(x => x.id)).size, loom.blocks.length);
  const ordered = orderedEntries(m);
  assert.deepEqual(loom.blocks.map(x => x.id), ordered.map(x => x.entry.id));
  for (const [i,b] of loom.blocks.entries()) {
    const { entry, enabled } = ordered[i];
    assert.equal(b.content, readText(entry.file));
    assert.equal(b.enabled, enabled);
    assert.equal(b.role, entry.role || 'system');
    assert.deepEqual(b.injectionTrigger, entry.injectionTrigger);
    assert.equal(b.position, entry.injectionPosition === 1 ? 'in_history' : 'pre_history');
    assert.equal(b.depth, entry.injectionPosition === 1 ? entry.injectionDepth : 0);
    assert.equal(b.marker, entry.loomMarker);
    assert.ok(b.marker === null || typeof b.marker === 'string');
    assert.ok(b.group === null || loom.blocks.some(x => x.id === b.group && x.marker === 'category'));
  }
  for (const key of ['samplerOverrides','promptBehavior','completionSettings','advancedSettings','source']) assert.ok(loom[key]);
  assert.equal(regex.type, 'lumiverse_regex_scripts');
  assert.equal(regex.version, 1);
  assert.equal(regex.scripts.length, m.regex.length);
  assert.equal(new Set(regex.scripts.map(x => x.script_id)).size, regex.scripts.length);
  for (const [i,s] of regex.scripts.entries()) {
    assert.deepEqual(s, toRegex(m.regex[i], readJson(m.regex[i].file), i));
    assert.ok(Array.isArray(s.placement) && Array.isArray(s.target));
  }
  for (const [key,obj] of [['loom',loom],['regex',regex]]) {
    assert.deepEqual(readJson(m.output[key]), obj, `${key} output is stale; run npm run build`);
  }
  assert.deepEqual(fs.readdirSync(path.join(root,'dist')).filter(x => x.endsWith('.json')).sort(), Object.values(m.output).map(x => path.basename(x)).sort());
  return { blocks:m.blocks.length, regex:m.regex.length, active:m.activeCharacterId };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = validate({ baseline:process.argv.includes('--baseline') });
  console.log(`Validated ${result.blocks} blocks and ${result.regex} regex scripts; prompt_order ${result.active}`);
}
