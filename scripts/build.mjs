import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const readJson = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
export const serialize = value => JSON.stringify(value, null, 2) + '\n';
export const outputs = readJson('manifest.json').artifacts;

// Native structural markers: host-filled insertion points with no authored text. Lumiverse
// creates them locked, system-role and pre-history (post-history instructions: post-history).
const STRUCTURAL = new Set(['chat_history', 'world_info_before', 'world_info_after', 'char_description',
  'char_personality', 'persona_description', 'scenario', 'dialogue_examples', 'system_prompt',
  'post_history_instructions']);

const nativeBlock = ({ id, name, content = '', marker = null, group = null, categoryMode = null }) => ({
  id, name, content, role: 'system', enabled: true,
  position: marker === 'post_history_instructions' ? 'post_history' : 'pre_history', depth: 0,
  marker, isLocked: STRUCTURAL.has(marker), color: null, injectionTrigger: [], group, categoryMode,
});

// A category is an empty native `category` marker whose `directory` is a folder under
// src/loom/. Its members follow it in prompt order and reference it through `group`. A member
// is either a native marker (no authored content) or a regular block whose `source` is a
// Markdown file in that folder; the file is read verbatim as UTF-8, never parsed, trimmed or normalized.
// CR characters are rejected (LF-only convention) instead of being silently converted.
const SOURCE_ROOT = 'src/loom';

function readSource(rootDir, directory, b) {
  const where = `block ${b.id}`;
  const base = path.resolve(rootDir, SOURCE_ROOT, directory);
  const file = path.resolve(rootDir, typeof b.source === 'string' ? b.source : '');
  assert.ok(typeof b.source === 'string' && b.source.endsWith('.md') && !b.source.includes('\\') && !path.isAbsolute(b.source), `${where}: source must be a relative .md path`);
  assert.ok(file.startsWith(base + path.sep), `${where}: source must be inside ${SOURCE_ROOT}/${directory}/`);
  assert.ok(fs.existsSync(file) && fs.statSync(file).isFile(), `${where}: missing source file ${b.source}`);
  const text = fs.readFileSync(file, 'utf8');
  assert.ok(!text.includes(String.fromCharCode(13)), `${where}: ${b.source} contains CR; prompt sources must use LF line endings`);
  return text;
}

function flatten(categories, rootDir) {
  const ids = new Set();
  const claim = id => { assert.ok(typeof id === 'string' && id && !ids.has(id), `duplicate or invalid id: ${id}`); ids.add(id); };
  return categories.flatMap(c => {
    claim(c.id);
    assert.ok(typeof c.directory === 'string' && /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(c.directory), `category ${c.id}: invalid directory`);
    return [
      nativeBlock({ id: c.id, name: c.name, marker: 'category', categoryMode: c.mode }),
      ...c.blocks.map(b => {
        claim(b.id);
        const hasSource = b.source !== undefined, hasContent = b.content !== undefined;
        assert.ok(!(hasSource && hasContent), `block ${b.id}: declare either content or source, not both`);
        assert.ok(!(b.marker && (hasSource || hasContent)), `block ${b.id}: native markers carry no authored content`);
        const content = hasSource ? readSource(rootDir, c.directory, b) : b.content;
        return nativeBlock({ id: b.id, name: b.name, marker: b.marker ?? null, content, group: c.id });
      }),
    ];
  });
}

export function compile(m = readJson('manifest.json'), rootDir = root) {
  const loom = {
    id: m.id, name: m.name, description: m.description,
    coverUrl: `https://raw.githubusercontent.com/${m.repository}/main/${m.cover}`,
    presetVersion: m.version, lumihubMeta: null, passthroughMetadata: {},
    schemaVersion: 1, createdAt: 0, updatedAt: 0,
    blocks: flatten(m.categories, rootDir),
    source: { type: m.sourceType, slug: null, importedVersion: null, importedName: null, importedAt: 0 },
    isDefault: false,
    samplerOverrides: m.samplerOverrides,
    customBody: { enabled: false, rawJson: '{}' },
    promptBehavior: { continueNudge: '', emptySendNudge: '', impersonationPrompt: '', groupNudge: '',
      newChatPrompt: '', newGroupChatPrompt: '', sendIfEmpty: '' },
    completionSettings: { assistantPrefill: '', reasoningPrefill: '', assistantImpersonation: '',
      continuePrefill: false, continuePostfix: '', namesBehavior: 0, squashSystemMessages: false,
      useSystemPrompt: false, enableWebSearch: false, sendInlineMedia: false,
      enableFunctionCalling: false, includeUsage: false, ...m.completionSettings },
    advancedSettings: { seed: -1, customStopStrings: [], collapseMessages: false, trimIncompleteWords: false },
    modelProfiles: {}, lastProfileKey: null, promptVariables: {},
  };
  const regex = { version: 1, type: 'lumiverse_regex_scripts', scripts: [], exported_at: 0 };
  return { loom, regex };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { loom, regex } = compile();
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, outputs.loom), serialize(loom));
  fs.writeFileSync(path.join(root, outputs.regex), serialize(regex));
  console.log(`Built ${loom.blocks.length} Loom blocks and ${regex.scripts.length} regex scripts`);
}
