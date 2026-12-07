import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { root, readJson, sha } from './lib.mjs';

// Historical validators and fixtures stay frozen inside the recovery archive.
export function validateHistorical() {
  const dir = 'baselines/fresh-canvas/';
  const record = readJson(dir + 'record.json');
  const archive = fs.readFileSync(path.join(root, dir, 'worktree.json.gz'));
  assert.equal(sha(archive), record.archiveSha256);
  for (const [file, hash] of Object.entries(record.recoveryFiles)) {
    assert.equal(sha(fs.readFileSync(path.join(root, dir, file))), hash);
  }
  const files = JSON.parse(gunzipSync(archive));
  assert.deepEqual(Object.keys(files).sort(), Object.keys(record.files).sort());
  const parent = path.join(root, '.tmp');
  fs.mkdirSync(parent, { recursive:true });
  const dest = fs.mkdtempSync(path.join(parent, 'historical-'));
  try {
    for (const [file, encoded] of Object.entries(files)) {
      const target = path.resolve(dest, file);
      assert.ok(target.startsWith(dest + path.sep), 'Unsafe archive path');
      const bytes = Buffer.from(encoded, 'base64');
      assert.equal(sha(bytes), record.files[file], file);
      fs.mkdirSync(path.dirname(target), { recursive:true });
      fs.writeFileSync(target, bytes);
    }
    for (const args of [['scripts/validate.mjs', '--baseline'], ['--test', 'tests/build.test.mjs']]) {
      execFileSync(process.execPath, args, { cwd:dest, stdio:'pipe' });
    }
    return { blocks:record.prompts, regex:record.regex };
  } finally {
    assert.ok(dest.startsWith(path.join(root, '.tmp') + path.sep));
    fs.rmSync(dest, { recursive:true, force:true });
  }
}
