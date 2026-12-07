# Fleuriste roadmap

## Scope and status

[Architecture](architecture.md) records approved intent; [block map](block-map.md) records implementation. Statuses: Proposed, Approved, In progress, Blocked, Completed, Deferred. Research does not authorize features. Record approval before implementation.

FC-00 is complete. No next milestone is authorized. M-00's completion and original evidence remain historical facts below.

## M-00 — Documentation architecture

- **Status:** Completed.
- **Objective:** establish maintainable source-of-truth boundaries and targeted retrieval.
- **Scope:** AGENTS, README navigation, architecture, roadmap and reconciled block map; preserve research verbatim.
- **Dependencies:** current manifest/source inventory, existing docs and regression fixtures; user's explicit documentation-only authorization (D-01).
- **Tasks:** distinguish implementation from intent; preserve migration history; inventory effective defaults, categories and injection metadata; record discrepancies; link documents and source paths.
- **Acceptance:** all requested responsibilities represented; research unchanged; no non-documentation behavior changes; proposals not promoted to approvals; no roadmap implementation.
- **Validation:** build, normal and baseline validation, existing regression tests, metadata/inventory and relative-link checks, source/research hashes and before/after compiled equality, `git diff --check`.
- **Evidence:** 142 prompt definitions and 47 regex scripts verified against current manifest; 5 existing tests pass. Guide/default conflict U-01 retained explicitly. Live runtime behavior remains unverified, not a completion claim of this milestone.

## FC-00 ? Fresh canvas initialization

- **Status:** Completed; user authorization on 2026-12-06 (D-06).
- **Scope:** preserve exact working tree/staged state, identity/version/assets/infrastructure; remove inherited architecture; establish minimal validation and synchronize documentation.
- **Evidence:** 142 definitions and 47 regex scripts archived; eight context markers and zero regex scripts build; original five tests pass against recovered baseline; current four tests pass. Assets, research, base files and version preserved. See [initialization record](fresh-canvas-initialization.md).
- **Limit:** local compilation/schema checks only; live import and generation unverified. No commit, push or next-milestone implementation.

## Remaining milestones ? reconciled, not completed

| ID | Status | Revised scope and approval gate |
| --- | --- | --- |
| M-01 | Proposed | Test marker-only import, context order, empty-setting fallback and generation on a specified Lumiverse version in an isolated chat. Record reproduction and pass/fail/unknown results. Requires approval and host access. Legacy runtime tests apply only if those mechanisms are admitted. |
| M-02 | Deferred | Define dependency/selection contracts only for individually approved blocks; no inherited variables, categories or runtime pipeline are mandatory. Acceptance must verify declared dependencies and conflict handling. |
| M-03 | Deferred | Discuss narrative responsibilities individually before content; measure expanded tokens and redundancy against approved cases. No inherited policy migration is authorized. |
| M-04 | Deferred | Gemini variants remain candidates requiring separate responsibility, dependency, fallback, token-cost and behavioral acceptance approval. |
| M-05 | Deferred | Simulation remains a candidate requiring explicit storage, ownership, lifecycle, visibility and recovery contracts plus individual subsystem approval. |

Original detailed proposals and migration history remain in the recoverable baseline. Deferral is neither completion nor retrospective rejection. Every future block requires discussion and approval under the permanent admission principles; none follows automatically from FC-00.
