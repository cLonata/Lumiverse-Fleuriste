# Fleuriste architecture

## Source model

`manifest.json` is the single source of truth: preset identity (stable `id`, name, version, description, cover), an ordered `markers` list, and native `samplerOverrides` / partial `completionSettings`. The compiler (`scripts/build.mjs`) expands each marker to a native Loom block (system role, locked, enabled, pre-history, depth 0, no group, empty content) and fills all other native fields with empty defaults. No per-block text files exist until an authored block is approved; those will live in individual source files.

The artifact follows Lumiverse's native `PromptBlock` / preset schema v1 (`src/types/preset.ts` upstream) and is accepted by QOL's `parseArtifact`. `source.importedName` / `importedVersion` are null: Fleuriste imports nothing.

## Admission (D-06, approved)

Every block needs a distinct justified responsibility, explicit dependencies, a considered token cost and no redundancy; each requires individual approval. Inherited mechanisms are not entitled to inclusion. No narrative, category, variable or runtime systems are approved.

## Settings

Sampler overrides are disabled (generation settings come from host/model configuration); retained values are inert while disabled. All prompt-behavior strings, prefills and nudges are empty. System-prompt use, system-message squashing and function calling are on.

## Compatibility

Preserved from 0.1.0: preset UUID, name, version, cover, eight marker IDs/order/enablement, artifact paths, zero regex. Live import, context insertion order and marker-only generation are untested (U-01).

## Research library

`base/` holds the three original presets (primary implementation references) and `Comparative-RP-Preset-Architecture-Study.md` (supporting evidence), tracked byte-exact and independent of the compiler. Research is evidence, not approval. Usage rules are in [AGENTS.md](../AGENTS.md).

## Archive

Superseded infrastructure is preserved on branch `archive/atelier-baseline` (commit `fc31a256ec038454d273ffbfe632ffcccb321446`): recovery snapshots and bundles (`baselines/`), the old conversion tooling and fixtures. Read with `git show archive/atelier-baseline:<path>`. The research library is also active in `base/`.
