# Fleuriste

A Lumiverse-native Loom preset, version 0.1.0. Two categories: **Core** (authored **Agency**, **World Simulation**, **Knowledge Boundaries** and **Character Psychology** blocks) and **Native Context** (six host-context markers and the authored **Character Fidelity** block). No other authored instructions and no regex scripts. Branch `base` holds this model-agnostic foundation; derive new presets from it (see [architecture](docs/architecture.md#reusable-foundation)).

## Layout

- `manifest.json`: identity, repository, version, cover, artifact paths, categories (each with a `directory`) with their ordered blocks, and native settings. Its order is the canonical block order.
- `src/loom/<category>/<block>.md`: authored prompt text, one file per block, referenced by a block's `source`. `src/regex/` is reserved for approved regex scripts.
- `scripts/build.mjs`: compiles the manifest and its sources into the native artifacts. `scripts/validate.mjs`: schema and freshness checks.
- `base/`: permanent, immutable research library (three original presets and the comparative study); never a build input. See [AGENTS.md](AGENTS.md).
- `assets/`: cover image. `dist/`: tracked artifacts. `tests/`: Node tests.

## Commands

`npm run build`, `npm run validate`, `npm test`. Node only, no dependencies.

## Publication

Cloning QOL selects `main` or `staging` of `cLonata/Lumiverse-Fleuriste` and downloads `dist/Fleuriste.loom.json` at the resolved commit. `dist/Fleuriste.regex.json` is an empty script list and is not synchronized. Commit source and both artifacts together; CI rebuilds and rejects stale artifacts.

Local checks do not establish live Lumiverse import or generation behavior.

Docs: [architecture](docs/architecture.md), [roadmap](docs/roadmap.md), [block map](docs/block-map.md), [agent rules](AGENTS.md).
