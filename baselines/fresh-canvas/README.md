# Pre-initialization recovery baseline

Captured before source removal on 2026-12-06, at commit 07f995ef64a3cab5253f1affc08f3b465c8f9b35, version 0.1.0: 142 prompt definitions and 47 regex scripts.

- worktree.json.gz: gzip-compressed JSON mapping repository-relative paths to base64 file bytes; includes tracked, untracked and generated dist files present before initialization. This is the exact working tree, including prior user edits and M-00 documentation.
- record.json: original per-file SHA-256 hashes, archive hash, recovery artifact hashes, versions and commit.
- history.bundle: complete Git history and original refs, verified with git bundle verify; no commits or refs were created by initialization.
- index: original Git index, preserving staged source moves.
- staged.patch / unstaged.patch: binary Git patches for inspection/recovery.
- status.txt: status at capture, including recovery files being created. Those baseline entries are not preexisting user work.

## Verify

From the repository root, run `npm run validate -- --baseline`. The historical validator checks all archive bytes and recovery artifacts, materializes files into a unique repository-local .tmp/ directory, and runs the original baseline validation and five tests unchanged. The temporary copy is then removed. It never restores over active files or modifies the index. Historical fixtures are unchanged in both the archive and current tests/fixtures/.

## Recover without overwriting current work

Keep this entire directory. Create a separate recovery checkout inside this repository (for example .tmp/recovered/) from history.bundle, then overlay every file decoded from worktree.json.gz. Use node:zlib gunzipSync, JSON.parse and Buffer.from(value, 'base64'); validate every path stays under that recovery directory and verify each byte hash against record.json. The working-tree archive, rather than HEAD alone, restores prior uncommitted work and untracked documentation.

The cloned HEAD includes files removed by the preexisting staged renames. In the isolated recovery checkout, remove tracked paths absent from record.json before overlaying archived paths; do not apply that removal to the active repository. To reproduce the exact staging split, copy the saved index to that checkout's Git index after overlaying. The bundle contains its referenced staged rename objects. Do not apply patches again after restoring both exact file bytes and index.

The archive and history bundle are deliberate recovery artifacts outside active src/. Do not expand legacy prompt bodies into the active source tree or update this baseline to accommodate later changes. Author/source metadata, prior documentation and original settings remain recoverable here and in untouched base/ references.
