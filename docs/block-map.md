# Block map

Two checkbox categories compiled in this order from [manifest](../manifest.json): **Core** (four authored blocks) and **Native Context** (seven blocks, ten native context sources): thirteen JSON blocks. All are enabled, system-role, depth 0, empty-content except the four Core blocks and Character Fidelity, and carry no variables, triggers or regex. Core is listed first so listed order equals effective order (Lumiverse moves pre-history blocks listed after chat history to just before it).

| Stable ID | Display name | Marker | Sources | Locked | Position |
| --- | --- | --- | --- | --- | --- |
| core | Core | category | none (empty) | no | pre_history |
| agency | Agency | none (regular block) | authored instructions; `{{user}}`, `{{trim}}` | no | pre_history |
| worldSimulation | World Simulation | none (regular block) | authored instructions; `{{user}}`, `{{trim}}` | no | pre_history |
| knowledgeBoundaries | Knowledge Boundaries | none (regular block) | authored instructions; `{{trim}}` | no | pre_history |
| characterPsychology | Character Psychology | none (regular block) | authored instructions; `{{trim}}` | no | pre_history |
| nativeContext | Native Context | category | none (empty) | no | pre_history |
| characterSystemPrompt | Character System Prompt | system_prompt | `{{system}}` | yes | pre_history |
| worldInfoBefore | World Info Before | world_info_before | World Info | yes | pre_history |
| databank | Character Fidelity | none (regular block) | `{{persona}}` `{{description}}` `{{personality}}` `{{scenario}}` plus authored instructions | no | pre_history |
| worldInfoAfter | World Info After | world_info_after | World Info | yes | pre_history |
| dialogueExamples | Dialogue Examples | dialogue_examples | `{{mesExamples}}` | yes | pre_history |
| chatHistory | Chat History | chat_history | chat messages | yes | pre_history |
| postHistoryInstructions | Post-History Instructions | post_history_instructions | `{{charPostHistoryInstructions}}` | yes | post_history |

Character Fidelity (`src/loom/native-context/character-fidelity.md`, stable ID `databank`) injects each of the four context macros once, then states context-interpretation and character-fidelity instructions. Agency (`src/loom/core/agency.md`) defines player/character ownership, autonomy, consequences and turn handoff; it uses only `{{user}}` and `{{trim}}` and injects no card context. World Simulation (`src/loom/core/world-simulation.md`) covers an independent world, social dynamics, causality, continuity and natural activity, with the same two macros. Knowledge Boundaries (`src/loom/core/knowledge-boundaries.md`) separates narrator, player and character knowledge (acquisition, states, offscreen information, perception, inference and perspective); it uses only `{{trim}}`. Character Psychology (`src/loom/core/character-psychology.md`) defines how each character's personality, instincts, emotions, appraisal, defenses, relationships and expression shape behavior, in prose only (no numerical mechanics or state tracking); it uses only `{{trim}}`. These five files are the only authored text. Token costs are unmeasured; host context and framing cost are also unmeasured.
