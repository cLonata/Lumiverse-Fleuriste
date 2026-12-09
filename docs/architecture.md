# Fleuriste architecture

## Source model

`manifest.json` is the single source of truth: preset identity (stable `id`, name, version, description, cover), `repository` and `sourceType` (branding for derivatives), `artifacts` paths, a `categories` list (each with `id`, `name`, `mode`, `directory` and ordered `blocks`), and native `samplerOverrides` / partial `completionSettings`. The compiler (`scripts/build.mjs`) expands each category to an empty native `category` block followed by its members, which reference it through `group`. Structural markers are locked, enabled, system-role, depth 0 and empty (post-history instructions use `post_history`, as Lumiverse's own marker factory does); a block without a marker is a regular unlocked block whose text comes from its `source`, a Markdown file under `src/loom/<directory>/` (folder = category, file = block). The compiler reads it verbatim as UTF-8 without interpreting Markdown or macros, and rejects missing or non-`.md` sources, paths outside the category directory, duplicate IDs, markers with content or source, and blocks declaring both `content` and `source`. `.gitattributes` sets `src/loom/**/*.md text eol=lf` (and `base/** -text` for the research library), and the compiler rejects any CR in a source file instead of normalizing it. All other native fields use empty defaults. Native markers have no file; the only authored file is `src/loom/native-context/databank.md` (the four macros).

The artifact follows Lumiverse's native `PromptBlock` / preset schema v1 (`src/types/preset.ts` upstream) and is accepted by QOL's `parseArtifact`. `source.importedName` / `importedVersion` are null: Fleuriste imports nothing.

## Admission (D-06, approved)

Every block needs a distinct justified responsibility, explicit dependencies, a considered token cost and no redundancy; each requires individual approval. Inherited mechanisms are not entitled to inclusion. The Core category with Agency, World Simulation, Knowledge Boundaries and Character Psychology, and the Native Context category with its seven blocks, are approved; no narrative, variable or runtime systems are.

## Settings

Sampler overrides are disabled (generation settings come from host/model configuration); retained values are inert while disabled. All prompt-behavior strings, prefills and nudges are empty. System-prompt use, system-message squashing and function calling are on.

## Compatibility

Preserved from 0.1.0: preset UUID, name, version, cover, artifact paths, zero regex and the IDs `worldInfoBefore`, `worldInfoAfter`, `dialogueExamples`, `chatHistory`. The four separate persona/description/personality/scenario markers are replaced by the Character Fidelity block (kept under the stable ID `databank` for QOL sync; its display name changed). QOL's `parseArtifact` accepts the artifact (checked read-only; not part of this repo's tests). QOL preserves a block's enabled state only when its marker, group and category mode are unchanged, so the retained IDs take the artifact default (enabled) on first sync.

## Reusable foundation

Branch `base` is the model-agnostic starting point for Fleuriste and derivative presets: structure, context retrieval and the Character Fidelity block only; no other authored instructions, regex, variables, custom macros, adaptive logic or extension dependencies. To derive a preset, branch from `base`, change identity in `manifest.json` (`id`, `name`, `repository`, `sourceType`, `cover`, `artifacts`), then add narrative blocks individually under D-06 as separate blocks after the Native Context category; leave the category and its context markers untouched so retrieval stays separate from further instructions.

**Native Context** (checkbox category) holds all ten native context sources: system prompt, world info before/after, dialogue examples, chat history and post-history instructions as six structural markers, plus persona, description, personality and scenario injected by the **Character Fidelity** block (`src/loom/native-context/character-fidelity.md`), each through its macro exactly once. The validator requires that and allows only those four plus `{{user}}`, `{{char}}` and `{{trim}}` in the block; `{{databank}}`, memory, variable or any other macro is rejected. Never keep separate persona/description/personality/scenario markers beside it (duplicate injection).

The block ID `databank` is a legacy identifier only (QOL sync keys on it). The block does not invoke Lumiverse's native Databank retrieval (`{{databank}}`, `{{databankRaw}}`). Retrieved Databank and long-term memory content keep their native placement before chat history because the preset contains no `{{databank}}` or memory macro.

Source-checked against Lumiverse (`fix/inline-comment-lexer`, read-only): the markers map to `{{system}}`, `{{mesExamples}}`, `{{charPostHistoryInstructions}}` and the four context macros in Character Fidelity go through the same evaluator and `collapseExcessiveNewlines(...).trim()` normalization, so empty fields leave no blank gaps and the block's text is trimmed and emitted as one system message. Present `system_prompt` / `post_history_instructions` markers (even disabled) suppress the card-field fallback. That is one message instead of four; squashing is on, so adjacent system messages merge either way. Not yet run live: see M-01.

## Prompt writing conventions

Authored blocks outside Native Context (currently Core: Agency, World Simulation, Knowledge Boundaries and Character Psychology, `src/loom/core/*.md`) are validated separately: marker-less, non-empty, same category as declared, and limited to `{{user}}`, `{{char}}` and `{{trim}}`. They may not use the four context macros (that would inject card context twice), `{{databank}}`, memory or variable macros, or add structural markers; the Native Context checks are unchanged. Core precedes Native Context in the manifest so the listed order is the effective order. Branch `base` stays free of Core; Agency lives on `staging`.

Authored files follow a Simplified Technical English style (interpretation of "STE"; confirm if another is meant): `#` section headings, `##` subsections, one short imperative instruction per line, plain consistent vocabulary, no filler and no XML wrappers. Context injectors (`{{persona}}` etc.) sit in labeled sections ahead of the instructions that interpret them, so retrieval and instruction stay separable within one block. The author's Markdown is authoritative: tooling never rewrites, trims or reformats it, so content reaches the artifact exactly as saved. Sources are LF-only: Git enforces LF checkout, and the compiler fails on CR (CRLF or lone CR), so an editor's CRLF default must be switched to LF for these files.

## Research library

`base/` holds the three original presets (primary implementation references) and `Comparative-RP-Preset-Architecture-Study.md` (supporting evidence), tracked byte-exact and independent of the compiler. Research is evidence, not approval. Usage rules are in [AGENTS.md](../AGENTS.md).

## Archive

Superseded infrastructure is preserved on branch `archive/atelier-baseline` (commit `fc31a256ec038454d273ffbfe632ffcccb321446`): recovery snapshots and bundles (`baselines/`), the old conversion tooling and fixtures. Read with `git show archive/atelier-baseline:<path>`. The research library is also active in `base/`.
