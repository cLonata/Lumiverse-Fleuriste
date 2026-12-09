# Fleuriste roadmap

Statuses: Proposed, Approved, In progress, Completed, Deferred. Nothing below the completed items is authorized.

- **FC-00 Fresh canvas** — Completed. Authored prompts removed; eight context markers remain.
- **NA-00 Native architecture cleanup** — Completed. Native manifest and compiler replace the inherited conversion pipeline; history archived (see [architecture](architecture.md#archive)). Artifacts differ from 0.1.0 only in null `source.importedName` / `importedVersion`.
- **BF-00 Reusable base** — Completed (uncommitted on branch `base`). Native Context category, six markers and the context-injecting block; compiler, validator and tests adapted.
- **CF-01 Character Fidelity** — Completed (uncommitted on branch `base`). Authored block replaces the macro-only Databank content under the same ID.
- **AG-01 Agency** — Completed (uncommitted on `staging`). Core category with the authored Agency block; validator accepts further authored blocks without weakening Native Context checks.
- **WS-01 World Simulation** — Completed (uncommitted on `staging`). Authored block added to Core after Agency; sampler settings unchanged.
- **KB-01 Knowledge Boundaries** — Completed (uncommitted on `staging`). Authored block added to Core after World Simulation; sampler settings unchanged.
- **M05 Character Psychology V1** — Completed (uncommitted on `staging`). Authored block added to Core after Knowledge Boundaries; sampler settings unchanged. Live behavioral testing pending (see M-01).
- **M-01** — Proposed. On a named Lumiverse version in an isolated chat, verify: import and category display; prompt-breakdown order (Agency, World Simulation, Knowledge Boundaries, Character Psychology, system prompt, world info, Character Fidelity, world info, examples, memory/native Databank retrieval, history, post-history); populated and empty persona/description/personality/scenario; system-prompt and post-history suppression; group chats; QOL sync of an existing Fleuriste install; behavioral effect of Character Psychology on character responses (pending, untested).
- **M-02+** — Deferred. Narrative, dependency, model-variant and simulation work each require individual approval under the admission rules.
