# Repository instructions

Fleuriste is a Lumiverse-native Loom preset. Its compiler has no Atelier or SillyTavern inputs and must never depend on `base/`.

## Research library (`base/`)

`base/` is the permanent, immutable research library; keep it tracked and never edit, rename, relocate, summarize or archive it away (`.gitattributes` keeps its bytes exact).

- Primary implementation references: `Atelier 2.1.json`, `Atelier_v3.3_updated-v9.json`, `Freaky Frankenstein 5.6 Internal States Argon Edition (1).json`.
- Supporting architectural evidence: `Comparative-RP-Preset-Architecture-Study.md`.
- Before designing a feature, consult the relevant research sections and the corresponding original preset implementations. Use `rg` and bounded reads (headings, block identifiers); never load whole files unnecessarily.
- Findings inform decisions; they do not authorize copying or implementing features. Admission rules below still apply.

- Read [architecture](docs/architecture.md) for constraints, [roadmap](docs/roadmap.md) for planned work and [block map](docs/block-map.md) before changing blocks. `manifest.json` and `scripts/` are the implementation; docs record intent. Report disagreements instead of silently reconciling them.
- Block admission (approved D-06): each block needs a distinct, justified responsibility, explicit dependencies, a considered token cost and no redundancy. Each new block requires individual approval; inherited material has no entitlement. Do not add narrative prompts without it.
- Keep stable IDs, marker order, effective enablement and artifact paths unchanged unless an approved change requires otherwise. Keep changes small; avoid dependencies and speculative abstractions; update docs with behavior changes without repeating them across files.
- Before finishing run `npm run build`, `npm run validate`, `npm test` and `git diff --check`. Commit `dist/*.json` with source. Structural checks do not prove live Lumiverse behavior; report untested runtime behavior.
- Do not commit or push without explicit authorization.
- Superseded conversion tooling, snapshots and fixtures are on branch `archive/atelier-baseline` (see [architecture](docs/architecture.md#archive)).
- Final reports: under 120 words unless asked; `Done.`, `Files changed:`, `Checks:`, `Notes:`.
