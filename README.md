# Fleuriste

Fleuriste is a modular prompt project at version 0.1.0. Its approved fresh canvas contains eight host-context insertion markers and no authored narrative instructions or regex scripts. Branding and cover remain preserved; new blocks require individual discussion and approval.

## Source layout

- manifest.json: metadata, explicit marker order, settings and export paths.
- src/loom/context/: empty structural sources for host-context insertion.
- assets/: unchanged cover asset.
- base/: untouched upstream references, never build inputs.
- scripts/ and tests/: dependency-free Node.js build, validation and regression infrastructure.
- baselines/fresh-canvas/: exact pre-initialization working tree, index, patches, history bundle and hashes.
- dist/: generated Loom and Regex exports tracked alongside source; other generated files are ignored.

## Commands and imports

Use Node.js with ES modules and its built-in test runner. No dependencies are required. Run `npm run build`, `npm run validate` and `npm test`. Use npm.cmd in PowerShell if execution policy blocks npm.ps1.

`npm run validate -- --baseline` validates the current canvas and reconstructs the historical working tree under repository-local .tmp/ to run its original validator and five tests. The four current tests also include historical validation. Existing fixtures are unchanged. See [recovery instructions](baselines/fresh-canvas/README.md).

`npm run extract` remains a read-only upstream audit. Removed upstream IDs are historical candidates, not missing features or approval to restore them. --force remains unsupported.

Build produces dist/Fleuriste.loom.json for Loom Builder and dist/Fleuriste.regex.json for Regex Scripts. The regex export contains an empty list; no regex installation is needed for this canvas. Local compilation/schema checks do not establish live import or generation compatibility. Marker-only imports, context insertion and empty-setting fallback remain unverified in Lumiverse.

## Branch artifact publication

Clonata QOL selects the main or staging channel in cLonata/Lumiverse-Fleuriste, resolves that branch to a commit, and downloads dist/Fleuriste.loom.json at that commit.

Edit source, run the build, run validation and tests, commit source and both generated JSON artifacts together, then push the selected branch. CI repeats these checks and rejects missing or stale tracked artifacts. Publication is the branch push.

## Documentation

- [Architecture](docs/architecture.md): approved decisions, admission principles and compatibility limits.
- [Roadmap](docs/roadmap.md): completed M-00 and FC-00; unapproved future work.
- [Block map](docs/block-map.md): current marker inventory.
- [Initialization record](docs/fresh-canvas-initialization.md): baseline, changes and verification.
- [Research reference](docs/research/comparative-rp-preset-architecture.md): unchanged evidence; search relevant sections only.
- [Agent instructions](AGENTS.md): workflow and targeted reading.
