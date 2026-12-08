# Block map

One native checkbox category, **Native Context**, and its seven blocks, compiled in this order from [manifest](../manifest.json): eight JSON blocks, ten native context sources. All are enabled, system-role, depth 0, empty-content except Character Fidelity, and carry no variables, triggers or regex.

| Stable ID | Display name | Marker | Sources | Locked | Position |
| --- | --- | --- | --- | --- | --- |
| nativeContext | Native Context | category | none (empty) | no | pre_history |
| characterSystemPrompt | Character System Prompt | system_prompt | `{{system}}` | yes | pre_history |
| worldInfoBefore | World Info Before | world_info_before | World Info | yes | pre_history |
| databank | Character Fidelity | none (regular block) | `{{persona}}` `{{description}}` `{{personality}}` `{{scenario}}` plus authored instructions | no | pre_history |
| worldInfoAfter | World Info After | world_info_after | World Info | yes | pre_history |
| dialogueExamples | Dialogue Examples | dialogue_examples | `{{mesExamples}}` | yes | pre_history |
| chatHistory | Chat History | chat_history | chat messages | yes | pre_history |
| postHistoryInstructions | Post-History Instructions | post_history_instructions | `{{charPostHistoryInstructions}}` | yes | post_history |

Character Fidelity (`src/loom/native-context/character-fidelity.md`, stable ID `databank`) injects each of the four context macros once, then states context-interpretation and character-fidelity instructions. It is the only authored text. Its token cost is unmeasured; host context and framing cost are also unmeasured.
