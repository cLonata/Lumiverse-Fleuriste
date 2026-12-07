# Fleuriste

A Lumiverse-native Loom preset, version 0.1.0. It is a context-only canvas: eight host-context markers, no authored instructions and no regex scripts.

## Layout

- `manifest.json`: identity, version, cover, ordered markers and native settings. The marker order is the canonical block order.
- `scripts/build.mjs`: compiles the manifest into the native artifacts. `scripts/validate.mjs`: schema and freshness checks.
- `base/`: permanent, immutable research library (three original presets and the comparative study); never a build input. See [AGENTS.md](AGENTS.md).
- `assets/`: cover image. `dist/`: tracked artifacts. `tests/`: Node tests.

## Commands

`npm run build`, `npm run validate`, `npm test`. Node only, no dependencies.

## Publication

Cloning QOL selects `main` or `staging` of `cLonata/Lumiverse-Fleuriste` and downloads `dist/Fleuriste.loom.json` at the resolved commit. `dist/Fleuriste.regex.json` is an empty script list and is not synchronized. Commit source and both artifacts together; CI rebuilds and rejects stale artifacts.

Local checks do not establish live Lumiverse import or generation behavior.

Docs: [architecture](docs/architecture.md), [roadmap](docs/roadmap.md), [block map](docs/block-map.md), [agent rules](AGENTS.md).
