import fs from 'node:fs';
import path from 'node:path';
import { root, readJson, sha, sourceCategories } from './lib.mjs';

// Upstream reconciliation is an audit. The manifest owns paths, names, and order;
// extraction must never classify prompts by keywords or replace modular edits.
const manifest = readJson('manifest.json');
const upstream = readJson(manifest.upstream.file);
const known = new Map(manifest.blocks.map(block => [block.id, block]));
const categories = sourceCategories(manifest);
for (const block of manifest.blocks) {
  const category = categories.get(block.id);
  if (block.sourceCategory !== category || !block.file.startsWith(`src/loom/${category}/`)) {
    throw new Error(`Invalid explicit source category for ${block.id}: ${block.file}`);
  }
}
const seen = new Set();
const changed = [];
const added = [];
for (const prompt of upstream.prompts) {
  if (!prompt.identifier || seen.has(prompt.identifier)) throw new Error(`Duplicate or missing upstream prompt identifier: ${prompt.identifier}`);
  seen.add(prompt.identifier);
  const block = known.get(prompt.identifier);
  if (!block) {
    added.push(`${prompt.identifier} (historical upstream only; individual admission approval required)`);
    continue;
  }
  const current = fs.readFileSync(path.join(root, block.file));
  if (sha(current) !== sha(Buffer.from(prompt.content, 'utf8'))) changed.push(`${prompt.identifier} (${block.file})`);
}
const removed = manifest.blocks.filter(block => !seen.has(block.id)).map(block => block.id);
console.log(`Audited ${upstream.prompts.length} upstream prompts against ${manifest.blocks.length} manifest blocks.`);
for (const [label, ids] of [['Changed content', changed], ['New upstream IDs', added], ['Missing upstream IDs', removed]]) {
  console.log(`${label}: ${ids.length}`);
  for (const id of ids) console.log(`  ${id}`);
}
if (process.argv.includes('--force')) throw new Error('--force is no longer supported. Reconcile upstream changes in manifest.json and the mapped source files.');
