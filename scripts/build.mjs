import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const outputs = { loom: 'dist/Fleuriste.loom.json', regex: 'dist/Fleuriste.regex.json' };
export const readJson = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
export const serialize = value => JSON.stringify(value, null, 2) + '\n';

const REPOSITORY = 'cLonata/Lumiverse-Fleuriste';

// Context markers are host-filled insertion points: no authored text, always locked,
// system-role and placed before history. Authored blocks will add their own source files.
const markerBlock = ({ id, name, marker }) => ({
  id, name, content: '', role: 'system', enabled: true, position: 'pre_history', depth: 0,
  marker, isLocked: true, color: null, injectionTrigger: [], group: null, categoryMode: null,
});

export function compile(m = readJson('manifest.json')) {
  const loom = {
    id: m.id, name: m.name, description: m.description,
    coverUrl: `https://raw.githubusercontent.com/${REPOSITORY}/main/${m.cover}`,
    presetVersion: m.version, lumihubMeta: null, passthroughMetadata: {},
    schemaVersion: 1, createdAt: 0, updatedAt: 0,
    blocks: m.markers.map(markerBlock),
    source: { type: 'fleuriste', slug: null, importedVersion: null, importedName: null, importedAt: 0 },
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
