# Repository instructions

## Read only the context needed

1. Read this file for repository-wide instructions.
2. Consult relevant sections of [architecture](docs/architecture.md) for constraints and decision status.
3. Consult [roadmap](docs/roadmap.md) for the active milestone and acceptance criteria.
4. Search [block map](docs/block-map.md) when changing prompt definitions or dependencies.
5. Search the [research reference](docs/research/comparative-rp-preset-architecture.md) only when additional evidence is necessary; read the relevant section or block identifier.

Do not automatically read the complete research reference, exhaustive inventories, or unrelated sources. Use `rg` to locate identifiers/headings, then bounded reads. Research recommendations are evidence, not approval.

## Workflow and authority

Research → Architectural decision → Roadmap → Implementation → Validation → Documentation synchronization.

- Source files and manifest define current implementation; architecture defines approved intent; roadmap defines planned work; block map inventories current prompts; research supplies evidence; this file governs agent behavior.
- Report disagreements between these sources. Do not silently rewrite intent or implementation to make them agree.
- Do not implement Proposed decisions without explicit approval or silently change architectural contracts. Preserve behavior unless an approved milestone explicitly changes it.
- Update affected documentation with implementation changes. Record approval and rationale before advancing a candidate into Approved status.
- Prefer reusable, modular, data-driven solutions. Avoid duplicating information, prompt instructions, or token overhead.

## Engineering conventions

- Inspect the project and working-tree changes first. Preserve unrelated work, architecture, names, formatting, and conventions.
- Make small, targeted patches; avoid unnecessary abstractions, dependencies, and rewrites. Reuse existing utilities.
- Identify debugging root causes through source search or checks before fixing them. Mention material regression risks.
- Act directly when the task is clear; ask only for genuine ambiguity or risk. Batch related checks and keep reports concise.
- Keep prompt bytes, stable IDs, ordering, marker mapping, effective enablement, and regex targeting intact unless an approved change requires otherwise.
- Keep `base/` originals untouched. Extraction is an audit, not a source rewrite. Do not update regression fixtures merely to make checks pass.
- Run `npm run build`, `npm run validate`, and `npm test`; use `npm run validate -- --baseline` for lossless-preservation work. Run `git diff --check` and check documentation links and source references.
- Structural checks do not prove host macro execution, history replay, or model behavior. Report untested runtime behavior explicitly.
- Do not commit or push without explicit authorization.

## Fresh-canvas admission (approved D-06)

- Every block must have a distinct, justified responsibility.
- No inherited prompt or mechanism is automatically entitled to inclusion.
- Dependencies must be explicit.
- Expanded token costs must be considered.
- Redundant instructions must be avoided.
- New blocks require individual discussion and approval.

The active canvas is eight context markers without categories or authored instructions. Preserve the frozen baseline and historical fixtures. Baseline validation runs against the archived implementation, not upstream-count assumptions in the active preset. FC-00 authorizes no next milestone or new subsystem.

## Reporting

Keep final reports under 120 words unless details are requested. Use `Done.`, `Files changed:`, `Checks:`, and `Notes:`; include important limitations or follow-up. Do not paste large code blocks or long reasoning dumps.
