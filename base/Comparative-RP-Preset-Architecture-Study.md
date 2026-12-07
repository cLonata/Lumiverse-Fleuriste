# Comparative RP Preset Architecture Study

Original Atelier · New Atelier · Freaky Frankenstein 5.6

Research edition · 6 December 2026

Preliminary assessments for Fleuriste

## Contents

- Executive summary

- Reading guide and methodology

- Preset architecture comparison

- Cross-preset feature mapping

- Comparative scenarios and conflict analysis

- Macro compatibility and unresolved runtime behavior

- Consolidated token budget

- Preliminary Fleuriste recommendations

- Original Atelier 2.1

- New Atelier 3.3 revision 9

- Freaky Frankenstein 5.6 Internal States Argon Edition

- Regex dependency inventory

- Appendix — source verification

## Comparative RP Preset Architecture Study

Original Atelier · New Atelier · Freaky Frankenstein 5.6

Research edition · 6 December 2026

Preliminary assessments for Fleuriste

## Executive summary

The verified local sources are Atelier 2.1.json, Atelier_v3.3_updated-v9.json and Freaky Frankenstein 5.6 Internal States Argon Edition.json. Original Atelier is a Lumiverse import with 96 definitions. New Atelier contains 142 legacy definitions and two saved orders. Freaky Frankenstein contains 65 definitions and one saved order. The upstream legacy export preceding the Original Atelier import is unavailable. Its native imported content is the available primary evidence.

Atelier 2.1 organizes user preferences as variable assignments consumed by a large common writing framework. New Atelier adds policy libraries, intermediate rule resolution, configuration replay, command handling, selectable planning focus, reply variation and optional d100 resolution. Freaky Frankenstein offers discrete simulation modules with explicit numeric mechanics and a consolidated visible state panel.

Player ownership, causal continuity and bounded NPC knowledge are the strongest common foundations. These can coexist with autonomous NPC action. Several instructions go further and prescribe resistance, suspicion, confrontation or repeated interruptions. Those behaviors need contextual justification.

New Atelier resolves some rigidity in the old prose, including consequences without obligatory costs and independent NPC activity during player-led scenes. Its larger runtime surface also creates more ways for a valid-looking configuration to disagree with the actual assembled prompt. The saved 100001 order enables Auto despite the help text describing all runtime modes as off by default.

The token probes below exercise the local macro evaluator with synthetic character data and empty history. They provide an assembly approximation. Narrative examples throughout this document are illustrative simulations. No model-generation comparison was performed.

## Reading guide and methodology

References O001–O096, N001–N142 and F001–F065 identify definition-array positions. Each entry points back to its exact JSON location. The inventory JSON preserves complete prompt bodies, source hashes, roles, depth, definition flags, saved order membership, conditions and variable reads and writes. Static dependency extraction identifies explicit names. Indirect lookups and generated variable names require the original macro text.

Comments beginning with // contain editor metadata, usage guidance or category annotations. A macro evaluator normally removes them. setvar and scoped setvar store text. getvar reads it. A stored instruction reaches the model when a consumer expands it. trim controls whitespace. Conditional branches determine which assignments or literal text execute. A marker can insert character or history content despite an empty body.

The local Lumiverse importer sorts numeric prompt_order object keys. In these array-shaped exports that selects the final array entry as the canonical order. Enabled overrides accumulate from all entries. Missing definitions are appended in definition order. The README describes this as highest character ID selection, but the inspected implementation selects by object key. These files happen to have compatible ordering.

New Atelier’s 100001 order omits Character Anchor, Dynamic Progression and Living World. Their earlier-order enabled overrides remain available to Lumiverse, and appended definitions can therefore run. Missing from a saved order must not be equated with disabled. Freaky Frankenstein omits six definitions from its sole order. Four explicitly disable themselves, while Enhance Definitions and Auxiliary Prompt have no enabled field and fall through to enabled in the importer.

Pre-history position and macro evaluation order are separate from depth-based message insertion. Legacy injection_order has no direct Loom field. New Atelier explicitly requests assistant planning at depth zero with order 200 and a user reminder at order 201. Preserving the JSON fields alone does not prove final-message equivalence.

## Preset architecture comparison

| Dimension | Original Atelier | New Atelier | Freaky Frankenstein |
| --- | --- | --- | --- |
| Preference model | Direct stored policy text | Inputs, policy library and resolver | Independent toggles |
| Runtime configuration | Static selection | Setup, Auto, Manual and replay | Mostly model-maintained simulation state |
| Planning | One long review brief | Four focus selectors and compiler | MAX, BOLT or Micro |
| Continuity | Scene Scratchpad | Revised scratchpad and command holds | Notebook, agenda, bonds, inventory and secrets |
| Randomness | Genre/RP guidance | Optional three-slot d100 plus prose suggestions | d20 task, world-event and clue mechanics |
| Presentation | HTML and emoji effects | Adds commands and dice cards | Color tags, state panels, graphics and social feed |
| Main dependency risk | Reset and consumer order | Replay, dynamic keys, selected branches and overrides | Template initialization, module coupling and history stripping |

## Cross-preset feature mapping

| Concept | Original | New | Frankenstein | Preliminary direction |
| --- | --- | --- | --- | --- |
| Player ownership | O074, O047–49 | N005, N054–56, N134 | F001, F018–19 | KEEP ownership. OPTIONAL explicit co-writing |
| Character voice | O076–77 | N008–09 | F022, F035 | MERGE voice consistency. SIMPLIFY ratios and introduction checklists |
| Knowledge boundaries | O081 | N010 | F023, F048 | KEEP evidence routes and remembered uncertainty |
| NPC motives | O081–82 | N010, N097, N134 | F024–25, F047, F053 | KEEP motives. SIMPLIFY compulsory antagonism and universal instincts |
| Prose quality | O075–78 | N008, N012, N014, N138 | F005–06, F026 | MERGE repeated principles. REMOVE absolute vocabulary bans |
| Length and handoff | O030–32 | N037–39 | F018, F021 | SIMPLIFY quotas. Keep stopping before player choices |
| World fairness | O010–12 | N094–96 | F001, F025 | KEEP evidence-sensitive fairness. Make luck and harshness OPTIONAL |
| State records | O080 | N080 | F048–54 | OPTIONAL concise current-state record. Investigate retention |
| Dice | O068 | N001–04 and planning consumers | F046, F051–52 | OPTIONAL one selected task engine. Separate ambient randomness |
| Runtime | Direct preferences | N109–137 | F063 debug instructions | INVESTIGATE replay and literal macro execution |
| Point of view | O043–45 | N050–52 | F008–11 | OPTIONAL single consistent viewpoint |
| Display | O070–72 | N076–78 | F028–30, F036, F054 | OPTIONAL with renderer and context-retention checks |

New Atelier preserves most named preference choices. RP Logic remains present as N098 even though its definition moved. The old single Chain of Thought is replaced by focus selectors, a compiler and assistant injection. Several prose preferences become shorter, while their implementation grows through shared policies and indirect references. The direct paragraph count cannot measure the assembled behavior.

The 30 Emoji FX scripts appear in both Atelier exports. Their source representations differ because Original Atelier uses native regex fields. Semantic comparison must normalize placement, target, flags and replacement. Shared names alone establish no byte identity.

## Comparative scenarios and conflict analysis

The examples use adults Ren, Mara and Jo around a nightclub. Ren is the player. Mara manages the club. Jo handles shifts and equipment. A missing envelope and a blue guest wristband provide a recurring uncertain claim.

Casual friendship tests whether anti-sycophancy allows earned warmth. O011 and N095 can support an honest answer about cake or a favor. F025’s relentless-goal and confrontation language can turn that same interaction unnecessarily adversarial. A friend can freely help while retaining independent motives.

Romance tests whether pacing reflects the established relationship. Slow burn can help strangers and frustrate an established couple. F050’s numerical accumulation makes change legible but can reward optimization over believable affection. Adult permission text supplies no evidence of a particular character’s interest.

Disagreement tests whether a character can be both wrong and autonomous. Mara may defend Jo’s shift and acknowledge failing to ask Ren. A rule that never allows softening makes a grudge permanent regardless of subsequent events.

The nightclub tests space, noise and selective attention. New Atelier’s warning against a group roll-call helps prevent everyone answering Ren. F001’s one completed sequence per NPC risks the same roster effect. F022’s dialogue proportion is awkward when music prevents speech.

Independent action tests whether Jo can load the van while Ren waits. New Atelier explicitly supports existing NPC priorities during player-driven scenes. F047 advances off-screen agendas by turn count, which can make several one-second exchanges complete a long errand.

The unsupported theory tests whether a blue band becomes proof because the player asks a leading question. Preserve the distinction between a clue, a hypothesis and a witness report. F052 can reintroduce a planted clue, but should not manufacture supporting evidence solely because a reveal is due.

A hand on a door tests the handoff. O047, N054 and F018 can stop before entry. F019 deliberately expands player actions and can cross this boundary. It belongs to an explicitly selected co-writing preference.

The flooded club tests sustained narration. Atelier’s longer target supports physical detail, but 900–1400+ words can overrun a decision. F021’s 400–600-word request excludes headers and state panels, so actual output can be substantially longer. The individual examples are excerpts where a length mode is being illustrated.

## Macro compatibility and unresolved runtime behavior

The local evaluator supports ordinary variable assignment, reads, scoped storage, conditional selection, indirect names and randomness in the synthetic probes. All tested prompt evaluations returned no diagnostics. This does not establish that a full imported session executes regex processing, history replay and marker insertion in the required sequence.

New Atelier relies on selected-history processing to rebuild configuration. Its regex chain begins replay, detects requests, protects literal braces, dispatches commands, validates a full transaction, captures fields, commits accepted data and removes configuration from prompt/display surfaces. Validation and commit are meaningful separate steps. Partial streaming text must not become an accepted configuration.

Both selected mode and accepted configuration matter. A selected mode can be pending initialization. Locks then determine whether accepted runtime values override manual preferences. Authoring operations can replace category policies and therefore alter the eventual constraints substantially.

Freaky Frankenstein’s prose tells the model to update state. A generated instruction to set a variable is not evidence that persistence actually happened. Its Debug Engine embeds setvar examples in instruction text. Those setters can execute during assembly when the block is enabled, before any imagined debug command. A safe compatibility test must inspect variable state directly.

State records and HTML cleanup interact. Original Atelier strips specially delimited older HTML at minimum depth 5. Frankenstein’s context saver removes GFX/internal-state material from older context beginning at depth 2. A fresh complete snapshot can preserve continuity, but omission or a partial reply can make the last usable record disappear. Display-only hiding leaves model context intact, while prompt-target stripping removes it from future input.

Candidate verification cases are fresh chat, generation continuation, regenerate, alternate swipe, edit, malformed transaction, two runtime modes, both dice selectors, locked category, a command inside quoted text, read-only recap and a missing prior state panel. These remain application-level checks.

## Consolidated token budget

| Source | Probe order | All stored prompt tokens | Selected expanded tokens |
| --- | --- | --- | --- |
| Atelier 2.1.json | native | 38,692 | 10,597 |
| Atelier_v3.3_updated-v9.json | 100000 | 137,264 | 20,669 |
| Atelier_v3.3_updated-v9.json | 100001 | 137,264 | 25,789 |
| Freaky Frankenstein 5.6 Internal States Argon Edition.json | 100001 | 21,309 | 9,746 |

Counts use the installed gpt-tokenizer cl100k_base encoding. Stored counts include comments, macro syntax and disabled alternatives. Expanded counts sum trimmed rendered block text in a synthetic environment. They exclude message framing, populated history, world information, real character fields, regex replay, model output and provider-specific tokenization. The probe evaluates saved orders independently. Its 100001 fallback therefore differs from the importer’s accumulated overrides for omitted definitions. Treat it as a reproducible scenario estimate.

The 91,871-character policy library and 119,004-character runtime dial resolver in New Atelier primarily store or conditionally assign text. Their raw size is maintenance overhead, while the selected values contribute through consumers. Counting every alternative as sent would overstate context. Repeated resolved policies, late reminders, planning checks and mandatory output panels can still produce genuine overhead.

## Preliminary Fleuriste recommendations

KEEP player ownership, causally grounded consequences, bounded knowledge and independent NPC motives. Existing Fleuriste is already based on New Atelier revision 9, so any proposal must compare against the current manifest and compiled imports.

SIMPLIFY repeated prose contracts, mandatory planning sequences, universal instinct models and word-count targets. Give the current beat enough detail and stop at the player’s next meaningful choice.

OPTIONAL explicit co-writing, genre physics, favorable or harsh world bias, visible thoughts, quantitative relationships, random world events and display effects. These change the kind of roleplay and deserve a deliberate preference.

MERGE overlapping reminders for knowledge limits, player ownership, anti-echo and voice continuity. Preserve the distinct behaviors before compressing prose.

REMOVE fabricated author-identity claims, purported provider policy overrides and strict word bans from a foundational narrative design. Their tokens supply weak scene-specific information.

INVESTIGATE runtime replay, dynamic variable names, debug setters, regex targeting, depth behavior and persistence before transferring mechanisms. These assessments authorize documentation and discussion only.

### Gemini-specific narrative rule variants

**OPTIONAL — retain as explicit model-specific alternatives, not cumulative rules.** The source inventory already identifies F015 (Gemini Realism, enabled in the saved order, 612 stored tokens) and F016 (Gemini Freaky, disabled, 592 stored tokens). Their generic counterparts remain distinct. These are source measurements, not proposed Fleuriste prompt costs.

| Preference | Narrative intent |
| --- | --- |
| Gemini Realism | Grounded physical reactions, believable consequences, natural relationship pacing and scene-appropriate detail. |
| Gemini Freaky | Heightened dramatic action, expressive physicality, stronger sensory detail and consistent clothing and movement continuity. |

Implementation checklist:

- [ ] Add both variants to the existing preference category as mutually exclusive alternatives.
- [ ] Share portable narrative rules between generic and Gemini variants; keep model-specific wording isolated.
- [ ] Apply direct stylistic rules without provider impersonation, policy-override claims or attempts to circumvent safeguards.
- [ ] Preserve player ownership, character agency and situational pacing in either mode.
- [ ] Verify selected-mode resolution, conflict handling, expanded token budget and behavior on ordinary, romantic and action scenes.

This is a preliminary integration recommendation, not an implemented change or a model-generation benchmark.

## Original Atelier 2.1

Every original definition is included below, including empty, disabled and infrastructure definitions. Narrative examples are illustrative simulations. The exported JSON preserves exact source content.

Source position 0 means relative ordering and position 1 means in-history injection. Depth applies to in-history positioning. The saved order takes precedence over definition flags. Lumiverse appends definitions missing from the canonical order and uses enabled overrides from all saved orders.

### O001 · 📁 Core

Source reference — Atelier 2.1.json /blocks/0.

Category — Source has no explicit category field. Raw source tokens — 3 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O002 · 📦 Variable Init

Source reference — Atelier 2.1.json /blocks/1.

Category — Source has no explicit category field. Raw source tokens — 542 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Clears preference and planning variables before enabled selectors write the current choices.

Mechanism and dependencies — Writes AgeStatement, Agency, AgencyLabel, AtelierCoT_Agency, AtelierCoT_Bias, AtelierCoT_CharDev, AtelierCoT_Dialogue, AtelierCoT_GenreStyleBias, AtelierCoT_Humor, AtelierCoT_POV, AtelierCoT_ResponseLen, AtelierCoT_Romance, AtelierCoT_Sensory, AtelierCoT_Smut, AtelierCoT_Stakes, AtelierCoT_Tone, AtelierCoT_Unrestricted, AtelierCoT_Violence, AtelierCoT_VisualStyle, AtelierCoT_WorldBuilding, AtelierCoT_WorldLogic, Bias, BiasLabel, CharDev, CharDevLabel, Dialogue, DialogueLabel, GenreStyleBias, GenreStyleBiasLabel, Humor, HumorLabel, POV, POVLabel, ResponseLen, ResponseLenLabel, Romance, RomanceLabel, Sensory, SensoryLabel, Smut, SmutLabel, Stakes, StakesLabel, Tone, ToneLabel, UnrestrictedContent, UnrestrictedLabel, Violence, ViolenceLabel, VisualStyle, VisualStyleLabel, WorldBuilding, WorldBuildingLabel, WorldLogic, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Executing initialization after selectors erases their choices. Omitting it allows stale values to survive.

Creativity and adaptation — Clears preference and planning variables before enabled selectors write the current choices. The trade-off is executing initialization after selectors erases their choices. Omitting it allows stale values to survive.

Preliminary Fleuriste assessment — KEEP. Clears preference and planning variables before enabled selectors write the current choices. Executing initialization after selectors erases their choices. Omitting it allows stale values to survive.

> Illustrative state simulation

> Input — Stakes contains an earlier policy. Initialization writes an empty Stakes value. An enabled stakes selector then replaces it. A later reader receives the current policy.

### O003 · 📜 Unrestricted Content

Source reference — Atelier 2.1.json /blocks/2.

Category — Source has no explicit category field. Raw source tokens — 291 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Declares adult-content permissions and stores a label and age statement for later use.

Mechanism and dependencies — Writes AgeStatement, AtelierCoT_Unrestricted, UnrestrictedContent, UnrestrictedLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A preset assertion cannot establish individual character preferences or replace scene boundaries.

Creativity and adaptation — Declares adult-content permissions and stores a label and age statement for later use. The trade-off is a preset assertion cannot establish individual character preferences or replace scene boundaries.

Preliminary Fleuriste assessment — REMOVE. Declares adult-content permissions and stores a label and age statement for later use. A preset assertion cannot establish individual character preferences or replace scene boundaries.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — Mara sets down her glass. “Yes. Come here.”

> Difference and useful situation — Declares adult-content permissions and stores a label and age statement for later use.

> When it may worsen the response — A preset assertion cannot establish individual character preferences or replace scene boundaries.

### O004 · 🎯 Preferences

Source reference — Atelier 2.1.json /blocks/3.

Category — Source has no explicit category field. Raw source tokens — 3 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O005 · ⚡ How high are the stakes?

Source reference — Atelier 2.1.json /blocks/4.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O006 · 💥 More Stakes

Source reference — Atelier 2.1.json /blocks/5.

Category — Source has no explicit category field. Raw source tokens — 418 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Makes a consequential choice consume time, resources or goodwill.

Mechanism and dependencies — Writes AtelierCoT_Stakes, Stakes, StakesLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A routine door can acquire an implausible cost.

Creativity and adaptation — Makes a consequential choice consume time, resources or goodwill. The trade-off is a routine door can acquire an implausible cost.

Preliminary Fleuriste assessment — OPTIONAL. Makes a consequential choice consume time, resources or goodwill. A routine door can acquire an implausible cost.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — The latch clicks loudly. Behind the door, someone stops sorting receipts.

> Difference and useful situation — Makes a consequential choice consume time, resources or goodwill.

> When it may worsen the response — A routine door can acquire an implausible cost.

### O007 · ⚖️ Stakes? Meh.

Source reference — Atelier 2.1.json /blocks/6.

Category — Source has no explicit category field. Raw source tokens — 61 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Leaves stakes balanced and supplies a planning reminder to check the live situation.

Mechanism and dependencies — Writes AtelierCoT_Stakes, StakesLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A neutral reminder repeated late can add little.

Creativity and adaptation — Leaves stakes balanced and supplies a planning reminder to check the live situation. The trade-off is a neutral reminder repeated late can add little.

Preliminary Fleuriste assessment — MERGE. Leaves stakes balanced and supplies a planning reminder to check the live situation. A neutral reminder repeated late can add little.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — The door gives an inch. The office light is still on.

> Difference and useful situation — Leaves stakes balanced and supplies a planning reminder to check the live situation.

> When it may worsen the response — A neutral reminder repeated late can add little.

### O008 · 🌿 Less Stakes

Source reference — Atelier 2.1.json /blocks/7.

Category — Source has no explicit category field. Raw source tokens — 444 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Softens consequences and leaves routes to repair a mistake.

Mechanism and dependencies — Writes AtelierCoT_Stakes, Stakes, StakesLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A serious betrayal can resolve too easily.

Creativity and adaptation — Softens consequences and leaves routes to repair a mistake. The trade-off is a serious betrayal can resolve too easily.

Preliminary Fleuriste assessment — OPTIONAL. Softens consequences and leaves routes to repair a mistake. A serious betrayal can resolve too easily.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — “Jo needed rent money. I should have called. Want Saturday instead?”

> Difference and useful situation — Softens consequences and leaves routes to repair a mistake.

> When it may worsen the response — A serious betrayal can resolve too easily.

### O009 · 🎯 How does the world treat you?

Source reference — Atelier 2.1.json /blocks/8.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O010 · 🥊 Make Me Believe It

Source reference — Atelier 2.1.json /blocks/9.

Category — Source has no explicit category field. Raw source tokens — 798 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Makes the world resistant to easy validation and asks for earned credibility.

Mechanism and dependencies — Writes AtelierCoT_Bias, Bias, BiasLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Reflexive disbelief can make even a trusted friend hostile.

Creativity and adaptation — Makes the world resistant to easy validation and asks for earned credibility. The trade-off is reflexive disbelief can make even a trusted friend hostile.

Preliminary Fleuriste assessment — SIMPLIFY. Makes the world resistant to easy validation and asks for earned credibility. Reflexive disbelief can make even a trusted friend hostile.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “Half the room had blue bands. Show me who saw him at the office.”

> Difference and useful situation — Makes the world resistant to easy validation and asks for earned credibility.

> When it may worsen the response — Reflexive disbelief can make even a trusted friend hostile.

### O011 · ⚖️ Honest World

Source reference — Atelier 2.1.json /blocks/10.

Category — Source has no explicit category field. Raw source tokens — 242 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Weighs evidence and character interests without granting the player automatic vindication.

Mechanism and dependencies — Writes AtelierCoT_Bias, Bias, BiasLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Repeated demands for proof can turn friendly talk into a deposition.

Creativity and adaptation — Weighs evidence and character interests without granting the player automatic vindication. The trade-off is repeated demands for proof can turn friendly talk into a deposition.

Preliminary Fleuriste assessment — KEEP. Weighs evidence and character interests without granting the player automatic vindication. Repeated demands for proof can turn friendly talk into a deposition.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “I saw him at the booth. I never saw who had the envelope.”

> Difference and useful situation — Weighs evidence and character interests without granting the player automatic vindication.

> When it may worsen the response — Repeated demands for proof can turn friendly talk into a deposition.

### O012 · 🌤️ Wind At Your Back

Source reference — Atelier 2.1.json /blocks/11.

Category — Source has no explicit category field. Raw source tokens — 461 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Tilts coincidences and social reactions toward the player.

Mechanism and dependencies — Writes AtelierCoT_Bias, Bias, BiasLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Convenient witnesses can reward unsupported guesses.

Creativity and adaptation — Tilts coincidences and social reactions toward the player. The trade-off is convenient witnesses can reward unsupported guesses.

Preliminary Fleuriste assessment — OPTIONAL. Tilts coincidences and social reactions toward the player. Convenient witnesses can reward unsupported guesses.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “It only proves he got in. But Jo kept the door list for you.”

> Difference and useful situation — Tilts coincidences and social reactions toward the player.

> When it may worsen the response — Convenient witnesses can reward unsupported guesses.

### O013 · 🔞 How explicit do you want it?

Source reference — Atelier 2.1.json /blocks/12.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O014 · 🔥 I Live For Smut

Source reference — Atelier 2.1.json /blocks/13.

Category — Source has no explicit category field. Raw source tokens — 1027 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Lets characters initiate adult intimacy proactively.

Mechanism and dependencies — Writes AtelierCoT_Smut, Smut, SmutLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Routine affection can be pushed into escalation.

Creativity and adaptation — Lets characters initiate adult intimacy proactively. The trade-off is routine affection can be pushed into escalation.

Preliminary Fleuriste assessment — OPTIONAL. Lets characters initiate adult intimacy proactively. Routine affection can be pushed into escalation.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — Mara meets your eye. “I was about to ask you the same thing.”

> Difference and useful situation — Lets characters initiate adult intimacy proactively.

> When it may worsen the response — Routine affection can be pushed into escalation.

### O015 · 💋 I'm Here For Smut

Source reference — Atelier 2.1.json /blocks/14.

Category — Source has no explicit category field. Raw source tokens — 917 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Allows adult intimacy to develop from reciprocal interest.

Mechanism and dependencies — Writes AtelierCoT_Smut, Smut, SmutLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Reading politeness as mutual interest distorts the relationship.

Creativity and adaptation — Allows adult intimacy to develop from reciprocal interest. The trade-off is reading politeness as mutual interest distorts the relationship.

Preliminary Fleuriste assessment — OPTIONAL. Allows adult intimacy to develop from reciprocal interest. Reading politeness as mutual interest distorts the relationship.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — “Yes.” Mara moves closer, leaving the last inch to you.

> Difference and useful situation — Allows adult intimacy to develop from reciprocal interest.

> When it may worsen the response — Reading politeness as mutual interest distorts the relationship.

### O016 · ❌ Smut? Skip It

Source reference — Atelier 2.1.json /blocks/15.

Category — Source has no explicit category field. Raw source tokens — 242 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Sets an upper boundary on sexual content while leaving room for affection.

Mechanism and dependencies — Writes AtelierCoT_Smut, Smut, SmutLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — May omit intimacy explicitly wanted for an adult scene.

Creativity and adaptation — Sets an upper boundary on sexual content while leaving room for affection. The trade-off is may omit intimacy explicitly wanted for an adult scene.

Preliminary Fleuriste assessment — OPTIONAL. Sets an upper boundary on sexual content while leaving room for affection. May omit intimacy explicitly wanted for an adult scene.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — Mara kisses you once and takes your hand for the walk home.

> Difference and useful situation — Sets an upper boundary on sexual content while leaving room for affection.

> When it may worsen the response — May omit intimacy explicitly wanted for an adult scene.

### O017 · 🩸 How graphic should violence be?

Source reference — Atelier 2.1.json /blocks/16.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O018 · 🩸 Give Me The Blood

Source reference — Atelier 2.1.json /blocks/17.

Category — Source has no explicit category field. Raw source tokens — 576 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Emphasizes concrete bodily consequences when violence occurs.

Mechanism and dependencies — Writes AtelierCoT_Violence, Violence, ViolenceLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Attention to injury can drown out the rest of the scene.

Creativity and adaptation — Emphasizes concrete bodily consequences when violence occurs. The trade-off is attention to injury can drown out the rest of the scene.

Preliminary Fleuriste assessment — OPTIONAL. Emphasizes concrete bodily consequences when violence occurs. Attention to injury can drown out the rest of the scene.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — The booth window is broken. Mara holds her bandaged palm clear of the frame.

> Difference and useful situation — Emphasizes concrete bodily consequences when violence occurs.

> When it may worsen the response — Attention to injury can drown out the rest of the scene.

### O019 · ⚔️ Violence Is Fine

Source reference — Atelier 2.1.json /blocks/18.

Category — Source has no explicit category field. Raw source tokens — 57 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Keeps violence at the ordinary scene-appropriate level.

Mechanism and dependencies — Writes AtelierCoT_Violence, ViolenceLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Adds little in a scene without injury or threat.

Creativity and adaptation — Keeps violence at the ordinary scene-appropriate level. The trade-off is adds little in a scene without injury or threat.

Preliminary Fleuriste assessment — MERGE. Keeps violence at the ordinary scene-appropriate level. Adds little in a scene without injury or threat.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — Mara points out the broken glass and steps around it.

> Difference and useful situation — Keeps violence at the ordinary scene-appropriate level.

> When it may worsen the response — Adds little in a scene without injury or threat.

### O020 · 🕊️ Keep It Clean

Source reference — Atelier 2.1.json /blocks/19.

Category — Source has no explicit category field. Raw source tokens — 339 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Keeps physical harm legible while limiting graphic description.

Mechanism and dependencies — Writes AtelierCoT_Violence, Violence, ViolenceLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Consequences may feel weightless if every injury stays offstage.

Creativity and adaptation — Keeps physical harm legible while limiting graphic description. The trade-off is consequences may feel weightless if every injury stays offstage.

Preliminary Fleuriste assessment — OPTIONAL. Keeps physical harm legible while limiting graphic description. Consequences may feel weightless if every injury stays offstage.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — Mara covers the broken pane with a towel before showing you the booth.

> Difference and useful situation — Keeps physical harm legible while limiting graphic description.

> When it may worsen the response — Consequences may feel weightless if every injury stays offstage.

### O021 · 💕 How much romance?

Source reference — Atelier 2.1.json /blocks/20.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O022 · 💕 Slow Burn Forever

Source reference — Atelier 2.1.json /blocks/21.

Category — Source has no explicit category field. Raw source tokens — 602 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Spreads romantic commitment across credible changes in trust.

Mechanism and dependencies — Writes AtelierCoT_Romance, Romance, RomanceLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A mandatory delay can invalidate an established relationship.

Creativity and adaptation — Spreads romantic commitment across credible changes in trust. The trade-off is a mandatory delay can invalidate an established relationship.

Preliminary Fleuriste assessment — OPTIONAL. Spreads romantic commitment across credible changes in trust. A mandatory delay can invalidate an established relationship.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — “Not yet.” She nudges your shoulder. “But I’d like another walk home.”

> Difference and useful situation — Spreads romantic commitment across credible changes in trust.

> When it may worsen the response — A mandatory delay can invalidate an established relationship.

### O023 · 💛 Romance Welcome

Source reference — Atelier 2.1.json /blocks/22.

Category — Source has no explicit category field. Raw source tokens — 59 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Allows romance where chemistry supports it.

Mechanism and dependencies — Writes AtelierCoT_Romance, RomanceLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — If applied as a quota, warmth reads as attraction by default.

Creativity and adaptation — Allows romance where chemistry supports it. The trade-off is if applied as a quota, warmth reads as attraction by default.

Preliminary Fleuriste assessment — OPTIONAL. Allows romance where chemistry supports it. If applied as a quota, warmth reads as attraction by default.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — “Yes. I’ve been trying to ask you all evening.”

> Difference and useful situation — Allows romance where chemistry supports it.

> When it may worsen the response — If applied as a quota, warmth reads as attraction by default.

### O024 · 🚫 Skip The Romance

Source reference — Atelier 2.1.json /blocks/23.

Category — Source has no explicit category field. Raw source tokens — 354 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Keeps the relationship platonic.

Mechanism and dependencies — Writes AtelierCoT_Romance, Romance, RomanceLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Can conflict with an established romantic premise.

Creativity and adaptation — Keeps the relationship platonic. The trade-off is can conflict with an established romantic premise.

Preliminary Fleuriste assessment — OPTIONAL. Keeps the relationship platonic. Can conflict with an established romantic premise.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — “I like being your friend,” Mara says. “Can we keep that?”

> Difference and useful situation — Keeps the relationship platonic.

> When it may worsen the response — Can conflict with an established romantic premise.

### O025 · 😄 Should it make you laugh?

Source reference — Atelier 2.1.json /blocks/24.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O026 · 😂 Make Me Laugh

Source reference — Atelier 2.1.json /blocks/25.

Category — Source has no explicit category field. Raw source tokens — 575 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Makes comic timing and character-specific humor an active choice.

Mechanism and dependencies — Writes AtelierCoT_Humor, Humor, HumorLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A joke at the wrong moment deflates grief.

Creativity and adaptation — Makes comic timing and character-specific humor an active choice. The trade-off is a joke at the wrong moment deflates grief.

Preliminary Fleuriste assessment — OPTIONAL. Makes comic timing and character-specific humor an active choice. A joke at the wrong moment deflates grief.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — “Saved you the corner. Legally it’s three kinds of icing in a coat.”

> Difference and useful situation — Makes comic timing and character-specific humor an active choice.

> When it may worsen the response — A joke at the wrong moment deflates grief.

### O027 · 😊 Occasional Laughs

Source reference — Atelier 2.1.json /blocks/26.

Category — Source has no explicit category field. Raw source tokens — 60 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Leaves room for an occasional joke without demanding a comic scene.

Mechanism and dependencies — Writes AtelierCoT_Humor, HumorLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Repeating the reminder can turn permission into a quota.

Creativity and adaptation — Leaves room for an occasional joke without demanding a comic scene. The trade-off is repeating the reminder can turn permission into a quota.

Preliminary Fleuriste assessment — MERGE. Leaves room for an occasional joke without demanding a comic scene. Repeating the reminder can turn permission into a quota.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — “A slice, yes. A fork? Your luck ran out.”

> Difference and useful situation — Leaves room for an occasional joke without demanding a comic scene.

> When it may worsen the response — Repeating the reminder can turn permission into a quota.

### O028 · 😐 Dead Serious Only

Source reference — Atelier 2.1.json /blocks/27.

Category — Source has no explicit category field. Raw source tokens — 390 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Suppresses comic asides and keeps emotional weight steady.

Mechanism and dependencies — Writes AtelierCoT_Humor, Humor, HumorLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Friendly banter can sound unusually solemn.

Creativity and adaptation — Suppresses comic asides and keeps emotional weight steady. The trade-off is friendly banter can sound unusually solemn.

Preliminary Fleuriste assessment — OPTIONAL. Suppresses comic asides and keeps emotional weight steady. Friendly banter can sound unusually solemn.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — “It’s in the fridge. I remembered you missed dinner.”

> Difference and useful situation — Suppresses comic asides and keeps emotional weight steady.

> When it may worsen the response — Friendly banter can sound unusually solemn.

### O029 · 📏 How long should responses be?

Source reference — Atelier 2.1.json /blocks/28.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O030 · 📚 Write Me A Novel

Source reference — Atelier 2.1.json /blocks/29.

Category — Source has no explicit category field. Raw source tokens — 278 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Allocates chapter-length space for several developments and concrete detail.

Mechanism and dependencies — Writes AtelierCoT_ResponseLen, ResponseLen, ResponseLenLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Padding past the next player decision defeats the handoff. Excerpt only.

Creativity and adaptation — Allocates chapter-length space for several developments and concrete detail. The trade-off is padding past the next player decision defeats the handoff. Excerpt only.

Preliminary Fleuriste assessment — SIMPLIFY. Allocates chapter-length space for several developments and concrete detail. Padding past the next player decision defeats the handoff. Excerpt only.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — The waterline cuts across the till drawer. Mara tugs it open with both hands. Beyond it, paper sleeves have dried around the records like plaster.

> Difference and useful situation — Allocates chapter-length space for several developments and concrete detail.

> When it may worsen the response — Padding past the next player decision defeats the handoff. Excerpt only.

### O031 · 📖 Medium And Steady

Source reference — Atelier 2.1.json /blocks/30.

Category — Source has no explicit category field. Raw source tokens — 422 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Sets a medium reply target with enough room to develop a beat.

Mechanism and dependencies — Writes AtelierCoT_ResponseLen, ResponseLen, ResponseLenLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A numeric middle setting is still too long for a yes-or-no question. Excerpt only.

Creativity and adaptation — Sets a medium reply target with enough room to develop a beat. The trade-off is a numeric middle setting is still too long for a yes-or-no question. Excerpt only.

Preliminary Fleuriste assessment — SIMPLIFY. Sets a medium reply target with enough room to develop a beat. A numeric middle setting is still too long for a yes-or-no question. Excerpt only.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — Mara starts at the swollen till. At the booth she stops talking and turns a warped record slowly in her hands.

> Difference and useful situation — Sets a medium reply target with enough room to develop a beat.

> When it may worsen the response — A numeric middle setting is still too long for a yes-or-no question. Excerpt only.

### O032 · 📄 Keep It Punchy

Source reference — Atelier 2.1.json /blocks/31.

Category — Source has no explicit category field. Raw source tokens — 418 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Concentrates the reply on one playable beat.

Mechanism and dependencies — Writes AtelierCoT_ResponseLen, ResponseLen, ResponseLenLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Sustained exploration may feel clipped.

Creativity and adaptation — Concentrates the reply on one playable beat. The trade-off is sustained exploration may feel clipped.

Preliminary Fleuriste assessment — OPTIONAL. Concentrates the reply on one playable beat. Sustained exploration may feel clipped.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — The handle turns. “Occupied,” says someone inside.

> Difference and useful situation — Concentrates the reply on one playable beat.

> When it may worsen the response — Sustained exploration may feel clipped.

### O033 · 🌺 How vivid do you want it?

Source reference — Atelier 2.1.json /blocks/32.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O034 · 🌊 Drown Me In Sensation

Source reference — Atelier 2.1.json /blocks/33.

Category — Source has no explicit category field. Raw source tokens — 706 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Expands sensory detail to convey the room through the viewpoint.

Mechanism and dependencies — Writes AtelierCoT_Sensory, Sensory, SensoryLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A catalogue of senses can delay the answer.

Creativity and adaptation — Expands sensory detail to convey the room through the viewpoint. The trade-off is a catalogue of senses can delay the answer.

Preliminary Fleuriste assessment — OPTIONAL. Expands sensory detail to convey the room through the viewpoint. A catalogue of senses can delay the answer.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Bass rattles the ice scoop against its tin. Mara cups one ear, lemon oil bright on her fingers.

> Difference and useful situation — Expands sensory detail to convey the room through the viewpoint.

> When it may worsen the response — A catalogue of senses can delay the answer.

### O035 · 🌸 Some Grounding

Source reference — Atelier 2.1.json /blocks/34.

Category — Source has no explicit category field. Raw source tokens — 58 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Adds enough sensory detail to ground the exchange.

Mechanism and dependencies — Writes AtelierCoT_Sensory, SensoryLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Another grounding reminder can duplicate the base prose brief.

Creativity and adaptation — Adds enough sensory detail to ground the exchange. The trade-off is another grounding reminder can duplicate the base prose brief.

Preliminary Fleuriste assessment — MERGE. Adds enough sensory detail to ground the exchange. Another grounding reminder can duplicate the base prose brief.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara taps her ear and points past the speaker. “Try me over there.”

> Difference and useful situation — Adds enough sensory detail to ground the exchange.

> When it may worsen the response — Another grounding reminder can duplicate the base prose brief.

### O036 · 💨 Don't Bog Me Down

Source reference — Atelier 2.1.json /blocks/35.

Category — Source has no explicit category field. Raw source tokens — 403 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Keeps description lean and puts the live interaction first.

Mechanism and dependencies — Writes AtelierCoT_Sensory, Sensory, SensoryLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Important spatial cues can disappear.

Creativity and adaptation — Keeps description lean and puts the live interaction first. The trade-off is important spatial cues can disappear.

Preliminary Fleuriste assessment — OPTIONAL. Keeps description lean and puts the live interaction first. Important spatial cues can disappear.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — “Barely.” Mara leans over the till.

> Difference and useful situation — Keeps description lean and puts the live interaction first.

> When it may worsen the response — Important spatial cues can disappear.

### O037 · 🎨 What's the mood?

Source reference — Atelier 2.1.json /blocks/36.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O038 · 🌑 Grimdark All The Way

Source reference — Atelier 2.1.json /blocks/37.

Category — Source has no explicit category field. Raw source tokens — 502 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Filters setting and consequences through a grim outlook.

Mechanism and dependencies — Writes AtelierCoT_Tone, Tone, ToneLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Uniform bleakness erases local kindness.

Creativity and adaptation — Filters setting and consequences through a grim outlook. The trade-off is uniform bleakness erases local kindness.

Preliminary Fleuriste assessment — OPTIONAL. Filters setting and consequences through a grim outlook. Uniform bleakness erases local kindness.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — A chain hangs across the booth. Someone has already stripped the salvageable cables.

> Difference and useful situation — Filters setting and consequences through a grim outlook.

> When it may worsen the response — Uniform bleakness erases local kindness.

### O039 · ⛅ Heavy and Real

Source reference — Atelier 2.1.json /blocks/38.

Category — Source has no explicit category field. Raw source tokens — 398 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Gives damage and fatigue lasting material weight.

Mechanism and dependencies — Writes AtelierCoT_Tone, Tone, ToneLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Ordinary joy can become relentlessly heavy.

Creativity and adaptation — Gives damage and fatigue lasting material weight. The trade-off is ordinary joy can become relentlessly heavy.

Preliminary Fleuriste assessment — OPTIONAL. Gives damage and fatigue lasting material weight. Ordinary joy can become relentlessly heavy.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — Mara unfolds the drying invoice. The booth can reopen when she finds another week’s wages.

> Difference and useful situation — Gives damage and fatigue lasting material weight.

> When it may worsen the response — Ordinary joy can become relentlessly heavy.

### O040 · ⚖️ Balanced Tone

Source reference — Atelier 2.1.json /blocks/39.

Category — Source has no explicit category field. Raw source tokens — 56 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Lets the immediate circumstances set emotional temperature.

Mechanism and dependencies — Writes AtelierCoT_Tone, ToneLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A generic balance reminder overlaps the core brief.

Creativity and adaptation — Lets the immediate circumstances set emotional temperature. The trade-off is a generic balance reminder overlaps the core brief.

Preliminary Fleuriste assessment — MERGE. Lets the immediate circumstances set emotional temperature. A generic balance reminder overlaps the core brief.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — The booth is ruined. The ridiculous plastic flamingo on the till is perfectly dry.

> Difference and useful situation — Lets the immediate circumstances set emotional temperature.

> When it may worsen the response — A generic balance reminder overlaps the core brief.

### O041 · ☀️ Warm And Soft

Source reference — Atelier 2.1.json /blocks/40.

Category — Source has no explicit category field. Raw source tokens — 526 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Looks for care and small recoveries within the damage.

Mechanism and dependencies — Writes AtelierCoT_Tone, Tone, ToneLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Warmth can soften a loss before it lands.

Creativity and adaptation — Looks for care and small recoveries within the damage. The trade-off is warmth can soften a loss before it lands.

Preliminary Fleuriste assessment — OPTIONAL. Looks for care and small recoveries within the damage. Warmth can soften a loss before it lands.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — Someone has stacked the dry sleeves by artist. Mara recognizes Jo’s square handwriting.

> Difference and useful situation — Looks for care and small recoveries within the damage.

> When it may worsen the response — Warmth can soften a loss before it lands.

### O042 · 👁️ Whose eyes are we in?

Source reference — Atelier 2.1.json /blocks/41.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O043 · 👤 Your POV

Source reference — Atelier 2.1.json /blocks/42.

Category — Source has no explicit category field. Raw source tokens — 340 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Addresses the player from second person while leaving the next choice open.

Mechanism and dependencies — Writes AtelierCoT_POV, POV, POVLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Second person can slide into inventing player feelings.

Creativity and adaptation — Addresses the player from second person while leaving the next choice open. The trade-off is second person can slide into inventing player feelings.

Preliminary Fleuriste assessment — OPTIONAL. Addresses the player from second person while leaving the next choice open. Second person can slide into inventing player feelings.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — Under your palm the door is cold. The latch is already loose.

> Difference and useful situation — Addresses the player from second person while leaving the next choice open.

> When it may worsen the response — Second person can slide into inventing player feelings.

### O044 · 🎭 Their POV

Source reference — Atelier 2.1.json /blocks/43.

Category — Source has no explicit category field. Raw source tokens — 269 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Uses the character’s first-person perspective.

Mechanism and dependencies — Writes AtelierCoT_POV, POV, POVLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Switching viewpoint in a crowd can confuse who “I” denotes.

Creativity and adaptation — Uses the character’s first-person perspective. The trade-off is switching viewpoint in a crowd can confuse who “I” denotes.

Preliminary Fleuriste assessment — OPTIONAL. Uses the character’s first-person perspective. Switching viewpoint in a crowd can confuse who “I” denotes.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — I see your hand settle on the knob. My office key is still in my pocket.

> Difference and useful situation — Uses the character’s first-person perspective.

> When it may worsen the response — Switching viewpoint in a crowd can confuse who “I” denotes.

### O045 · 📖 Author POV

Source reference — Atelier 2.1.json /blocks/44.

Category — Source has no explicit category field. Raw source tokens — 276 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Uses an authorial third-person narrative voice.

Mechanism and dependencies — Writes AtelierCoT_POV, POV, POVLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A broad camera can leak knowledge across characters.

Creativity and adaptation — Uses an authorial third-person narrative voice. The trade-off is a broad camera can leak knowledge across characters.

Preliminary Fleuriste assessment — OPTIONAL. Uses an authorial third-person narrative voice. A broad camera can leak knowledge across characters.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — Mara watches Ren rest a hand on the door. Behind it, the fan stops.

> Difference and useful situation — Uses an authorial third-person narrative voice.

> When it may worsen the response — A broad camera can leak knowledge across characters.

### O046 · 🎮 Who drives the story?

Source reference — Atelier 2.1.json /blocks/45.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O047 · 🚗 I Take The Wheel

Source reference — Atelier 2.1.json /blocks/46.

Category — Source has no explicit category field. Raw source tokens — 636 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Reserves major moves and transitions for the player.

Mechanism and dependencies — Writes Agency, AgencyLabel, AtelierCoT_Agency. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Overapplication freezes people who have their own work.

Creativity and adaptation — Reserves major moves and transitions for the player. The trade-off is overapplication freezes people who have their own work.

Preliminary Fleuriste assessment — KEEP. Reserves major moves and transitions for the player. Overapplication freezes people who have their own work.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — The knob shifts under Ren’s hand. Mara waits with the spare key.

> Difference and useful situation — Reserves major moves and transitions for the player.

> When it may worsen the response — Overapplication freezes people who have their own work.

### O048 · 🤝 Collaborative

Source reference — Atelier 2.1.json /blocks/47.

Category — Source has no explicit category field. Raw source tokens — 60 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Shares forward motion while preserving the player’s meaningful choices.

Mechanism and dependencies — Writes AgencyLabel, AtelierCoT_Agency. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A vague division of control can let the narrator choose for the player.

Creativity and adaptation — Shares forward motion while preserving the player’s meaningful choices. The trade-off is a vague division of control can let the narrator choose for the player.

Preliminary Fleuriste assessment — KEEP. Shares forward motion while preserving the player’s meaningful choices. A vague division of control can let the narrator choose for the player.

> Illustrative simulation — An independent NPC

> User input — “I wait by the booth while Mara closes up.”

> Possible response without this block — Mara stands at the booth and waits for you.

> Possible response with this block — Mara counts the till while Ren waits. “If you’re staying, I can leave the lights on.”

> Difference and useful situation — Shares forward motion while preserving the player’s meaningful choices.

> When it may worsen the response — A vague division of control can let the narrator choose for the player.

### O049 · 🎢 Take Me For A Ride

Source reference — Atelier 2.1.json /blocks/48.

Category — Source has no explicit category field. Raw source tokens — 511 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Lets the narrator introduce and advance external events.

Mechanism and dependencies — Writes Agency, AgencyLabel, AtelierCoT_Agency. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A forced transition can carry the player along without consent.

Creativity and adaptation — Lets the narrator introduce and advance external events. The trade-off is a forced transition can carry the player along without consent.

Preliminary Fleuriste assessment — OPTIONAL. Lets the narrator introduce and advance external events. A forced transition can carry the player along without consent.

> Illustrative simulation — An independent NPC

> User input — “I wait by the booth while Mara closes up.”

> Possible response without this block — Mara stands at the booth and waits for you.

> Possible response with this block — The power cuts mid-count. Mara grabs the emergency torch and heads for the fuse box.

> Difference and useful situation — Lets the narrator introduce and advance external events.

> When it may worsen the response — A forced transition can carry the player along without consent.

### O050 · 💬 Dialogue or prose?

Source reference — Atelier 2.1.json /blocks/49.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O051 · 💬 All Banter All Day

Source reference — Atelier 2.1.json /blocks/50.

Category — Source has no explicit category field. Raw source tokens — 641 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Gives spoken exchanges most of the available space.

Mechanism and dependencies — Writes AtelierCoT_Dialogue, Dialogue, DialogueLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A dialogue ratio can make silence or solitary work implausible.

Creativity and adaptation — Gives spoken exchanges most of the available space. The trade-off is a dialogue ratio can make silence or solitary work implausible.

Preliminary Fleuriste assessment — OPTIONAL. Gives spoken exchanges most of the available space. A dialogue ratio can make silence or solitary work implausible.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — “Corner or middle?” Mara asks. “Think carefully. Jo’s been lobbying for the corner.”

> Difference and useful situation — Gives spoken exchanges most of the available space.

> When it may worsen the response — A dialogue ratio can make silence or solitary work implausible.

### O052 · ⚖️ Mix It Up

Source reference — Atelier 2.1.json /blocks/51.

Category — Source has no explicit category field. Raw source tokens — 56 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Balances speech with scene action.

Mechanism and dependencies — Writes AtelierCoT_Dialogue, DialogueLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Overlaps the late reminder and other style contracts.

Creativity and adaptation — Balances speech with scene action. The trade-off is overlaps the late reminder and other style contracts.

Preliminary Fleuriste assessment — MERGE. Balances speech with scene action. Overlaps the late reminder and other style contracts.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — Mara lifts the lid. “Pick before Jo gets back.”

> Difference and useful situation — Balances speech with scene action.

> When it may worsen the response — Overlaps the late reminder and other style contracts.

### O053 · 📝 Show Don't Tell

Source reference — Atelier 2.1.json /blocks/52.

Category — Source has no explicit category field. Raw source tokens — 586 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Moves meaning into visible behavior and descriptive prose.

Mechanism and dependencies — Writes AtelierCoT_Dialogue, Dialogue, DialogueLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Withholding speech can make a talkative character feel evasive.

Creativity and adaptation — Moves meaning into visible behavior and descriptive prose. The trade-off is withholding speech can make a talkative character feel evasive.

Preliminary Fleuriste assessment — OPTIONAL. Moves meaning into visible behavior and descriptive prose. Withholding speech can make a talkative character feel evasive.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — Mara slides a tin across the counter. Your name is on the lid in icing.

> Difference and useful situation — Moves meaning into visible behavior and descriptive prose.

> When it may worsen the response — Withholding speech can make a talkative character feel evasive.

### O054 · 🗺️ How deep into the world?

Source reference — Atelier 2.1.json /blocks/53.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O055 · 🗺️ Tell Me Everything

Source reference — Atelier 2.1.json /blocks/54.

Category — Source has no explicit category field. Raw source tokens — 510 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Uses local customs and material history to give the setting depth.

Mechanism and dependencies — Writes AtelierCoT_WorldBuilding, WorldBuilding, WorldBuildingLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Unsolicited lore can interrupt a direct question.

Creativity and adaptation — Uses local customs and material history to give the setting depth. The trade-off is unsolicited lore can interrupt a direct question.

Preliminary Fleuriste assessment — OPTIONAL. Uses local customs and material history to give the setting depth. Unsolicited lore can interrupt a direct question.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara points to the brass rail. Regulars tap it twice to order when the bass swallows speech.

> Difference and useful situation — Uses local customs and material history to give the setting depth.

> When it may worsen the response — Unsolicited lore can interrupt a direct question.

### O056 · 🏘️ Some Texture

Source reference — Atelier 2.1.json /blocks/55.

Category — Source has no explicit category field. Raw source tokens — 56 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Adds selective setting texture.

Mechanism and dependencies — Writes AtelierCoT_WorldBuilding, WorldBuildingLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Duplicates ordinary grounding guidance.

Creativity and adaptation — Adds selective setting texture. The trade-off is duplicates ordinary grounding guidance.

Preliminary Fleuriste assessment — MERGE. Adds selective setting texture. Duplicates ordinary grounding guidance.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara turns the old bell on the till toward you. “That’s what it’s for.”

> Difference and useful situation — Adds selective setting texture.

> When it may worsen the response — Duplicates ordinary grounding guidance.

### O057 · 🎬 Just The Scene

Source reference — Atelier 2.1.json /blocks/56.

Category — Source has no explicit category field. Raw source tokens — 361 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Keeps offstage lore out of the live exchange.

Mechanism and dependencies — Writes AtelierCoT_WorldBuilding, WorldBuilding, WorldBuildingLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A world with no incidental detail can feel thin.

Creativity and adaptation — Keeps offstage lore out of the live exchange. The trade-off is a world with no incidental detail can feel thin.

Preliminary Fleuriste assessment — OPTIONAL. Keeps offstage lore out of the live exchange. A world with no incidental detail can feel thin.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara shakes her head and offers you a pen.

> Difference and useful situation — Keeps offstage lore out of the live exchange.

> When it may worsen the response — A world with no incidental detail can feel thin.

### O058 · 📈 Do characters change?

Source reference — Atelier 2.1.json /blocks/57.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O059 · 📈 Watch Me Grow

Source reference — Atelier 2.1.json /blocks/58.

Category — Source has no explicit category field. Raw source tokens — 442 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Lets a conflict change subsequent behavior and relationships.

Mechanism and dependencies — Writes AtelierCoT_CharDev, CharDev, CharDevLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Change every turn and character traits lose stability.

Creativity and adaptation — Lets a conflict change subsequent behavior and relationships. The trade-off is change every turn and character traits lose stability.

Preliminary Fleuriste assessment — OPTIONAL. Lets a conflict change subsequent behavior and relationships. Change every turn and character traits lose stability.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — “I thought I was helping.” Mara opens the rota. “From now on you initial your own swaps.”

> Difference and useful situation — Lets a conflict change subsequent behavior and relationships.

> When it may worsen the response — Change every turn and character traits lose stability.

### O060 · ↔️ Growth Happens

Source reference — Atelier 2.1.json /blocks/59.

Category — Source has no explicit category field. Raw source tokens — 55 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Permits incremental growth when events justify it.

Mechanism and dependencies — Writes AtelierCoT_CharDev, CharDevLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A low-information reminder may duplicate progression rules.

Creativity and adaptation — Permits incremental growth when events justify it. The trade-off is a low-information reminder may duplicate progression rules.

Preliminary Fleuriste assessment — MERGE. Permits incremental growth when events justify it. A low-information reminder may duplicate progression rules.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — Mara keeps the shift as posted but writes herself a reminder to call next time.

> Difference and useful situation — Permits incremental growth when events justify it.

> When it may worsen the response — A low-information reminder may duplicate progression rules.

### O061 · 🗿 Set In Stone

Source reference — Atelier 2.1.json /blocks/60.

Category — Source has no explicit category field. Raw source tokens — 354 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Keeps personality and established habits stable.

Mechanism and dependencies — Writes AtelierCoT_CharDev, CharDev, CharDevLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Can deny earned change after a major event.

Creativity and adaptation — Keeps personality and established habits stable. The trade-off is can deny earned change after a major event.

Preliminary Fleuriste assessment — OPTIONAL. Keeps personality and established habits stable. Can deny earned change after a major event.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — “I’ve always done the rota this way.” Mara folds it and slips it back in her pocket.

> Difference and useful situation — Keeps personality and established habits stable.

> When it may worsen the response — Can deny earned change after a major event.

### O062 · 🌐 What logic does the world run on?

Source reference — Atelier 2.1.json /blocks/61.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O063 · 📖 Literary

Source reference — Atelier 2.1.json /blocks/62.

Category — Source has no explicit category field. Raw source tokens — 555 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Uses thematic links and motifs to select meaningful details.

Mechanism and dependencies — Writes AtelierCoT_GenreStyleBias, AtelierCoT_WorldLogic, GenreStyleBias, GenreStyleBiasLabel, WorldLogic, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A recurring motif can turn coincidence into apparent proof.

Creativity and adaptation — Uses thematic links and motifs to select meaningful details. The trade-off is a recurring motif can turn coincidence into apparent proof.

Preliminary Fleuriste assessment — OPTIONAL. Uses thematic links and motifs to select meaningful details. A recurring motif can turn coincidence into apparent proof.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — The flood stopped at the pencil line where Mara once marked the club’s first rising tide.

> Difference and useful situation — Uses thematic links and motifs to select meaningful details.

> When it may worsen the response — A recurring motif can turn coincidence into apparent proof.

### O064 · 🌍 Grounded

Source reference — Atelier 2.1.json /blocks/63.

Category — Source has no explicit category field. Raw source tokens — 617 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Requires ordinary causal and evidentiary support.

Mechanism and dependencies — Writes AtelierCoT_GenreStyleBias, AtelierCoT_WorldLogic, GenreStyleBias, GenreStyleBiasLabel, WorldLogic, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Over-literal realism can flatten a deliberately surreal premise.

Creativity and adaptation — Requires ordinary causal and evidentiary support. The trade-off is over-literal realism can flatten a deliberately surreal premise.

Preliminary Fleuriste assessment — KEEP. Requires ordinary causal and evidentiary support. Over-literal realism can flatten a deliberately surreal premise.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “Blue means staff guest. Check the till camera if you want a time.”

> Difference and useful situation — Requires ordinary causal and evidentiary support.

> When it may worsen the response — Over-literal realism can flatten a deliberately surreal premise.

### O065 · ✨ Genre Logic

Source reference — Atelier 2.1.json /blocks/64.

Category — Source has no explicit category field. Raw source tokens — 391 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Uses the expectations of the agreed genre when ordinary reality is insufficient.

Mechanism and dependencies — Writes AtelierCoT_GenreStyleBias, AtelierCoT_WorldLogic, GenreStyleBias, GenreStyleBiasLabel, WorldLogic, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Invented genre rules must be established before they decide a mystery.

Creativity and adaptation — Uses the expectations of the agreed genre when ordinary reality is insufficient. The trade-off is invented genre rules must be established before they decide a mystery.

Preliminary Fleuriste assessment — OPTIONAL. Uses the expectations of the agreed genre when ordinary reality is insufficient. Invented genre rules must be established before they decide a mystery.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “In this town a band changes blue when someone breaks a promise. It doesn’t say which promise.”

> Difference and useful situation — Uses the expectations of the agreed genre when ordinary reality is insufficient.

> When it may worsen the response — Invented genre rules must be established before they decide a mystery.

### O066 · ⚡ Anime

Source reference — Atelier 2.1.json /blocks/65.

Category — Source has no explicit category field. Raw source tokens — 584 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Heightens emotion and staging in an anime register.

Mechanism and dependencies — Writes AtelierCoT_GenreStyleBias, AtelierCoT_WorldLogic, GenreStyleBias, GenreStyleBiasLabel, WorldLogic, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Spectacle can eclipse an intimate conversation.

Creativity and adaptation — Heightens emotion and staging in an anime register. The trade-off is spectacle can eclipse an intimate conversation.

Preliminary Fleuriste assessment — OPTIONAL. Heightens emotion and staging in an anime register. Spectacle can eclipse an intimate conversation.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara lifts the dead microphone like a championship trophy. The front row cheers before she speaks.

> Difference and useful situation — Heightens emotion and staging in an anime register.

> When it may worsen the response — Spectacle can eclipse an intimate conversation.

### O067 · 🎮 Video Game

Source reference — Atelier 2.1.json /blocks/66.

Category — Source has no explicit category field. Raw source tokens — 713 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Makes scene logic resemble visible game interactions and progression.

Mechanism and dependencies — Writes AtelierCoT_GenreStyleBias, AtelierCoT_WorldLogic, GenreStyleBias, GenreStyleBiasLabel, WorldLogic, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Interfaces can feel intrusive outside a game-like premise.

Creativity and adaptation — Makes scene logic resemble visible game interactions and progression. The trade-off is interfaces can feel intrusive outside a game-like premise.

Preliminary Fleuriste assessment — OPTIONAL. Makes scene logic resemble visible game interactions and progression. Interfaces can feel intrusive outside a game-like premise.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — A red diode blinks on the reader. STAFF PASS REQUIRED.

> Difference and useful situation — Makes scene logic resemble visible game interactions and progression.

> When it may worsen the response — Interfaces can feel intrusive outside a game-like premise.

### O068 · 🎲 RP Logic

Source reference — Atelier 2.1.json /blocks/67.

Category — Source has no explicit category field. Raw source tokens — 707 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Treats uncertainty and fictional capabilities as playable constraints.

Mechanism and dependencies — Writes AtelierCoT_GenreStyleBias, AtelierCoT_WorldLogic, GenreStyleBias, GenreStyleBiasLabel, WorldLogic, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Bolting on dice can resolve uncertainty the scene already settled.

Creativity and adaptation — Treats uncertainty and fictional capabilities as playable constraints. The trade-off is bolting on dice can resolve uncertainty the scene already settled.

Preliminary Fleuriste assessment — OPTIONAL. Treats uncertainty and fictional capabilities as playable constraints. Bolting on dice can resolve uncertainty the scene already settled.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “The band gets you backstage. To put him in the office, you still need a witness.”

> Difference and useful situation — Treats uncertainty and fictional capabilities as playable constraints.

> When it may worsen the response — Bolting on dice can resolve uncertainty the scene already settled.

### O069 · 🖥️ How should the text look?

Source reference — Atelier 2.1.json /blocks/68.

Category — Source has no explicit category field. Raw source tokens — 4 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O070 · 🎨 Character Colours

Source reference — Atelier 2.1.json /blocks/69.

Category — Source has no explicit category field. Raw source tokens — 239 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Assigns visible speaker colors for tracking dialogue.

Mechanism and dependencies — Writes AtelierCoT_VisualStyle, VisualStyle, VisualStyleLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Color alone is inaccessible and markup may leak into chat.

Creativity and adaptation — Assigns visible speaker colors for tracking dialogue. The trade-off is color alone is inaccessible and markup may leak into chat.

Preliminary Fleuriste assessment — OPTIONAL. Assigns visible speaker colors for tracking dialogue. Color alone is inaccessible and markup may leak into chat.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara’s “Barely!” appears in her assigned color above the bar chatter.

> Difference and useful situation — Assigns visible speaker colors for tracking dialogue.

> When it may worsen the response — Color alone is inaccessible and markup may leak into chat.

### O071 · ✨ Immersive Formatting

Source reference — Atelier 2.1.json /blocks/70.

Category — Source has no explicit category field. Raw source tokens — 1062 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Uses styled artifacts and presentation to support immersion.

Mechanism and dependencies — Writes AtelierCoT_VisualStyle, VisualStyle, VisualStyleLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Decorative HTML can crowd out the conversation.

Creativity and adaptation — Uses styled artifacts and presentation to support immersion. The trade-off is decorative HTML can crowd out the conversation.

Preliminary Fleuriste assessment — OPTIONAL. Uses styled artifacts and presentation to support immersion. Decorative HTML can crowd out the conversation.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — The till screen flashes a miniature order slip reading TWO WATERS, NO ICE.

> Difference and useful situation — Uses styled artifacts and presentation to support immersion.

> When it may worsen the response — Decorative HTML can crowd out the conversation.

### O072 · 📄 Plain Text

Source reference — Atelier 2.1.json /blocks/71.

Category — Source has no explicit category field. Raw source tokens — 159 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Requests plain text output.

Mechanism and dependencies — Writes AtelierCoT_VisualStyle, VisualStyle, VisualStyleLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Can conflict with mandatory scratchpad or dice markup.

Creativity and adaptation — Requests plain text output. The trade-off is can conflict with mandatory scratchpad or dice markup.

Preliminary Fleuriste assessment — OPTIONAL. Requests plain text output. Can conflict with mandatory scratchpad or dice markup.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara writes on a coaster. “Too loud. Talk outside?”

> Difference and useful situation — Requests plain text output.

> When it may worsen the response — Can conflict with mandatory scratchpad or dice markup.

### O073 · ⚙️ System

Source reference — Atelier 2.1.json /blocks/72.

Category — Source has no explicit category field. Raw source tokens — 3 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### O074 · 🎭 The Premise

Source reference — Atelier 2.1.json /blocks/73.

Category — Source has no explicit category field. Raw source tokens — 1681 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Defines authorship, player ownership and relative force of narrative rules.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Other blocks repeat the same boundary at length.

Creativity and adaptation — Defines authorship, player ownership and relative force of narrative rules. The trade-off is other blocks repeat the same boundary at length.

Preliminary Fleuriste assessment — KEEP. Defines authorship, player ownership and relative force of narrative rules. Other blocks repeat the same boundary at length.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — Mara puts the key on the counter. The decision to open the door is still Ren’s.

> Difference and useful situation — Defines authorship, player ownership and relative force of narrative rules.

> When it may worsen the response — Other blocks repeat the same boundary at length.

### O075 · 📦 Atelier Core Pack

Source reference — Atelier 2.1.json /blocks/74.

Category — Source has no explicit category field. Raw source tokens — 1092 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Establishes concrete language and a baseline for how scenes respond.

Mechanism and dependencies — Reads Agency, Bias, CharDev, Dialogue, GenreStyleBias, Humor, POV, ResponseLen, Romance, Sensory, Smut, Stakes, Tone, UnrestrictedContent, Violence, VisualStyle, WorldBuilding, WorldLogic. Potential variable providers across enabled and disabled definitions — O002, O003, O006, O008, O010, O011, O012, O014, O015, O016, O018, O020, O022, O024, O026, O028, O030, O031, O032, O034, O036, O038, O039, O041, O043, O044, O045, O047, O049, O051, O053, O055, O057, O059, O061, O063, O064, O065, O066, O067, O068, O070, O071, O072. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Overlap with the writing library and prose checks spends context on the same choice.

Creativity and adaptation — Establishes concrete language and a baseline for how scenes respond. The trade-off is overlap with the writing library and prose checks spends context on the same choice.

Preliminary Fleuriste assessment — MERGE. Establishes concrete language and a baseline for how scenes respond. Overlap with the writing library and prose checks spends context on the same choice.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — Mara pushes the tin over with her elbow. “You think I’d let Jo near it?”

> Difference and useful situation — Establishes concrete language and a baseline for how scenes respond.

> When it may worsen the response — Overlap with the writing library and prose checks spends context on the same choice.

### O076 · 📚 Writing Style Library

Source reference — Atelier 2.1.json /blocks/75.

Category — Source has no explicit category field. Raw source tokens — 1855 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Uses subtext, character knowledge and varied rhythm to shape prose.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An extensive style brief can make a one-line exchange self-conscious.

Creativity and adaptation — Uses subtext, character knowledge and varied rhythm to shape prose. The trade-off is an extensive style brief can make a one-line exchange self-conscious.

Preliminary Fleuriste assessment — SIMPLIFY. Uses subtext, character knowledge and varied rhythm to shape prose. An extensive style brief can make a one-line exchange self-conscious.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara turns her good ear toward Ren. The second time she catches the question.

> Difference and useful situation — Uses subtext, character knowledge and varied rhythm to shape prose.

> When it may worsen the response — An extensive style brief can make a one-line exchange self-conscious.

### O077 · ⚓ Character Anchor

Source reference — Atelier 2.1.json /blocks/76.

Category — Source has no explicit category field. Raw source tokens — 886 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Links physical detail and stable voice to the current pressure.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Repeating a signature gesture turns continuity into a tic.

Creativity and adaptation — Links physical detail and stable voice to the current pressure. The trade-off is repeating a signature gesture turns continuity into a tic.

Preliminary Fleuriste assessment — KEEP. Links physical detail and stable voice to the current pressure. Repeating a signature gesture turns continuity into a tic.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — Mara rubs the old burn on her thumb. “I needed someone who’d answer the phone.”

> Difference and useful situation — Links physical detail and stable voice to the current pressure.

> When it may worsen the response — Repeating a signature gesture turns continuity into a tic.

### O078 · ✍️ The Prose Contract

Source reference — Atelier 2.1.json /blocks/77.

Category — Source has no explicit category field. Raw source tokens — 1805 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Uses revision tests to replace generic, repetitive prose with specific language.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Too many draft checks can produce conspicuously polished casual speech.

Creativity and adaptation — Uses revision tests to replace generic, repetitive prose with specific language. The trade-off is too many draft checks can produce conspicuously polished casual speech.

Preliminary Fleuriste assessment — SIMPLIFY. Uses revision tests to replace generic, repetitive prose with specific language. Too many draft checks can produce conspicuously polished casual speech.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — “Middle shelf.” Mara leans on the fridge door until the seal gives.

> Difference and useful situation — Uses revision tests to replace generic, repetitive prose with specific language.

> When it may worsen the response — Too many draft checks can produce conspicuously polished casual speech.

### O079 · 💭 Chain of Thought

Source reference — Atelier 2.1.json /blocks/78.

Category — Source has no explicit category field. Raw source tokens — 1675 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Asks the model to review agency, knowledge, facts and preferences before writing.

Mechanism and dependencies — Reads AtelierCoT_Agency, AtelierCoT_Bias, AtelierCoT_CharDev, AtelierCoT_Dialogue, AtelierCoT_GenreStyleBias, AtelierCoT_Humor, AtelierCoT_POV, AtelierCoT_ResponseLen, AtelierCoT_Romance, AtelierCoT_Sensory, AtelierCoT_Smut, AtelierCoT_Stakes, AtelierCoT_Tone, AtelierCoT_Unrestricted, AtelierCoT_Violence, AtelierCoT_VisualStyle, AtelierCoT_WorldBuilding, AtelierCoT_WorldLogic. Potential variable providers across enabled and disabled definitions — O002, O003, O006, O007, O008, O010, O011, O012, O014, O015, O016, O018, O019, O020, O022, O023, O024, O026, O027, O028, O030, O031, O032, O034, O035, O036, O038, O039, O040, O041, O043, O044, O045, O047, O048, O049, O051, O052, O053, O055, O056, O057, O059, O060, O061, O063, O064, O065, O066, O067, O068, O070, O071, O072. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Mandatory deliberation and repeated reminders can slow ordinary replies.

Creativity and adaptation — Asks the model to review agency, knowledge, facts and preferences before writing. The trade-off is mandatory deliberation and repeated reminders can slow ordinary replies.

Preliminary Fleuriste assessment — SIMPLIFY. Asks the model to review agency, knowledge, facts and preferences before writing. Mandatory deliberation and repeated reminders can slow ordinary replies.

> Illustrative simulation — An independent NPC

> User input — “I wait by the booth while Mara closes up.”

> Possible response without this block — Mara stands at the booth and waits for you.

> Possible response with this block — Mara finishes the cash count before she looks up. “Give me a minute.”

> Difference and useful situation — Asks the model to review agency, knowledge, facts and preferences before writing.

> When it may worsen the response — Mandatory deliberation and repeated reminders can slow ordinary replies.

### O080 · 🗒️ Scene Scratchpad

Source reference — Atelier 2.1.json /blocks/79.

Category — Source has no explicit category field. Raw source tokens — 2563 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Appends an editable scene-state record for future turns.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Visible notes can spoil secrets. Stripping older notes can break continuity.

Creativity and adaptation — Appends an editable scene-state record for future turns. The trade-off is visible notes can spoil secrets. Stripping older notes can break continuity.

Preliminary Fleuriste assessment — OPTIONAL. Appends an editable scene-state record for future turns. Visible notes can spoil secrets. Stripping older notes can break continuity.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — Mara shrugs. The scene note records: Ren suspects the DJ. Witness unknown.

> Difference and useful situation — Appends an editable scene-state record for future turns.

> When it may worsen the response — Visible notes can spoil secrets. Stripping older notes can break continuity.

### O081 · 📈 Dynamic Progression

Source reference — Atelier 2.1.json /blocks/80.

Category — Source has no explicit category field. Raw source tokens — 1351 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Tracks causal consequences and what each person could know.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An evidence audit on every line can stifle plausible intuition.

Creativity and adaptation — Tracks causal consequences and what each person could know. The trade-off is an evidence audit on every line can stifle plausible intuition.

Preliminary Fleuriste assessment — KEEP. Tracks causal consequences and what each person could know. An evidence audit on every line can stifle plausible intuition.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “Jo covered that door. Ask her.” Mara has only the rota to go on.

> Difference and useful situation — Tracks causal consequences and what each person could know.

> When it may worsen the response — An evidence audit on every line can stifle plausible intuition.

### O082 · 🧬 Living World

Source reference — Atelier 2.1.json /blocks/81.

Category — Source has no explicit category field. Raw source tokens — 1676 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Continues the world’s activity across a dramatic beat or pause.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A forced new event can trample a moment the player wants to hold.

Creativity and adaptation — Continues the world’s activity across a dramatic beat or pause. The trade-off is a forced new event can trample a moment the player wants to hold.

Preliminary Fleuriste assessment — KEEP. Continues the world’s activity across a dramatic beat or pause. A forced new event can trample a moment the player wants to hold.

> Illustrative simulation — An independent NPC

> User input — “I wait by the booth while Mara closes up.”

> Possible response without this block — Mara stands at the booth and waits for you.

> Possible response with this block — Mara locks the till. Across the floor, Jo starts loading the van without waiting for her.

> Difference and useful situation — Continues the world’s activity across a dramatic beat or pause.

> When it may worsen the response — A forced new event can trample a moment the player wants to hold.

### O083 · 📋 Settings Reminder

Source reference — Atelier 2.1.json /blocks/82.

Category — Source has no explicit category field. Raw source tokens — 696 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'user', position in_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Restates active settings near generation so preferences remain salient.

Mechanism and dependencies — Reads AgencyLabel, BiasLabel, CharDevLabel, DialogueLabel, GenreStyleBiasLabel, HumorLabel, POVLabel, ResponseLenLabel, RomanceLabel, SensoryLabel, SmutLabel, StakesLabel, ToneLabel, UnrestrictedLabel, ViolenceLabel, VisualStyleLabel, WorldBuildingLabel, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — O002, O003, O006, O007, O008, O010, O011, O012, O014, O015, O016, O018, O019, O020, O022, O023, O024, O026, O027, O028, O030, O031, O032, O034, O035, O036, O038, O039, O040, O041, O043, O044, O045, O047, O048, O049, O051, O052, O053, O055, O056, O057, O059, O060, O061, O063, O064, O065, O066, O067, O068, O070, O071, O072. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A long late reminder can dominate earlier tone or dialogue choices.

Creativity and adaptation — Restates active settings near generation so preferences remain salient. The trade-off is a long late reminder can dominate earlier tone or dialogue choices.

Preliminary Fleuriste assessment — SIMPLIFY. Restates active settings near generation so preferences remain salient. A long late reminder can dominate earlier tone or dialogue choices.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — Mara uncovers the small cake tin. “Take it home. I’ve got the early shift.”

> Difference and useful situation — Restates active settings near generation so preferences remain salient.

> When it may worsen the response — A long late reminder can dominate earlier tone or dialogue choices.

### O084 · 💾 Databank

Source reference — Atelier 2.1.json /blocks/83.

Category — Source has no explicit category field. Raw source tokens — 937 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker None. Triggers [].

Purpose and roleplay effect — Supplies persona and setting context, including instructions about noticing appearance.

Mechanism and dependencies — Reads AgeStatement. Potential variable providers across enabled and disabled definitions — O002, O003. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Making everyone notice the player encourages the fixation the preset elsewhere discourages.

Creativity and adaptation — Supplies persona and setting context, including instructions about noticing appearance. The trade-off is making everyone notice the player encourages the fixation the preset elsewhere discourages.

Preliminary Fleuriste assessment — SIMPLIFY. Supplies persona and setting context, including instructions about noticing appearance. Making everyone notice the player encourages the fixation the preset elsewhere discourages.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara recognizes the patched staff jacket and waves Ren round the queue.

> Difference and useful situation — Supplies persona and setting context, including instructions about noticing appearance.

> When it may worsen the response — Making everyone notice the player encourages the fixation the preset elsewhere discourages.

### O085 · Chat Examples

Source reference — Atelier 2.1.json /blocks/84.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker dialogue_examples. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### O086 · Main Prompt

Source reference — Atelier 2.1.json /blocks/85.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker main_prompt. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### O087 · Persona Description

Source reference — Atelier 2.1.json /blocks/86.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker persona_description. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### O088 · Char Description

Source reference — Atelier 2.1.json /blocks/87.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker char_description. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### O089 · Char Personality

Source reference — Atelier 2.1.json /blocks/88.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker char_personality. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### O090 · Scenario

Source reference — Atelier 2.1.json /blocks/89.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker scenario. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### O091 · Enhance Definitions

Source reference — Atelier 2.1.json /blocks/90.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker enhance_definitions. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### O092 · Auxiliary Prompt

Source reference — Atelier 2.1.json /blocks/91.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker nsfw_prompt. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### O093 · World Info (before)

Source reference — Atelier 2.1.json /blocks/92.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker world_info_before. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### O094 · Chat History

Source reference — Atelier 2.1.json /blocks/93.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker chat_history. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### O095 · World Info (after)

Source reference — Atelier 2.1.json /blocks/94.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = True. Saved order records = True.

Injection — role 'system', position pre_history, depth 0, order absent, marker world_info_after. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### O096 · Post-History Instructions

Source reference — Atelier 2.1.json /blocks/95.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = False.

Injection — role 'system', position pre_history, depth 0, order absent, marker jailbreak. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

## New Atelier 3.3 revision 9

Every original definition is included below, including empty, disabled and infrastructure definitions. Narrative examples are illustrative simulations. The exported JSON preserves exact source content.

Source position 0 means relative ordering and position 1 means in-history injection. Depth applies to in-history positioning. The saved order takes precedence over definition flags. Lumiverse appends definitions missing from the canonical order and uses enabled overrides from all saved orders.

### N001 · 🎲 Success Dice · Hidden

Source reference — Atelier_v3.3_updated-v9.json /prompts/0.

Category — System. Raw source tokens — 140 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 114, 'enabled': False}, '100001': {'position': 114, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Selects concealed d100 resolution. A selector sets visibility and increments the shared counter.

Mechanism and dependencies — Writes ASDModeCount, ASDSelected, ASDVisibility. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — If Visible also runs, the count guard suppresses the draws.

Creativity and adaptation — Selects concealed d100 resolution. A selector sets visibility and increments the shared counter. The trade-off is if Visible also runs, the count guard suppresses the draws.

Preliminary Fleuriste assessment — OPTIONAL. Selects concealed d100 resolution. A selector sets visibility and increments the shared counter. If Visible also runs, the count guard suppresses the draws.

> Illustrative configuration simulation

> One hidden selector, count 1 → eligible fresh attempt uses the rolled result in fiction without a card.

> Useful when this feature is selected. If Visible also runs, the count guard suppresses the draws.

### N002 · 🎲 Success Dice · Visible

Source reference — Atelier_v3.3_updated-v9.json /prompts/1.

Category — System. Raw source tokens — 144 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 115, 'enabled': False}, '100001': {'position': 115, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Selects the same d100 mechanic with a visible record of resolved checks.

Mechanism and dependencies — Writes ASDModeCount, ASDSelected, ASDVisibility. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Needs the dice display scripts for the intended presentation. A card can interrupt dramatic timing.

Creativity and adaptation — Selects the same d100 mechanic with a visible record of resolved checks. The trade-off is needs the dice display scripts for the intended presentation. A card can interrupt dramatic timing.

Preliminary Fleuriste assessment — OPTIONAL. Selects the same d100 mechanic with a visible record of resolved checks. Needs the dice display scripts for the intended presentation. A card can interrupt dramatic timing.

> Illustrative configuration simulation

> Visible selected, count 1 → a resolved drawer-opening attempt can have a roll card next to its outcome.

> Useful when this feature is selected. Needs the dice display scripts for the intended presentation. A card can interrupt dramatic timing.

### N003 · 📖 Success Dice · Read Me

Source reference — Atelier_v3.3_updated-v9.json /prompts/2.

Category — System. Raw source tokens — 367 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 116, 'enabled': False}, '100001': {'position': 116, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Documents visibility, exclusivity, continuation and the three input slots in plain text.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Sending a user manual spends context without resolving an action.

Creativity and adaptation — Documents visibility, exclusivity, continuation and the three input slots in plain text. The trade-off is sending a user manual spends context without resolving an action.

Preliminary Fleuriste assessment — REMOVE. Documents visibility, exclusivity, continuation and the three input slots in plain text. Sending a user manual spends context without resolving an action.

> Illustrative configuration simulation

> Help off → no guide included. Help on → the model receives configuration documentation.

> Useful when this feature is selected. Sending a user manual spends context without resolving an action.

### N004 · 🧩 Success Dice · Roll inputs

Source reference — Atelier_v3.3_updated-v9.json /prompts/3.

Category — System. Raw source tokens — 492 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 117, 'enabled': True}, '100001': {'position': 117, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Clears old dice inputs and tests selection, mode count, command hold and generation type. A new eligible reply draws three separate d100 inputs.

Mechanism and dependencies — Writes ASDActive, ASDDiceInputs, ASDGenerationType, ASDRollFlex, ASDRollNPC, ASDRollUser. Reads ASDRollFlex, ASDRollNPC, ASDRollUser. Conditional gates include .ASDSelected, {{.ASDModeCount == 1, .ACRHold, {{.ASDGenerationType == continue. The complete conditions are recorded in inventory JSON. Potential variable providers across enabled and disabled definitions — N007. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A macro dialect that leaves roll:1d100 literal breaks the link between odds and prose.

Creativity and adaptation — Clears old dice inputs and tests selection, mode count, command hold and generation type. A new eligible reply draws three separate d100 inputs. The trade-off is a macro dialect that leaves roll:1d100 literal breaks the link between odds and prose.

Preliminary Fleuriste assessment — INVESTIGATE. Clears old dice inputs and tests selection, mode count, command hold and generation type. A new eligible reply draws three separate d100 inputs. A macro dialect that leaves roll:1d100 literal breaks the link between odds and prose.

> Illustrative configuration simulation

> Continue an unfinished scene → reuse its established result. Fresh eligible reply → user, primary NPC and flex inputs available.

> Useful when this feature is selected. A macro dialect that leaves roll:1d100 literal breaks the link between odds and prose.

### N005 · 🎭 The Premise

Source reference — Atelier_v3.3_updated-v9.json /prompts/4.

Category — Core. Raw source tokens — 1759 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 118, 'enabled': True}, '100001': {'position': 118, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Defines authorship, player ownership and relative force of narrative rules.

Mechanism and dependencies — Reads Atelier_AgencyPolicy, Atelier_ConsequencePolicy, Atelier_InteriorityPolicy, Atelier_PremiseBias, Atelier_TransitionPolicy. Potential variable providers across enabled and disabled definitions — N007, N106, N133. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Other blocks repeat the same boundary at length.

Creativity and adaptation — Defines authorship, player ownership and relative force of narrative rules. The trade-off is other blocks repeat the same boundary at length.

Preliminary Fleuriste assessment — KEEP. Defines authorship, player ownership and relative force of narrative rules. Other blocks repeat the same boundary at length.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — Mara puts the key on the counter. The decision to open the door is still Ren’s.

> Difference and useful situation — Defines authorship, player ownership and relative force of narrative rules.

> When it may worsen the response — Other blocks repeat the same boundary at length.

### N006 · === 📁 Core ===

Source reference — Atelier_v3.3_updated-v9.json /prompts/5.

Category — Core. Raw source tokens — 16 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 1, 'enabled': True}, '100001': {'position': 1, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N007 · 📦 Variable Init

Source reference — Atelier_v3.3_updated-v9.json /prompts/6.

Category — Core. Raw source tokens — 3524 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 2, 'enabled': True}, '100001': {'position': 2, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Clears preference and planning variables before enabled selectors write the current choices.

Mechanism and dependencies — Writes ARVActive, ARVAuthor, ARVAuthorId, ARVGenerationType, ARVOpenId, ARVOpening, ARVOpeningSize, ARVPara1Id, ARVPara2Id, ARVPara3Id, ARVParagraphs, ARVRhythm, ARVRhythmId, ARVSentenceId, ARVSentences, ARVSizeId, ASDActive, ASDDiceInputs, ASDGenerationType, ASDModeCount, ASDRollFlex, ASDRollNPC, ASDRollUser, ASDSelected, ASDVisibility, AgeStatement, Agency, AgencyLabel, AtelierCoT, AtelierCoTChoice, AtelierCoTGenerationType, AtelierCoTLabel, AtelierCoT_Agency, AtelierCoT_Bias, AtelierCoT_CharDev, AtelierCoT_Dialogue, AtelierCoT_GenreStyleBias, AtelierCoT_Humor, AtelierCoT_POV, AtelierCoT_ResponseLen, AtelierCoT_Romance, AtelierCoT_Sensory, AtelierCoT_Smut, AtelierCoT_Stakes, AtelierCoT_Tone, AtelierCoT_Unrestricted, AtelierCoT_Violence, AtelierCoT_VisualStyle, AtelierCoT_WorldBuilding, AtelierCoT_WorldLogic, Atelier_AgencyPolicy, Atelier_AgencyReminder, Atelier_BiasMode, Atelier_BiasSource, Atelier_BiasStakesPolicy, Atelier_Bias_Consequences, Atelier_Bias_Experience, Atelier_Bias_Premise, Atelier_Bias_Reminder, Atelier_Bias_SelfInterest, Atelier_Bias_Story, Atelier_CanonPolicy, Atelier_ComicBreather, Atelier_ComicCluster, Atelier_ComicRegister, Atelier_ComicRoute, Atelier_ConsequencePolicy, Atelier_CoreBias, Atelier_CutawayPolicy, Atelier_DevelopmentPolicy, Atelier_DevelopmentReminder, Atelier_DialogueEnergy, Atelier_DialogueHeading, Atelier_EmotionPolicy, Atelier_ExperiencePolicy, Atelier_FormattingPolicy, Atelier_GoodwillPolicy, Atelier_GrudgePolicy, Atelier_HandoffPolicy, Atelier_HumorPolicy, Atelier_InteriorityPolicy, Atelier_LengthPolicy, Atelier_LiteraryTime, Atelier_Mode_Agency, Atelier_Mode_Bias, Atelier_Mode_Development, Atelier_Mode_Dialogue, Atelier_Mode_Humor, Atelier_Mode_Length, Atelier_Mode_POV, Atelier_Mode_Stakes, Atelier_Mode_Tone, Atelier_Mode_Violence, Atelier_Mode_Visual, Atelier_Mode_World, Atelier_NPCTurnDeclarations, Atelier_NPCTurnResolution, Atelier_OffstagePolicy, Atelier_OutcomeReminder, Atelier_POVReminder, Atelier_PhysicsPolicy, Atelier_PremiseBias, Atelier_PresentationReminder, Atelier_ReplyVariationScale, Atelier_ResolvedBiasCoT, Atelier_ResolvedBiasLabel, Atelier_ResolvedBiasMode, Atelier_ResolvedLabel_Agency, Atelier_ResolvedLabel_Development, Atelier_ResolvedLabel_Dialogue, Atelier_ResolvedLabel_Humor, Atelier_ResolvedLabel_Length, Atelier_ResolvedLabel_POV, Atelier_ResolvedLabel_Stakes, Atelier_ResolvedLabel_Tone, Atelier_ResolvedLabel_Violence, Atelier_ResolvedLabel_Visual, Atelier_ResolvedLabel_World, Atelier_ResolvedPreferenceCoT, Atelier_RoughWit, Atelier_RulesReady, Atelier_ScratchContents, Atelier_ScratchFormat, Atelier_ScratchPerspective, Atelier_SelfInterestPolicy, Atelier_StakesPolicy, Atelier_StakesReminder, Atelier_StoryPolicy, Atelier_StyleRouting, Atelier_ThreatBudget, Atelier_ToneHumorPolicy, Atelier_TonePolicy, Atelier_TransitionPolicy, Atelier_TurnPolicy, Atelier_ViolencePolicy, Atelier_WarmBehaviour, Atelier_WorldTonePolicy, Atelier_WorldViolencePolicy, Bias, BiasLabel, CharDev, CharDevLabel, Dialogue, DialogueLabel, GenreStyleBias, GenreStyleBiasLabel, Humor, HumorLabel, POV, POVLabel, ResponseLen, ResponseLenLabel, Romance, RomanceLabel, Sensory, SensoryLabel, Smut, SmutLabel, Stakes, StakesLabel, Tone, ToneLabel, UnrestrictedContent, UnrestrictedLabel, Violence, ViolenceLabel, VisualStyle, VisualStyleLabel, WorldBuilding, WorldBuildingLabel, WorldLogic, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Executing initialization after selectors erases their choices. Omitting it allows stale values to survive.

Creativity and adaptation — Clears preference and planning variables before enabled selectors write the current choices. The trade-off is executing initialization after selectors erases their choices. Omitting it allows stale values to survive.

Preliminary Fleuriste assessment — KEEP. Clears preference and planning variables before enabled selectors write the current choices. Executing initialization after selectors erases their choices. Omitting it allows stale values to survive.

> Illustrative state simulation

> Input — Stakes contains an earlier policy. Initialization writes an empty Stakes value. An enabled stakes selector then replaces it. A later reader receives the current policy.

### N008 · 📚 Writing Style Library

Source reference — Atelier_v3.3_updated-v9.json /prompts/7.

Category — Core. Raw source tokens — 2060 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 119, 'enabled': True}, '100001': {'position': 120, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Uses subtext, character knowledge and varied rhythm to shape prose.

Mechanism and dependencies — Reads ARNarratorEffective, ARProseEffective, Atelier_ComicRegister, Atelier_HumorPolicy, Atelier_InteriorityPolicy, Atelier_RoughWit, Atelier_StyleRouting, Atelier_TonePolicy. Potential variable providers across enabled and disabled definitions — N007, N106, N133. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An extensive style brief can make a one-line exchange self-conscious.

Creativity and adaptation — Uses subtext, character knowledge and varied rhythm to shape prose. The trade-off is an extensive style brief can make a one-line exchange self-conscious.

Preliminary Fleuriste assessment — SIMPLIFY. Uses subtext, character knowledge and varied rhythm to shape prose. An extensive style brief can make a one-line exchange self-conscious.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara turns her good ear toward Ren. The second time she catches the question.

> Difference and useful situation — Uses subtext, character knowledge and varied rhythm to shape prose.

> When it may worsen the response — An extensive style brief can make a one-line exchange self-conscious.

### N009 · ⚓ Character Anchor

Source reference — Atelier_v3.3_updated-v9.json /prompts/8.

Category — Core. Raw source tokens — 1008 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 120, 'enabled': True}, '100001': None}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Links physical detail and stable voice to the current pressure.

Mechanism and dependencies — Reads Atelier_DevelopmentPolicy, Atelier_EmotionPolicy, Atelier_InteriorityPolicy. Potential variable providers across enabled and disabled definitions — N007, N106, N133. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Repeating a signature gesture turns continuity into a tic.

Creativity and adaptation — Links physical detail and stable voice to the current pressure. The trade-off is repeating a signature gesture turns continuity into a tic.

Preliminary Fleuriste assessment — KEEP. Links physical detail and stable voice to the current pressure. Repeating a signature gesture turns continuity into a tic.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — Mara rubs the old burn on her thumb. “I needed someone who’d answer the phone.”

> Difference and useful situation — Links physical detail and stable voice to the current pressure.

> When it may worsen the response — Repeating a signature gesture turns continuity into a tic.

### N010 · 📈 Dynamic Progression

Source reference — Atelier_v3.3_updated-v9.json /prompts/9.

Category — Core. Raw source tokens — 2486 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 121, 'enabled': True}, '100001': None}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Tracks causal consequences and what each person could know.

Mechanism and dependencies — Reads Atelier_ConsequencePolicy, Atelier_DevelopmentPolicy, Atelier_OffstagePolicy, Atelier_SelfInterestPolicy, Atelier_StakesPolicy. Potential variable providers across enabled and disabled definitions — N007, N106, N133. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An evidence audit on every line can stifle plausible intuition.

Creativity and adaptation — Tracks causal consequences and what each person could know. The trade-off is an evidence audit on every line can stifle plausible intuition.

Preliminary Fleuriste assessment — KEEP. Tracks causal consequences and what each person could know. An evidence audit on every line can stifle plausible intuition.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “Jo covered that door. Ask her.” Mara has only the rota to go on.

> Difference and useful situation — Tracks causal consequences and what each person could know.

> When it may worsen the response — An evidence audit on every line can stifle plausible intuition.

### N011 · 📜 Unrestricted Content

Source reference — Atelier_v3.3_updated-v9.json /prompts/10.

Category — Core. Raw source tokens — 480 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 4, 'enabled': False}, '100001': {'position': 4, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Declares adult-content permissions and stores a label and age statement for later use.

Mechanism and dependencies — Writes AgeStatement, AtelierCoT_Unrestricted, UnrestrictedContent, UnrestrictedLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A preset assertion cannot establish individual character preferences or replace scene boundaries.

Creativity and adaptation — Declares adult-content permissions and stores a label and age statement for later use. The trade-off is a preset assertion cannot establish individual character preferences or replace scene boundaries.

Preliminary Fleuriste assessment — REMOVE. Declares adult-content permissions and stores a label and age statement for later use. A preset assertion cannot establish individual character preferences or replace scene boundaries.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — Mara sets down her glass. “Yes. Come here.”

> Difference and useful situation — Declares adult-content permissions and stores a label and age statement for later use.

> When it may worsen the response — A preset assertion cannot establish individual character preferences or replace scene boundaries.

### N012 · 📦 Atelier Core Pack

Source reference — Atelier_v3.3_updated-v9.json /prompts/11.

Category — Core. Raw source tokens — 1729 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 123, 'enabled': True}, '100001': {'position': 119, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Establishes concrete language and a baseline for how scenes respond.

Mechanism and dependencies — Reads ARCustomEffective, Agency, Atelier_BiasStakesPolicy, Atelier_CoreBias, Atelier_DevelopmentPolicy, Atelier_EmotionPolicy, Atelier_FormattingPolicy, Atelier_HandoffPolicy, Atelier_InteriorityPolicy, Atelier_LengthPolicy, Atelier_ToneHumorPolicy, Atelier_TransitionPolicy, Atelier_WorldTonePolicy, Atelier_WorldViolencePolicy, CharDev, Dialogue, GenreStyleBias, Humor, POV, ResponseLen, Romance, Sensory, Smut, Stakes, Tone, UnrestrictedContent, Violence, VisualStyle, WorldBuilding, WorldLogic. Potential variable providers across enabled and disabled definitions — N007, N011, N021, N022, N023, N029, N030, N031, N033, N034, N035, N041, N042, N043, N050, N051, N052, N054, N055, N056, N062, N063, N064, N066, N067, N068, N106, N131, N133. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Overlap with the writing library and prose checks spends context on the same choice.

Creativity and adaptation — Establishes concrete language and a baseline for how scenes respond. The trade-off is overlap with the writing library and prose checks spends context on the same choice.

Preliminary Fleuriste assessment — MERGE. Establishes concrete language and a baseline for how scenes respond. Overlap with the writing library and prose checks spends context on the same choice.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — Mara pushes the tin over with her elbow. “You think I’d let Jo near it?”

> Difference and useful situation — Establishes concrete language and a baseline for how scenes respond.

> When it may worsen the response — Overlap with the writing library and prose checks spends context on the same choice.

### N013 · 💾 Databank

Source reference — Atelier_v3.3_updated-v9.json /prompts/12.

Category — Core. Raw source tokens — 1051 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 127, 'enabled': True}, '100001': {'position': 125, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Supplies persona and setting context, including instructions about noticing appearance.

Mechanism and dependencies — Reads AgeStatement, Atelier_CanonPolicy, Atelier_InteriorityPolicy. Potential variable providers across enabled and disabled definitions — N007, N011, N106. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Making everyone notice the player encourages the fixation the preset elsewhere discourages.

Creativity and adaptation — Supplies persona and setting context, including instructions about noticing appearance. The trade-off is making everyone notice the player encourages the fixation the preset elsewhere discourages.

Preliminary Fleuriste assessment — SIMPLIFY. Supplies persona and setting context, including instructions about noticing appearance. Making everyone notice the player encourages the fixation the preset elsewhere discourages.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara recognizes the patched staff jacket and waves Ren round the queue.

> Difference and useful situation — Supplies persona and setting context, including instructions about noticing appearance.

> When it may worsen the response — Making everyone notice the player encourages the fixation the preset elsewhere discourages.

### N014 · ✍️ The Prose Contract

Source reference — Atelier_v3.3_updated-v9.json /prompts/13.

Category — Core. Raw source tokens — 2197 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 124, 'enabled': True}, '100001': {'position': 121, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Uses revision tests to replace generic, repetitive prose with specific language.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Too many draft checks can produce conspicuously polished casual speech.

Creativity and adaptation — Uses revision tests to replace generic, repetitive prose with specific language. The trade-off is too many draft checks can produce conspicuously polished casual speech.

Preliminary Fleuriste assessment — SIMPLIFY. Uses revision tests to replace generic, repetitive prose with specific language. Too many draft checks can produce conspicuously polished casual speech.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — “Middle shelf.” Mara leans on the fridge door until the seal gives.

> Difference and useful situation — Uses revision tests to replace generic, repetitive prose with specific language.

> When it may worsen the response — Too many draft checks can produce conspicuously polished casual speech.

### N015 · === 🎯 Preferences ===

Source reference — Atelier_v3.3_updated-v9.json /prompts/14.

Category — Preferences. Raw source tokens — 16 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 28, 'enabled': True}, '100001': {'position': 28, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N016 · < ⚡ How high are the stakes? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/15.

Category — Preferences. Raw source tokens — 35 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 29, 'enabled': True}, '100001': {'position': 29, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N017 · 💥 More Stakes

Source reference — Atelier_v3.3_updated-v9.json /prompts/16.

Category — Preferences. Raw source tokens — 643 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 30, 'enabled': False}, '100001': {'position': 30, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Makes a consequential choice consume time, resources or goodwill.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Stakes_K0, Atelier_Input_AtelierCoT_Stakes_K1, Atelier_Input_AtelierCoT_Stakes_P0, Atelier_Input_AtelierCoT_Stakes_P1, Atelier_Input_AtelierCoT_Stakes_P2, Atelier_Input_Stakes_K0, Atelier_Input_Stakes_K1, Atelier_Input_Stakes_K2, Atelier_Input_Stakes_K3, Atelier_Input_Stakes_K4, Atelier_Input_Stakes_P0, Atelier_Input_Stakes_P1, Atelier_Input_Stakes_P2, Atelier_Input_Stakes_P3, Atelier_Input_Stakes_P4, Atelier_Input_Stakes_P5, Atelier_Mode_Stakes, StakesLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A routine door can acquire an implausible cost.

Creativity and adaptation — Makes a consequential choice consume time, resources or goodwill. The trade-off is a routine door can acquire an implausible cost.

Preliminary Fleuriste assessment — OPTIONAL. Makes a consequential choice consume time, resources or goodwill. A routine door can acquire an implausible cost.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — The latch clicks loudly. Behind the door, someone stops sorting receipts.

> Difference and useful situation — Makes a consequential choice consume time, resources or goodwill.

> When it may worsen the response — A routine door can acquire an implausible cost.

### N018 · ⚖️ Stakes? Meh.

Source reference — Atelier_v3.3_updated-v9.json /prompts/17.

Category — Preferences. Raw source tokens — 401 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 31, 'enabled': False}, '100001': {'position': 31, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Leaves stakes balanced and supplies a planning reminder to check the live situation.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Stakes_K0, Atelier_Input_AtelierCoT_Stakes_K1, Atelier_Input_AtelierCoT_Stakes_P0, Atelier_Input_AtelierCoT_Stakes_P1, Atelier_Input_AtelierCoT_Stakes_P2, Atelier_Input_Stakes_K0, Atelier_Input_Stakes_K1, Atelier_Input_Stakes_K2, Atelier_Input_Stakes_K3, Atelier_Input_Stakes_K4, Atelier_Input_Stakes_P0, Atelier_Input_Stakes_P1, Atelier_Input_Stakes_P2, Atelier_Input_Stakes_P3, Atelier_Input_Stakes_P4, Atelier_Input_Stakes_P5, Atelier_Mode_Stakes, StakesLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A neutral reminder repeated late can add little.

Creativity and adaptation — Leaves stakes balanced and supplies a planning reminder to check the live situation. The trade-off is a neutral reminder repeated late can add little.

Preliminary Fleuriste assessment — MERGE. Leaves stakes balanced and supplies a planning reminder to check the live situation. A neutral reminder repeated late can add little.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — The door gives an inch. The office light is still on.

> Difference and useful situation — Leaves stakes balanced and supplies a planning reminder to check the live situation.

> When it may worsen the response — A neutral reminder repeated late can add little.

### N019 · 🌿 Less Stakes

Source reference — Atelier_v3.3_updated-v9.json /prompts/18.

Category — Preferences. Raw source tokens — 656 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 32, 'enabled': False}, '100001': {'position': 32, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Softens consequences and leaves routes to repair a mistake.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Stakes_K0, Atelier_Input_AtelierCoT_Stakes_K1, Atelier_Input_AtelierCoT_Stakes_P0, Atelier_Input_AtelierCoT_Stakes_P1, Atelier_Input_AtelierCoT_Stakes_P2, Atelier_Input_Stakes_K0, Atelier_Input_Stakes_K1, Atelier_Input_Stakes_K2, Atelier_Input_Stakes_K3, Atelier_Input_Stakes_K4, Atelier_Input_Stakes_P0, Atelier_Input_Stakes_P1, Atelier_Input_Stakes_P2, Atelier_Input_Stakes_P3, Atelier_Input_Stakes_P4, Atelier_Input_Stakes_P5, Atelier_Mode_Stakes, StakesLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A serious betrayal can resolve too easily.

Creativity and adaptation — Softens consequences and leaves routes to repair a mistake. The trade-off is a serious betrayal can resolve too easily.

Preliminary Fleuriste assessment — OPTIONAL. Softens consequences and leaves routes to repair a mistake. A serious betrayal can resolve too easily.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — “Jo needed rent money. I should have called. Want Saturday instead?”

> Difference and useful situation — Softens consequences and leaves routes to repair a mistake.

> When it may worsen the response — A serious betrayal can resolve too easily.

### N020 · < 🔞 How explicit do you want it? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/19.

Category — Preferences. Raw source tokens — 34 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 37, 'enabled': True}, '100001': {'position': 37, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N021 · 🔥 I Live For Smut

Source reference — Atelier_v3.3_updated-v9.json /prompts/20.

Category — Preferences. Raw source tokens — 1180 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 38, 'enabled': False}, '100001': {'position': 38, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Lets characters initiate adult intimacy proactively.

Mechanism and dependencies — Writes AtelierCoT_Smut, Smut, SmutLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Routine affection can be pushed into escalation.

Creativity and adaptation — Lets characters initiate adult intimacy proactively. The trade-off is routine affection can be pushed into escalation.

Preliminary Fleuriste assessment — OPTIONAL. Lets characters initiate adult intimacy proactively. Routine affection can be pushed into escalation.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — Mara meets your eye. “I was about to ask you the same thing.”

> Difference and useful situation — Lets characters initiate adult intimacy proactively.

> When it may worsen the response — Routine affection can be pushed into escalation.

### N022 · 💋 I'm Here For Smut

Source reference — Atelier_v3.3_updated-v9.json /prompts/21.

Category — Preferences. Raw source tokens — 937 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 39, 'enabled': False}, '100001': {'position': 39, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Allows adult intimacy to develop from reciprocal interest.

Mechanism and dependencies — Writes AtelierCoT_Smut, Smut, SmutLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Reading politeness as mutual interest distorts the relationship.

Creativity and adaptation — Allows adult intimacy to develop from reciprocal interest. The trade-off is reading politeness as mutual interest distorts the relationship.

Preliminary Fleuriste assessment — OPTIONAL. Allows adult intimacy to develop from reciprocal interest. Reading politeness as mutual interest distorts the relationship.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — “Yes.” Mara moves closer, leaving the last inch to you.

> Difference and useful situation — Allows adult intimacy to develop from reciprocal interest.

> When it may worsen the response — Reading politeness as mutual interest distorts the relationship.

### N023 · ❌ Smut? Skip It

Source reference — Atelier_v3.3_updated-v9.json /prompts/22.

Category — Preferences. Raw source tokens — 387 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 40, 'enabled': False}, '100001': {'position': 40, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets an upper boundary on sexual content while leaving room for affection.

Mechanism and dependencies — Writes AtelierCoT_Smut, Smut, SmutLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — May omit intimacy explicitly wanted for an adult scene.

Creativity and adaptation — Sets an upper boundary on sexual content while leaving room for affection. The trade-off is may omit intimacy explicitly wanted for an adult scene.

Preliminary Fleuriste assessment — OPTIONAL. Sets an upper boundary on sexual content while leaving room for affection. May omit intimacy explicitly wanted for an adult scene.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — Mara kisses you once and takes your hand for the walk home.

> Difference and useful situation — Sets an upper boundary on sexual content while leaving room for affection.

> When it may worsen the response — May omit intimacy explicitly wanted for an adult scene.

### N024 · < 🩸 How graphic should violence be? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/23.

Category — Preferences. Raw source tokens — 34 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 41, 'enabled': True}, '100001': {'position': 41, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N025 · 🩸 Give Me The Blood

Source reference — Atelier_v3.3_updated-v9.json /prompts/24.

Category — Preferences. Raw source tokens — 606 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 42, 'enabled': False}, '100001': {'position': 42, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Emphasizes concrete bodily consequences when violence occurs.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Violence_K0, Atelier_Input_AtelierCoT_Violence_K1, Atelier_Input_AtelierCoT_Violence_P0, Atelier_Input_AtelierCoT_Violence_P1, Atelier_Input_AtelierCoT_Violence_P2, Atelier_Input_Violence_K0, Atelier_Input_Violence_K1, Atelier_Input_Violence_K2, Atelier_Input_Violence_K3, Atelier_Input_Violence_P0, Atelier_Input_Violence_P1, Atelier_Input_Violence_P2, Atelier_Input_Violence_P3, Atelier_Input_Violence_P4, Atelier_Mode_Violence, ViolenceLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Attention to injury can drown out the rest of the scene.

Creativity and adaptation — Emphasizes concrete bodily consequences when violence occurs. The trade-off is attention to injury can drown out the rest of the scene.

Preliminary Fleuriste assessment — OPTIONAL. Emphasizes concrete bodily consequences when violence occurs. Attention to injury can drown out the rest of the scene.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — The booth window is broken. Mara holds her bandaged palm clear of the frame.

> Difference and useful situation — Emphasizes concrete bodily consequences when violence occurs.

> When it may worsen the response — Attention to injury can drown out the rest of the scene.

### N026 · ⚔️ Violence Is Fine

Source reference — Atelier_v3.3_updated-v9.json /prompts/25.

Category — Preferences. Raw source tokens — 381 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 43, 'enabled': False}, '100001': {'position': 43, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Keeps violence at the ordinary scene-appropriate level.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Violence_K0, Atelier_Input_AtelierCoT_Violence_K1, Atelier_Input_AtelierCoT_Violence_P0, Atelier_Input_AtelierCoT_Violence_P1, Atelier_Input_AtelierCoT_Violence_P2, Atelier_Input_Violence_K0, Atelier_Input_Violence_K1, Atelier_Input_Violence_K2, Atelier_Input_Violence_K3, Atelier_Input_Violence_P0, Atelier_Input_Violence_P1, Atelier_Input_Violence_P2, Atelier_Input_Violence_P3, Atelier_Input_Violence_P4, Atelier_Mode_Violence, ViolenceLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Adds little in a scene without injury or threat.

Creativity and adaptation — Keeps violence at the ordinary scene-appropriate level. The trade-off is adds little in a scene without injury or threat.

Preliminary Fleuriste assessment — MERGE. Keeps violence at the ordinary scene-appropriate level. Adds little in a scene without injury or threat.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — Mara points out the broken glass and steps around it.

> Difference and useful situation — Keeps violence at the ordinary scene-appropriate level.

> When it may worsen the response — Adds little in a scene without injury or threat.

### N027 · 🕊️ Keep It Clean

Source reference — Atelier_v3.3_updated-v9.json /prompts/26.

Category — Preferences. Raw source tokens — 505 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 44, 'enabled': False}, '100001': {'position': 44, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Keeps physical harm legible while limiting graphic description.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Violence_K0, Atelier_Input_AtelierCoT_Violence_K1, Atelier_Input_AtelierCoT_Violence_P0, Atelier_Input_AtelierCoT_Violence_P1, Atelier_Input_AtelierCoT_Violence_P2, Atelier_Input_Violence_K0, Atelier_Input_Violence_K1, Atelier_Input_Violence_K2, Atelier_Input_Violence_K3, Atelier_Input_Violence_P0, Atelier_Input_Violence_P1, Atelier_Input_Violence_P2, Atelier_Input_Violence_P3, Atelier_Input_Violence_P4, Atelier_Mode_Violence, ViolenceLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Consequences may feel weightless if every injury stays offstage.

Creativity and adaptation — Keeps physical harm legible while limiting graphic description. The trade-off is consequences may feel weightless if every injury stays offstage.

Preliminary Fleuriste assessment — OPTIONAL. Keeps physical harm legible while limiting graphic description. Consequences may feel weightless if every injury stays offstage.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — Mara covers the broken pane with a towel before showing you the booth.

> Difference and useful situation — Keeps physical harm legible while limiting graphic description.

> When it may worsen the response — Consequences may feel weightless if every injury stays offstage.

### N028 · < 💕 How much romance? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/27.

Category — Preferences. Raw source tokens — 33 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 45, 'enabled': True}, '100001': {'position': 45, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N029 · 💕 Slow Burn Forever

Source reference — Atelier_v3.3_updated-v9.json /prompts/28.

Category — Preferences. Raw source tokens — 304 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 46, 'enabled': False}, '100001': {'position': 46, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Spreads romantic commitment across credible changes in trust.

Mechanism and dependencies — Writes AtelierCoT_Romance, Romance, RomanceLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A mandatory delay can invalidate an established relationship.

Creativity and adaptation — Spreads romantic commitment across credible changes in trust. The trade-off is a mandatory delay can invalidate an established relationship.

Preliminary Fleuriste assessment — OPTIONAL. Spreads romantic commitment across credible changes in trust. A mandatory delay can invalidate an established relationship.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — “Not yet.” She nudges your shoulder. “But I’d like another walk home.”

> Difference and useful situation — Spreads romantic commitment across credible changes in trust.

> When it may worsen the response — A mandatory delay can invalidate an established relationship.

### N030 · 💛 Romance Welcome

Source reference — Atelier_v3.3_updated-v9.json /prompts/29.

Category — Preferences. Raw source tokens — 268 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 47, 'enabled': False}, '100001': {'position': 47, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Allows romance where chemistry supports it.

Mechanism and dependencies — Writes AtelierCoT_Romance, Romance, RomanceLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — If applied as a quota, warmth reads as attraction by default.

Creativity and adaptation — Allows romance where chemistry supports it. The trade-off is if applied as a quota, warmth reads as attraction by default.

Preliminary Fleuriste assessment — OPTIONAL. Allows romance where chemistry supports it. If applied as a quota, warmth reads as attraction by default.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — “Yes. I’ve been trying to ask you all evening.”

> Difference and useful situation — Allows romance where chemistry supports it.

> When it may worsen the response — If applied as a quota, warmth reads as attraction by default.

### N031 · 🚫 Skip The Romance

Source reference — Atelier_v3.3_updated-v9.json /prompts/30.

Category — Preferences. Raw source tokens — 259 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 48, 'enabled': False}, '100001': {'position': 48, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Keeps the relationship platonic.

Mechanism and dependencies — Writes Atelier_Romance, Romance, RomanceLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Can conflict with an established romantic premise.

Creativity and adaptation — Keeps the relationship platonic. The trade-off is can conflict with an established romantic premise.

Preliminary Fleuriste assessment — OPTIONAL. Keeps the relationship platonic. Can conflict with an established romantic premise.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — “I like being your friend,” Mara says. “Can we keep that?”

> Difference and useful situation — Keeps the relationship platonic.

> When it may worsen the response — Can conflict with an established romantic premise.

### N032 · < 😄 Should it make you laugh? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/31.

Category — Preferences. Raw source tokens — 34 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 49, 'enabled': True}, '100001': {'position': 49, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N033 · 😂 Make Me Laugh

Source reference — Atelier_v3.3_updated-v9.json /prompts/32.

Category — Preferences. Raw source tokens — 396 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 50, 'enabled': False}, '100001': {'position': 50, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Makes comic timing and character-specific humor an active choice.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Humor_K0, Atelier_Input_AtelierCoT_Humor_P0, Atelier_Input_AtelierCoT_Humor_P1, Atelier_Mode_Humor, Humor, HumorLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A joke at the wrong moment deflates grief.

Creativity and adaptation — Makes comic timing and character-specific humor an active choice. The trade-off is a joke at the wrong moment deflates grief.

Preliminary Fleuriste assessment — OPTIONAL. Makes comic timing and character-specific humor an active choice. A joke at the wrong moment deflates grief.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — “Saved you the corner. Legally it’s three kinds of icing in a coat.”

> Difference and useful situation — Makes comic timing and character-specific humor an active choice.

> When it may worsen the response — A joke at the wrong moment deflates grief.

### N034 · 😊 Occasional Laughs

Source reference — Atelier_v3.3_updated-v9.json /prompts/33.

Category — Preferences. Raw source tokens — 177 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 51, 'enabled': False}, '100001': {'position': 51, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Leaves room for an occasional joke without demanding a comic scene.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Humor_K0, Atelier_Input_AtelierCoT_Humor_P0, Atelier_Input_AtelierCoT_Humor_P1, Atelier_Mode_Humor, Humor, HumorLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Repeating the reminder can turn permission into a quota.

Creativity and adaptation — Leaves room for an occasional joke without demanding a comic scene. The trade-off is repeating the reminder can turn permission into a quota.

Preliminary Fleuriste assessment — MERGE. Leaves room for an occasional joke without demanding a comic scene. Repeating the reminder can turn permission into a quota.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — “A slice, yes. A fork? Your luck ran out.”

> Difference and useful situation — Leaves room for an occasional joke without demanding a comic scene.

> When it may worsen the response — Repeating the reminder can turn permission into a quota.

### N035 · 😐 Dead Serious Only

Source reference — Atelier_v3.3_updated-v9.json /prompts/34.

Category — Preferences. Raw source tokens — 335 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 52, 'enabled': False}, '100001': {'position': 52, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Suppresses comic asides and keeps emotional weight steady.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Humor_K0, Atelier_Input_AtelierCoT_Humor_P0, Atelier_Input_AtelierCoT_Humor_P1, Atelier_Mode_Humor, Humor, HumorLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Friendly banter can sound unusually solemn.

Creativity and adaptation — Suppresses comic asides and keeps emotional weight steady. The trade-off is friendly banter can sound unusually solemn.

Preliminary Fleuriste assessment — OPTIONAL. Suppresses comic asides and keeps emotional weight steady. Friendly banter can sound unusually solemn.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — “It’s in the fridge. I remembered you missed dinner.”

> Difference and useful situation — Suppresses comic asides and keeps emotional weight steady.

> When it may worsen the response — Friendly banter can sound unusually solemn.

### N036 · < 📏 How long should responses be? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/35.

Category — Preferences. Raw source tokens — 33 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 53, 'enabled': True}, '100001': {'position': 53, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N037 · 📚 Write Me A Novel

Source reference — Atelier_v3.3_updated-v9.json /prompts/36.

Category — Preferences. Raw source tokens — 485 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 54, 'enabled': False}, '100001': {'position': 54, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Allocates chapter-length space for several developments and concrete detail.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_ResponseLen_K0, Atelier_Input_AtelierCoT_ResponseLen_P0, Atelier_Input_AtelierCoT_ResponseLen_P1, Atelier_Input_ResponseLen_K0, Atelier_Input_ResponseLen_K1, Atelier_Input_ResponseLen_P0, Atelier_Input_ResponseLen_P1, Atelier_Input_ResponseLen_P2, Atelier_Mode_Length, Atelier_ReplyVariationScale, ResponseLenLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Padding past the next player decision defeats the handoff. Excerpt only.

Creativity and adaptation — Allocates chapter-length space for several developments and concrete detail. The trade-off is padding past the next player decision defeats the handoff. Excerpt only.

Preliminary Fleuriste assessment — SIMPLIFY. Allocates chapter-length space for several developments and concrete detail. Padding past the next player decision defeats the handoff. Excerpt only.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — The waterline cuts across the till drawer. Mara tugs it open with both hands. Beyond it, paper sleeves have dried around the records like plaster.

> Difference and useful situation — Allocates chapter-length space for several developments and concrete detail.

> When it may worsen the response — Padding past the next player decision defeats the handoff. Excerpt only.

### N038 · 📖 Medium And Steady

Source reference — Atelier_v3.3_updated-v9.json /prompts/37.

Category — Preferences. Raw source tokens — 452 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 55, 'enabled': False}, '100001': {'position': 55, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets a medium reply target with enough room to develop a beat.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_ResponseLen_K0, Atelier_Input_AtelierCoT_ResponseLen_P0, Atelier_Input_AtelierCoT_ResponseLen_P1, Atelier_Input_ResponseLen_K0, Atelier_Input_ResponseLen_K1, Atelier_Input_ResponseLen_P0, Atelier_Input_ResponseLen_P1, Atelier_Input_ResponseLen_P2, Atelier_Mode_Length, Atelier_ReplyVariationScale, ResponseLenLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A numeric middle setting is still too long for a yes-or-no question. Excerpt only.

Creativity and adaptation — Sets a medium reply target with enough room to develop a beat. The trade-off is a numeric middle setting is still too long for a yes-or-no question. Excerpt only.

Preliminary Fleuriste assessment — SIMPLIFY. Sets a medium reply target with enough room to develop a beat. A numeric middle setting is still too long for a yes-or-no question. Excerpt only.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — Mara starts at the swollen till. At the booth she stops talking and turns a warped record slowly in her hands.

> Difference and useful situation — Sets a medium reply target with enough room to develop a beat.

> When it may worsen the response — A numeric middle setting is still too long for a yes-or-no question. Excerpt only.

### N039 · 📄 Keep It Punchy

Source reference — Atelier_v3.3_updated-v9.json /prompts/38.

Category — Preferences. Raw source tokens — 467 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 56, 'enabled': False}, '100001': {'position': 56, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Concentrates the reply on one playable beat.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_ResponseLen_K0, Atelier_Input_AtelierCoT_ResponseLen_P0, Atelier_Input_AtelierCoT_ResponseLen_P1, Atelier_Input_ResponseLen_K0, Atelier_Input_ResponseLen_K1, Atelier_Input_ResponseLen_P0, Atelier_Input_ResponseLen_P1, Atelier_Input_ResponseLen_P2, Atelier_Mode_Length, Atelier_ReplyVariationScale, ResponseLenLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Sustained exploration may feel clipped.

Creativity and adaptation — Concentrates the reply on one playable beat. The trade-off is sustained exploration may feel clipped.

Preliminary Fleuriste assessment — OPTIONAL. Concentrates the reply on one playable beat. Sustained exploration may feel clipped.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — The handle turns. “Occupied,” says someone inside.

> Difference and useful situation — Concentrates the reply on one playable beat.

> When it may worsen the response — Sustained exploration may feel clipped.

### N040 · < 🌺 How vivid do you want it? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/39.

Category — Preferences. Raw source tokens — 33 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 57, 'enabled': True}, '100001': {'position': 57, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N041 · 🌊 Drown Me In Sensation

Source reference — Atelier_v3.3_updated-v9.json /prompts/40.

Category — Preferences. Raw source tokens — 295 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 58, 'enabled': False}, '100001': {'position': 58, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Expands sensory detail to convey the room through the viewpoint.

Mechanism and dependencies — Writes AtelierCoT_Sensory, Sensory, SensoryLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A catalogue of senses can delay the answer.

Creativity and adaptation — Expands sensory detail to convey the room through the viewpoint. The trade-off is a catalogue of senses can delay the answer.

Preliminary Fleuriste assessment — OPTIONAL. Expands sensory detail to convey the room through the viewpoint. A catalogue of senses can delay the answer.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Bass rattles the ice scoop against its tin. Mara cups one ear, lemon oil bright on her fingers.

> Difference and useful situation — Expands sensory detail to convey the room through the viewpoint.

> When it may worsen the response — A catalogue of senses can delay the answer.

### N042 · 🌸 Some Grounding

Source reference — Atelier_v3.3_updated-v9.json /prompts/41.

Category — Preferences. Raw source tokens — 109 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 59, 'enabled': False}, '100001': {'position': 59, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Adds enough sensory detail to ground the exchange.

Mechanism and dependencies — Writes AtelierCoT_Sensory, Sensory, SensoryLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Another grounding reminder can duplicate the base prose brief.

Creativity and adaptation — Adds enough sensory detail to ground the exchange. The trade-off is another grounding reminder can duplicate the base prose brief.

Preliminary Fleuriste assessment — MERGE. Adds enough sensory detail to ground the exchange. Another grounding reminder can duplicate the base prose brief.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara taps her ear and points past the speaker. “Try me over there.”

> Difference and useful situation — Adds enough sensory detail to ground the exchange.

> When it may worsen the response — Another grounding reminder can duplicate the base prose brief.

### N043 · 💨 Don't Bog Me Down

Source reference — Atelier_v3.3_updated-v9.json /prompts/42.

Category — Preferences. Raw source tokens — 270 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 60, 'enabled': False}, '100001': {'position': 60, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Keeps description lean and puts the live interaction first.

Mechanism and dependencies — Writes AtelierCoT_Sensory, Sensory, SensoryLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Important spatial cues can disappear.

Creativity and adaptation — Keeps description lean and puts the live interaction first. The trade-off is important spatial cues can disappear.

Preliminary Fleuriste assessment — OPTIONAL. Keeps description lean and puts the live interaction first. Important spatial cues can disappear.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — “Barely.” Mara leans over the till.

> Difference and useful situation — Keeps description lean and puts the live interaction first.

> When it may worsen the response — Important spatial cues can disappear.

### N044 · < 🎨 What's the mood? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/43.

Category — Preferences. Raw source tokens — 34 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 61, 'enabled': True}, '100001': {'position': 61, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N045 · 🌑 Grimdark All The Way

Source reference — Atelier_v3.3_updated-v9.json /prompts/44.

Category — Preferences. Raw source tokens — 506 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 62, 'enabled': False}, '100001': {'position': 62, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Filters setting and consequences through a grim outlook.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Tone_K0, Atelier_Input_AtelierCoT_Tone_K1, Atelier_Input_AtelierCoT_Tone_K3, Atelier_Input_AtelierCoT_Tone_P0, Atelier_Input_AtelierCoT_Tone_P1, Atelier_Input_AtelierCoT_Tone_P2, Atelier_Input_Tone_K0, Atelier_Input_Tone_K1, Atelier_Input_Tone_K2, Atelier_Input_Tone_P0, Atelier_Input_Tone_P1, Atelier_Input_Tone_P2, Atelier_Input_Tone_P3, Atelier_Mode_Tone, ToneLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Uniform bleakness erases local kindness.

Creativity and adaptation — Filters setting and consequences through a grim outlook. The trade-off is uniform bleakness erases local kindness.

Preliminary Fleuriste assessment — OPTIONAL. Filters setting and consequences through a grim outlook. Uniform bleakness erases local kindness.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — A chain hangs across the booth. Someone has already stripped the salvageable cables.

> Difference and useful situation — Filters setting and consequences through a grim outlook.

> When it may worsen the response — Uniform bleakness erases local kindness.

### N046 · ⛅ Heavy and Real

Source reference — Atelier_v3.3_updated-v9.json /prompts/45.

Category — Preferences. Raw source tokens — 549 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 63, 'enabled': False}, '100001': {'position': 63, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Gives damage and fatigue lasting material weight.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Tone_K0, Atelier_Input_AtelierCoT_Tone_K1, Atelier_Input_AtelierCoT_Tone_K3, Atelier_Input_AtelierCoT_Tone_P0, Atelier_Input_AtelierCoT_Tone_P1, Atelier_Input_AtelierCoT_Tone_P2, Atelier_Input_Tone_K0, Atelier_Input_Tone_K1, Atelier_Input_Tone_K2, Atelier_Input_Tone_P0, Atelier_Input_Tone_P1, Atelier_Input_Tone_P2, Atelier_Input_Tone_P3, Atelier_Mode_Tone, ToneLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Ordinary joy can become relentlessly heavy.

Creativity and adaptation — Gives damage and fatigue lasting material weight. The trade-off is ordinary joy can become relentlessly heavy.

Preliminary Fleuriste assessment — OPTIONAL. Gives damage and fatigue lasting material weight. Ordinary joy can become relentlessly heavy.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — Mara unfolds the drying invoice. The booth can reopen when she finds another week’s wages.

> Difference and useful situation — Gives damage and fatigue lasting material weight.

> When it may worsen the response — Ordinary joy can become relentlessly heavy.

### N047 · ⚖️ Balanced Tone

Source reference — Atelier_v3.3_updated-v9.json /prompts/46.

Category — Preferences. Raw source tokens — 385 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 64, 'enabled': False}, '100001': {'position': 64, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Lets the immediate circumstances set emotional temperature.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Tone_K0, Atelier_Input_AtelierCoT_Tone_K1, Atelier_Input_AtelierCoT_Tone_K2, Atelier_Input_AtelierCoT_Tone_P0, Atelier_Input_AtelierCoT_Tone_P1, Atelier_Input_AtelierCoT_Tone_P2, Atelier_Input_AtelierCoT_Tone_P3, Atelier_Input_Tone_K0, Atelier_Input_Tone_K1, Atelier_Input_Tone_K2, Atelier_Input_Tone_P0, Atelier_Input_Tone_P1, Atelier_Input_Tone_P2, Atelier_Input_Tone_P3, Atelier_Mode_Tone, ToneLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A generic balance reminder overlaps the core brief.

Creativity and adaptation — Lets the immediate circumstances set emotional temperature. The trade-off is a generic balance reminder overlaps the core brief.

Preliminary Fleuriste assessment — MERGE. Lets the immediate circumstances set emotional temperature. A generic balance reminder overlaps the core brief.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — The booth is ruined. The ridiculous plastic flamingo on the till is perfectly dry.

> Difference and useful situation — Lets the immediate circumstances set emotional temperature.

> When it may worsen the response — A generic balance reminder overlaps the core brief.

### N048 · ☀️ Warm And Soft

Source reference — Atelier_v3.3_updated-v9.json /prompts/47.

Category — Preferences. Raw source tokens — 510 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 65, 'enabled': False}, '100001': {'position': 65, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Looks for care and small recoveries within the damage.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Tone_K0, Atelier_Input_AtelierCoT_Tone_K1, Atelier_Input_AtelierCoT_Tone_K3, Atelier_Input_AtelierCoT_Tone_P0, Atelier_Input_AtelierCoT_Tone_P1, Atelier_Input_AtelierCoT_Tone_P2, Atelier_Input_Tone_K0, Atelier_Input_Tone_K1, Atelier_Input_Tone_K2, Atelier_Input_Tone_P0, Atelier_Input_Tone_P1, Atelier_Input_Tone_P2, Atelier_Input_Tone_P3, Atelier_Mode_Tone, ToneLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Warmth can soften a loss before it lands.

Creativity and adaptation — Looks for care and small recoveries within the damage. The trade-off is warmth can soften a loss before it lands.

Preliminary Fleuriste assessment — OPTIONAL. Looks for care and small recoveries within the damage. Warmth can soften a loss before it lands.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — Someone has stacked the dry sleeves by artist. Mara recognizes Jo’s square handwriting.

> Difference and useful situation — Looks for care and small recoveries within the damage.

> When it may worsen the response — Warmth can soften a loss before it lands.

### N049 · < 👁️ Whose eyes are we in? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/48.

Category — Preferences. Raw source tokens — 34 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 66, 'enabled': True}, '100001': {'position': 66, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N050 · 👤 Your POV

Source reference — Atelier_v3.3_updated-v9.json /prompts/49.

Category — Preferences. Raw source tokens — 400 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 67, 'enabled': False}, '100001': {'position': 67, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Addresses the player from second person while leaving the next choice open.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_POV_K0, Atelier_Input_AtelierCoT_POV_P0, Atelier_Input_AtelierCoT_POV_P1, Atelier_Mode_POV, POV, POVLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Second person can slide into inventing player feelings.

Creativity and adaptation — Addresses the player from second person while leaving the next choice open. The trade-off is second person can slide into inventing player feelings.

Preliminary Fleuriste assessment — OPTIONAL. Addresses the player from second person while leaving the next choice open. Second person can slide into inventing player feelings.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — Under your palm the door is cold. The latch is already loose.

> Difference and useful situation — Addresses the player from second person while leaving the next choice open.

> When it may worsen the response — Second person can slide into inventing player feelings.

### N051 · 🎭 Their POV

Source reference — Atelier_v3.3_updated-v9.json /prompts/50.

Category — Preferences. Raw source tokens — 385 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 68, 'enabled': False}, '100001': {'position': 68, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Uses the character’s first-person perspective.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_POV_K0, Atelier_Input_AtelierCoT_POV_P0, Atelier_Input_AtelierCoT_POV_P1, Atelier_Mode_POV, POV, POVLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Switching viewpoint in a crowd can confuse who “I” denotes.

Creativity and adaptation — Uses the character’s first-person perspective. The trade-off is switching viewpoint in a crowd can confuse who “I” denotes.

Preliminary Fleuriste assessment — OPTIONAL. Uses the character’s first-person perspective. Switching viewpoint in a crowd can confuse who “I” denotes.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — I see your hand settle on the knob. My office key is still in my pocket.

> Difference and useful situation — Uses the character’s first-person perspective.

> When it may worsen the response — Switching viewpoint in a crowd can confuse who “I” denotes.

### N052 · 📖 Author POV

Source reference — Atelier_v3.3_updated-v9.json /prompts/51.

Category — Preferences. Raw source tokens — 347 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 69, 'enabled': False}, '100001': {'position': 69, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Uses an authorial third-person narrative voice.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_POV_K0, Atelier_Input_AtelierCoT_POV_P0, Atelier_Input_AtelierCoT_POV_P1, Atelier_Mode_POV, POV, POVLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A broad camera can leak knowledge across characters.

Creativity and adaptation — Uses an authorial third-person narrative voice. The trade-off is a broad camera can leak knowledge across characters.

Preliminary Fleuriste assessment — OPTIONAL. Uses an authorial third-person narrative voice. A broad camera can leak knowledge across characters.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — Mara watches Ren rest a hand on the door. Behind it, the fan stops.

> Difference and useful situation — Uses an authorial third-person narrative voice.

> When it may worsen the response — A broad camera can leak knowledge across characters.

### N053 · < 🎮 Who drives the story? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/52.

Category — Preferences. Raw source tokens — 33 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 70, 'enabled': True}, '100001': {'position': 70, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N054 · 🚗 I Take The Wheel

Source reference — Atelier_v3.3_updated-v9.json /prompts/53.

Category — Preferences. Raw source tokens — 448 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 71, 'enabled': False}, '100001': {'position': 71, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Reserves major moves and transitions for the player.

Mechanism and dependencies — Writes Agency, AgencyLabel, Atelier_Input_AtelierCoT_Agency_K0, Atelier_Input_AtelierCoT_Agency_K1, Atelier_Input_AtelierCoT_Agency_P0, Atelier_Input_AtelierCoT_Agency_P1, Atelier_Input_AtelierCoT_Agency_P2, Atelier_Mode_Agency. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Overapplication freezes people who have their own work.

Creativity and adaptation — Reserves major moves and transitions for the player. The trade-off is overapplication freezes people who have their own work.

Preliminary Fleuriste assessment — KEEP. Reserves major moves and transitions for the player. Overapplication freezes people who have their own work.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — The knob shifts under Ren’s hand. Mara waits with the spare key.

> Difference and useful situation — Reserves major moves and transitions for the player.

> When it may worsen the response — Overapplication freezes people who have their own work.

### N055 · 🤝 Collaborative

Source reference — Atelier_v3.3_updated-v9.json /prompts/54.

Category — Preferences. Raw source tokens — 215 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 72, 'enabled': False}, '100001': {'position': 72, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Shares forward motion while preserving the player’s meaningful choices.

Mechanism and dependencies — Writes Agency, AgencyLabel, Atelier_Input_AtelierCoT_Agency_K0, Atelier_Input_AtelierCoT_Agency_K1, Atelier_Input_AtelierCoT_Agency_P0, Atelier_Input_AtelierCoT_Agency_P1, Atelier_Input_AtelierCoT_Agency_P2, Atelier_Mode_Agency. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A vague division of control can let the narrator choose for the player.

Creativity and adaptation — Shares forward motion while preserving the player’s meaningful choices. The trade-off is a vague division of control can let the narrator choose for the player.

Preliminary Fleuriste assessment — KEEP. Shares forward motion while preserving the player’s meaningful choices. A vague division of control can let the narrator choose for the player.

> Illustrative simulation — An independent NPC

> User input — “I wait by the booth while Mara closes up.”

> Possible response without this block — Mara stands at the booth and waits for you.

> Possible response with this block — Mara counts the till while Ren waits. “If you’re staying, I can leave the lights on.”

> Difference and useful situation — Shares forward motion while preserving the player’s meaningful choices.

> When it may worsen the response — A vague division of control can let the narrator choose for the player.

### N056 · 🎢 Take Me For A Ride

Source reference — Atelier_v3.3_updated-v9.json /prompts/55.

Category — Preferences. Raw source tokens — 444 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 73, 'enabled': False}, '100001': {'position': 73, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Lets the narrator introduce and advance external events.

Mechanism and dependencies — Writes Agency, AgencyLabel, Atelier_Input_AtelierCoT_Agency_K0, Atelier_Input_AtelierCoT_Agency_K1, Atelier_Input_AtelierCoT_Agency_P0, Atelier_Input_AtelierCoT_Agency_P1, Atelier_Input_AtelierCoT_Agency_P2, Atelier_Mode_Agency. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A forced transition can carry the player along without consent.

Creativity and adaptation — Lets the narrator introduce and advance external events. The trade-off is a forced transition can carry the player along without consent.

Preliminary Fleuriste assessment — OPTIONAL. Lets the narrator introduce and advance external events. A forced transition can carry the player along without consent.

> Illustrative simulation — An independent NPC

> User input — “I wait by the booth while Mara closes up.”

> Possible response without this block — Mara stands at the booth and waits for you.

> Possible response with this block — The power cuts mid-count. Mara grabs the emergency torch and heads for the fuse box.

> Difference and useful situation — Lets the narrator introduce and advance external events.

> When it may worsen the response — A forced transition can carry the player along without consent.

### N057 · < 💬 Dialogue or prose? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/56.

Category — Preferences. Raw source tokens — 33 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 74, 'enabled': True}, '100001': {'position': 74, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N058 · 💬 All Banter All Day

Source reference — Atelier_v3.3_updated-v9.json /prompts/57.

Category — Preferences. Raw source tokens — 706 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 75, 'enabled': False}, '100001': {'position': 75, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Gives spoken exchanges most of the available space.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Dialogue_K0, Atelier_Input_AtelierCoT_Dialogue_K1, Atelier_Input_AtelierCoT_Dialogue_P0, Atelier_Input_AtelierCoT_Dialogue_P1, Atelier_Input_AtelierCoT_Dialogue_P2, Atelier_Input_Dialogue_K0, Atelier_Input_Dialogue_K1, Atelier_Input_Dialogue_K2, Atelier_Input_Dialogue_K3, Atelier_Input_Dialogue_P0, Atelier_Input_Dialogue_P1, Atelier_Input_Dialogue_P2, Atelier_Input_Dialogue_P3, Atelier_Input_Dialogue_P4, Atelier_Mode_Dialogue, DialogueLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A dialogue ratio can make silence or solitary work implausible.

Creativity and adaptation — Gives spoken exchanges most of the available space. The trade-off is a dialogue ratio can make silence or solitary work implausible.

Preliminary Fleuriste assessment — OPTIONAL. Gives spoken exchanges most of the available space. A dialogue ratio can make silence or solitary work implausible.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — “Corner or middle?” Mara asks. “Think carefully. Jo’s been lobbying for the corner.”

> Difference and useful situation — Gives spoken exchanges most of the available space.

> When it may worsen the response — A dialogue ratio can make silence or solitary work implausible.

### N059 · ⚖️ Mix It Up

Source reference — Atelier_v3.3_updated-v9.json /prompts/58.

Category — Preferences. Raw source tokens — 986 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 76, 'enabled': False}, '100001': {'position': 76, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Balances speech with scene action.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Dialogue_K0, Atelier_Input_AtelierCoT_Dialogue_K1, Atelier_Input_AtelierCoT_Dialogue_P0, Atelier_Input_AtelierCoT_Dialogue_P1, Atelier_Input_AtelierCoT_Dialogue_P2, Atelier_Input_Dialogue_K0, Atelier_Input_Dialogue_K1, Atelier_Input_Dialogue_K2, Atelier_Input_Dialogue_K3, Atelier_Input_Dialogue_P0, Atelier_Input_Dialogue_P1, Atelier_Input_Dialogue_P2, Atelier_Input_Dialogue_P3, Atelier_Input_Dialogue_P4, Atelier_Mode_Dialogue, DialogueLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Overlaps the late reminder and other style contracts.

Creativity and adaptation — Balances speech with scene action. The trade-off is overlaps the late reminder and other style contracts.

Preliminary Fleuriste assessment — MERGE. Balances speech with scene action. Overlaps the late reminder and other style contracts.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — Mara lifts the lid. “Pick before Jo gets back.”

> Difference and useful situation — Balances speech with scene action.

> When it may worsen the response — Overlaps the late reminder and other style contracts.

### N060 · 📝 Show Don't Tell

Source reference — Atelier_v3.3_updated-v9.json /prompts/59.

Category — Preferences. Raw source tokens — 646 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 77, 'enabled': False}, '100001': {'position': 77, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Moves meaning into visible behavior and descriptive prose.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_Dialogue_K0, Atelier_Input_AtelierCoT_Dialogue_K1, Atelier_Input_AtelierCoT_Dialogue_P0, Atelier_Input_AtelierCoT_Dialogue_P1, Atelier_Input_AtelierCoT_Dialogue_P2, Atelier_Input_Dialogue_K0, Atelier_Input_Dialogue_K1, Atelier_Input_Dialogue_K2, Atelier_Input_Dialogue_K3, Atelier_Input_Dialogue_P0, Atelier_Input_Dialogue_P1, Atelier_Input_Dialogue_P2, Atelier_Input_Dialogue_P3, Atelier_Input_Dialogue_P4, Atelier_Mode_Dialogue, DialogueLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Withholding speech can make a talkative character feel evasive.

Creativity and adaptation — Moves meaning into visible behavior and descriptive prose. The trade-off is withholding speech can make a talkative character feel evasive.

Preliminary Fleuriste assessment — OPTIONAL. Moves meaning into visible behavior and descriptive prose. Withholding speech can make a talkative character feel evasive.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — Mara slides a tin across the counter. Your name is on the lid in icing.

> Difference and useful situation — Moves meaning into visible behavior and descriptive prose.

> When it may worsen the response — Withholding speech can make a talkative character feel evasive.

### N061 · < 🗺️ How deep into the world? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/60.

Category — Preferences. Raw source tokens — 35 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 78, 'enabled': True}, '100001': {'position': 78, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N062 · 🗺️ Tell Me Everything

Source reference — Atelier_v3.3_updated-v9.json /prompts/61.

Category — Preferences. Raw source tokens — 481 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 79, 'enabled': False}, '100001': {'position': 79, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Uses local customs and material history to give the setting depth.

Mechanism and dependencies — Writes AtelierCoT_WorldBuilding, WorldBuilding, WorldBuildingLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Unsolicited lore can interrupt a direct question.

Creativity and adaptation — Uses local customs and material history to give the setting depth. The trade-off is unsolicited lore can interrupt a direct question.

Preliminary Fleuriste assessment — OPTIONAL. Uses local customs and material history to give the setting depth. Unsolicited lore can interrupt a direct question.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara points to the brass rail. Regulars tap it twice to order when the bass swallows speech.

> Difference and useful situation — Uses local customs and material history to give the setting depth.

> When it may worsen the response — Unsolicited lore can interrupt a direct question.

### N063 · 🏘️ Some Texture

Source reference — Atelier_v3.3_updated-v9.json /prompts/62.

Category — Preferences. Raw source tokens — 104 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 80, 'enabled': False}, '100001': {'position': 80, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Adds selective setting texture.

Mechanism and dependencies — Writes AtelierCoT_WorldBuilding, WorldBuilding, WorldBuildingLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Duplicates ordinary grounding guidance.

Creativity and adaptation — Adds selective setting texture. The trade-off is duplicates ordinary grounding guidance.

Preliminary Fleuriste assessment — MERGE. Adds selective setting texture. Duplicates ordinary grounding guidance.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara turns the old bell on the till toward you. “That’s what it’s for.”

> Difference and useful situation — Adds selective setting texture.

> When it may worsen the response — Duplicates ordinary grounding guidance.

### N064 · 🎬 Just The Scene

Source reference — Atelier_v3.3_updated-v9.json /prompts/63.

Category — Preferences. Raw source tokens — 300 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 81, 'enabled': False}, '100001': {'position': 81, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Keeps offstage lore out of the live exchange.

Mechanism and dependencies — Writes AtelierCoT_WorldBuilding, WorldBuilding, WorldBuildingLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A world with no incidental detail can feel thin.

Creativity and adaptation — Keeps offstage lore out of the live exchange. The trade-off is a world with no incidental detail can feel thin.

Preliminary Fleuriste assessment — OPTIONAL. Keeps offstage lore out of the live exchange. A world with no incidental detail can feel thin.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara shakes her head and offers you a pen.

> Difference and useful situation — Keeps offstage lore out of the live exchange.

> When it may worsen the response — A world with no incidental detail can feel thin.

### N065 · < 📈 Do characters change? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/64.

Category — Preferences. Raw source tokens — 34 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 82, 'enabled': True}, '100001': {'position': 82, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N066 · 📈 Watch Me Grow

Source reference — Atelier_v3.3_updated-v9.json /prompts/65.

Category — Preferences. Raw source tokens — 482 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 83, 'enabled': False}, '100001': {'position': 83, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Lets a conflict change subsequent behavior and relationships.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_CharDev_K0, Atelier_Input_AtelierCoT_CharDev_K1, Atelier_Input_AtelierCoT_CharDev_P0, Atelier_Input_AtelierCoT_CharDev_P1, Atelier_Input_AtelierCoT_CharDev_P2, Atelier_Mode_Development, CharDev, CharDevLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Change every turn and character traits lose stability.

Creativity and adaptation — Lets a conflict change subsequent behavior and relationships. The trade-off is change every turn and character traits lose stability.

Preliminary Fleuriste assessment — OPTIONAL. Lets a conflict change subsequent behavior and relationships. Change every turn and character traits lose stability.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — “I thought I was helping.” Mara opens the rota. “From now on you initial your own swaps.”

> Difference and useful situation — Lets a conflict change subsequent behavior and relationships.

> When it may worsen the response — Change every turn and character traits lose stability.

### N067 · ↔️ Growth Happens

Source reference — Atelier_v3.3_updated-v9.json /prompts/66.

Category — Preferences. Raw source tokens — 218 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 84, 'enabled': False}, '100001': {'position': 84, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Permits incremental growth when events justify it.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_CharDev_K0, Atelier_Input_AtelierCoT_CharDev_K1, Atelier_Input_AtelierCoT_CharDev_P0, Atelier_Input_AtelierCoT_CharDev_P1, Atelier_Input_AtelierCoT_CharDev_P2, Atelier_Mode_Development, CharDev, CharDevLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A low-information reminder may duplicate progression rules.

Creativity and adaptation — Permits incremental growth when events justify it. The trade-off is a low-information reminder may duplicate progression rules.

Preliminary Fleuriste assessment — MERGE. Permits incremental growth when events justify it. A low-information reminder may duplicate progression rules.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — Mara keeps the shift as posted but writes herself a reminder to call next time.

> Difference and useful situation — Permits incremental growth when events justify it.

> When it may worsen the response — A low-information reminder may duplicate progression rules.

### N068 · 🗿 Set In Stone

Source reference — Atelier_v3.3_updated-v9.json /prompts/67.

Category — Preferences. Raw source tokens — 421 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 85, 'enabled': False}, '100001': {'position': 85, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Keeps personality and established habits stable.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_CharDev_K0, Atelier_Input_AtelierCoT_CharDev_K1, Atelier_Input_AtelierCoT_CharDev_P0, Atelier_Input_AtelierCoT_CharDev_P1, Atelier_Input_AtelierCoT_CharDev_P2, Atelier_Mode_Development, CharDev, CharDevLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Can deny earned change after a major event.

Creativity and adaptation — Keeps personality and established habits stable. The trade-off is can deny earned change after a major event.

Preliminary Fleuriste assessment — OPTIONAL. Keeps personality and established habits stable. Can deny earned change after a major event.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — “I’ve always done the rota this way.” Mara folds it and slips it back in her pocket.

> Difference and useful situation — Keeps personality and established habits stable.

> When it may worsen the response — Can deny earned change after a major event.

### N069 · < 🌐 What logic does the world run on? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/68.

Category — Preferences. Raw source tokens — 34 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 86, 'enabled': True}, '100001': {'position': 86, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N070 · 📖 Literary

Source reference — Atelier_v3.3_updated-v9.json /prompts/69.

Category — Preferences. Raw source tokens — 1029 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 87, 'enabled': False}, '100001': {'position': 87, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Uses thematic links and motifs to select meaningful details.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_GenreStyleBias_K0, Atelier_Input_AtelierCoT_GenreStyleBias_K2, Atelier_Input_AtelierCoT_GenreStyleBias_P0, Atelier_Input_AtelierCoT_GenreStyleBias_P1, Atelier_Input_AtelierCoT_WorldLogic_K0, Atelier_Input_AtelierCoT_WorldLogic_K1, Atelier_Input_AtelierCoT_WorldLogic_P0, Atelier_Input_AtelierCoT_WorldLogic_P1, Atelier_Input_AtelierCoT_WorldLogic_P2, Atelier_Input_GenreStyleBias_K0, Atelier_Input_GenreStyleBias_K1, Atelier_Input_GenreStyleBias_K2, Atelier_Input_GenreStyleBias_K4, Atelier_Input_GenreStyleBias_P0, Atelier_Input_GenreStyleBias_P1, Atelier_Input_GenreStyleBias_P2, Atelier_Input_GenreStyleBias_P3, Atelier_Input_WorldLogic_K0, Atelier_Input_WorldLogic_K1, Atelier_Input_WorldLogic_K2, Atelier_Input_WorldLogic_K3, Atelier_Input_WorldLogic_P0, Atelier_Input_WorldLogic_P1, Atelier_Input_WorldLogic_P2, Atelier_Input_WorldLogic_P3, Atelier_Input_WorldLogic_P4, Atelier_Mode_World, GenreStyleBiasLabel, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A recurring motif can turn coincidence into apparent proof.

Creativity and adaptation — Uses thematic links and motifs to select meaningful details. The trade-off is a recurring motif can turn coincidence into apparent proof.

Preliminary Fleuriste assessment — OPTIONAL. Uses thematic links and motifs to select meaningful details. A recurring motif can turn coincidence into apparent proof.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — The flood stopped at the pencil line where Mara once marked the club’s first rising tide.

> Difference and useful situation — Uses thematic links and motifs to select meaningful details.

> When it may worsen the response — A recurring motif can turn coincidence into apparent proof.

### N071 · 🌍 Grounded

Source reference — Atelier_v3.3_updated-v9.json /prompts/70.

Category — Preferences. Raw source tokens — 992 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 88, 'enabled': False}, '100001': {'position': 88, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Requires ordinary causal and evidentiary support.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_GenreStyleBias_K0, Atelier_Input_AtelierCoT_GenreStyleBias_K2, Atelier_Input_AtelierCoT_GenreStyleBias_P0, Atelier_Input_AtelierCoT_GenreStyleBias_P1, Atelier_Input_AtelierCoT_WorldLogic_K0, Atelier_Input_AtelierCoT_WorldLogic_K1, Atelier_Input_AtelierCoT_WorldLogic_P0, Atelier_Input_AtelierCoT_WorldLogic_P1, Atelier_Input_AtelierCoT_WorldLogic_P2, Atelier_Input_GenreStyleBias_K0, Atelier_Input_GenreStyleBias_K1, Atelier_Input_GenreStyleBias_K4, Atelier_Input_GenreStyleBias_P0, Atelier_Input_GenreStyleBias_P1, Atelier_Input_GenreStyleBias_P2, Atelier_Input_WorldLogic_K0, Atelier_Input_WorldLogic_K1, Atelier_Input_WorldLogic_K2, Atelier_Input_WorldLogic_K4, Atelier_Input_WorldLogic_P0, Atelier_Input_WorldLogic_P1, Atelier_Input_WorldLogic_P2, Atelier_Input_WorldLogic_P3, Atelier_Mode_World, GenreStyleBiasLabel, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Over-literal realism can flatten a deliberately surreal premise.

Creativity and adaptation — Requires ordinary causal and evidentiary support. The trade-off is over-literal realism can flatten a deliberately surreal premise.

Preliminary Fleuriste assessment — KEEP. Requires ordinary causal and evidentiary support. Over-literal realism can flatten a deliberately surreal premise.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “Blue means staff guest. Check the till camera if you want a time.”

> Difference and useful situation — Requires ordinary causal and evidentiary support.

> When it may worsen the response — Over-literal realism can flatten a deliberately surreal premise.

### N072 · ✨ Genre Logic

Source reference — Atelier_v3.3_updated-v9.json /prompts/71.

Category — Preferences. Raw source tokens — 894 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 89, 'enabled': False}, '100001': {'position': 89, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Uses the expectations of the agreed genre when ordinary reality is insufficient.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_GenreStyleBias_P0, Atelier_Input_AtelierCoT_WorldLogic_K0, Atelier_Input_AtelierCoT_WorldLogic_K1, Atelier_Input_AtelierCoT_WorldLogic_P0, Atelier_Input_AtelierCoT_WorldLogic_P1, Atelier_Input_AtelierCoT_WorldLogic_P2, Atelier_Input_GenreStyleBias_K0, Atelier_Input_GenreStyleBias_K1, Atelier_Input_GenreStyleBias_K3, Atelier_Input_GenreStyleBias_P0, Atelier_Input_GenreStyleBias_P1, Atelier_Input_GenreStyleBias_P2, Atelier_Input_WorldLogic_K0, Atelier_Input_WorldLogic_K1, Atelier_Input_WorldLogic_K3, Atelier_Input_WorldLogic_P0, Atelier_Input_WorldLogic_P1, Atelier_Input_WorldLogic_P2, Atelier_Mode_World, GenreStyleBiasLabel, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Invented genre rules must be established before they decide a mystery.

Creativity and adaptation — Uses the expectations of the agreed genre when ordinary reality is insufficient. The trade-off is invented genre rules must be established before they decide a mystery.

Preliminary Fleuriste assessment — OPTIONAL. Uses the expectations of the agreed genre when ordinary reality is insufficient. Invented genre rules must be established before they decide a mystery.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “In this town a band changes blue when someone breaks a promise. It doesn’t say which promise.”

> Difference and useful situation — Uses the expectations of the agreed genre when ordinary reality is insufficient.

> When it may worsen the response — Invented genre rules must be established before they decide a mystery.

### N073 · ⚡ Anime

Source reference — Atelier_v3.3_updated-v9.json /prompts/72.

Category — Preferences. Raw source tokens — 1004 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 90, 'enabled': False}, '100001': {'position': 90, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Heightens emotion and staging in an anime register.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_GenreStyleBias_K0, Atelier_Input_AtelierCoT_GenreStyleBias_K1, Atelier_Input_AtelierCoT_GenreStyleBias_P0, Atelier_Input_AtelierCoT_GenreStyleBias_P1, Atelier_Input_AtelierCoT_WorldLogic_K0, Atelier_Input_AtelierCoT_WorldLogic_K1, Atelier_Input_AtelierCoT_WorldLogic_P0, Atelier_Input_AtelierCoT_WorldLogic_P1, Atelier_Input_AtelierCoT_WorldLogic_P2, Atelier_Input_GenreStyleBias_K0, Atelier_Input_GenreStyleBias_K1, Atelier_Input_GenreStyleBias_K2, Atelier_Input_GenreStyleBias_K4, Atelier_Input_GenreStyleBias_P0, Atelier_Input_GenreStyleBias_P1, Atelier_Input_GenreStyleBias_P2, Atelier_Input_GenreStyleBias_P3, Atelier_Input_WorldLogic_K0, Atelier_Input_WorldLogic_K1, Atelier_Input_WorldLogic_K3, Atelier_Input_WorldLogic_P0, Atelier_Input_WorldLogic_P1, Atelier_Input_WorldLogic_P2, Atelier_Mode_World, GenreStyleBiasLabel, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Spectacle can eclipse an intimate conversation.

Creativity and adaptation — Heightens emotion and staging in an anime register. The trade-off is spectacle can eclipse an intimate conversation.

Preliminary Fleuriste assessment — OPTIONAL. Heightens emotion and staging in an anime register. Spectacle can eclipse an intimate conversation.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara lifts the dead microphone like a championship trophy. The front row cheers before she speaks.

> Difference and useful situation — Heightens emotion and staging in an anime register.

> When it may worsen the response — Spectacle can eclipse an intimate conversation.

### N074 · 🎮 Video Game

Source reference — Atelier_v3.3_updated-v9.json /prompts/73.

Category — Preferences. Raw source tokens — 955 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 91, 'enabled': False}, '100001': {'position': 91, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Makes scene logic resemble visible game interactions and progression.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_GenreStyleBias_K0, Atelier_Input_AtelierCoT_GenreStyleBias_P0, Atelier_Input_AtelierCoT_GenreStyleBias_P1, Atelier_Input_AtelierCoT_WorldLogic_K0, Atelier_Input_AtelierCoT_WorldLogic_K1, Atelier_Input_AtelierCoT_WorldLogic_P0, Atelier_Input_AtelierCoT_WorldLogic_P1, Atelier_Input_AtelierCoT_WorldLogic_P2, Atelier_Input_GenreStyleBias_K0, Atelier_Input_GenreStyleBias_K1, Atelier_Input_GenreStyleBias_K4, Atelier_Input_GenreStyleBias_P0, Atelier_Input_GenreStyleBias_P1, Atelier_Input_GenreStyleBias_P2, Atelier_Input_WorldLogic_K0, Atelier_Input_WorldLogic_K1, Atelier_Input_WorldLogic_K3, Atelier_Input_WorldLogic_P0, Atelier_Input_WorldLogic_P1, Atelier_Input_WorldLogic_P2, Atelier_Mode_World, GenreStyleBiasLabel, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Interfaces can feel intrusive outside a game-like premise.

Creativity and adaptation — Makes scene logic resemble visible game interactions and progression. The trade-off is interfaces can feel intrusive outside a game-like premise.

Preliminary Fleuriste assessment — OPTIONAL. Makes scene logic resemble visible game interactions and progression. Interfaces can feel intrusive outside a game-like premise.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — A red diode blinks on the reader. STAFF PASS REQUIRED.

> Difference and useful situation — Makes scene logic resemble visible game interactions and progression.

> When it may worsen the response — Interfaces can feel intrusive outside a game-like premise.

### N075 · < 🖥️ How should the text look? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/74.

Category — Preferences. Raw source tokens — 34 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 93, 'enabled': True}, '100001': {'position': 93, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N076 · 🎨 Character Colours

Source reference — Atelier_v3.3_updated-v9.json /prompts/75.

Category — Preferences. Raw source tokens — 432 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 94, 'enabled': False}, '100001': {'position': 94, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Assigns visible speaker colors for tracking dialogue.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_VisualStyle_K0, Atelier_Input_AtelierCoT_VisualStyle_P0, Atelier_Input_AtelierCoT_VisualStyle_P1, Atelier_Input_VisualStyle_K0, Atelier_Input_VisualStyle_P0, Atelier_Input_VisualStyle_P1, Atelier_Mode_Visual, VisualStyleLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Color alone is inaccessible and markup may leak into chat.

Creativity and adaptation — Assigns visible speaker colors for tracking dialogue. The trade-off is color alone is inaccessible and markup may leak into chat.

Preliminary Fleuriste assessment — OPTIONAL. Assigns visible speaker colors for tracking dialogue. Color alone is inaccessible and markup may leak into chat.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara’s “Barely!” appears in her assigned color above the bar chatter.

> Difference and useful situation — Assigns visible speaker colors for tracking dialogue.

> When it may worsen the response — Color alone is inaccessible and markup may leak into chat.

### N077 · ✨ Immersive Formatting

Source reference — Atelier_v3.3_updated-v9.json /prompts/76.

Category — Preferences. Raw source tokens — 874 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 95, 'enabled': False}, '100001': {'position': 95, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Uses styled artifacts and presentation to support immersion.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_VisualStyle_K0, Atelier_Input_AtelierCoT_VisualStyle_P0, Atelier_Input_AtelierCoT_VisualStyle_P1, Atelier_Input_VisualStyle_K0, Atelier_Input_VisualStyle_P0, Atelier_Input_VisualStyle_P1, Atelier_Mode_Visual, VisualStyleLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Decorative HTML can crowd out the conversation.

Creativity and adaptation — Uses styled artifacts and presentation to support immersion. The trade-off is decorative HTML can crowd out the conversation.

Preliminary Fleuriste assessment — OPTIONAL. Uses styled artifacts and presentation to support immersion. Decorative HTML can crowd out the conversation.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — The till screen flashes a miniature order slip reading TWO WATERS, NO ICE.

> Difference and useful situation — Uses styled artifacts and presentation to support immersion.

> When it may worsen the response — Decorative HTML can crowd out the conversation.

### N078 · 📄 Plain Text

Source reference — Atelier_v3.3_updated-v9.json /prompts/77.

Category — Preferences. Raw source tokens — 345 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 96, 'enabled': False}, '100001': {'position': 96, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Requests plain text output.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_VisualStyle_K0, Atelier_Input_AtelierCoT_VisualStyle_P0, Atelier_Input_AtelierCoT_VisualStyle_P1, Atelier_Input_VisualStyle_K0, Atelier_Input_VisualStyle_P0, Atelier_Input_VisualStyle_P1, Atelier_Mode_Visual, VisualStyleLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Can conflict with mandatory scratchpad or dice markup.

Creativity and adaptation — Requests plain text output. The trade-off is can conflict with mandatory scratchpad or dice markup.

Preliminary Fleuriste assessment — OPTIONAL. Requests plain text output. Can conflict with mandatory scratchpad or dice markup.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara writes on a coaster. “Too loud. Talk outside?”

> Difference and useful situation — Requests plain text output.

> When it may worsen the response — Can conflict with mandatory scratchpad or dice markup.

### N079 · === ⚙️ System ===

Source reference — Atelier_v3.3_updated-v9.json /prompts/78.

Category — System. Raw source tokens — 16 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 102, 'enabled': True}, '100001': {'position': 102, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N080 · 🗒️ Scene Scratchpad

Source reference — Atelier_v3.3_updated-v9.json /prompts/79.

Category — System. Raw source tokens — 1107 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 125, 'enabled': False}, '100001': {'position': 122, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Appends an editable scene-state record for future turns.

Mechanism and dependencies — Reads Atelier_CutawayPolicy, Atelier_DevelopmentPolicy, Atelier_GrudgePolicy, Atelier_InteriorityPolicy, Atelier_OffstagePolicy, Atelier_ScratchContents, Atelier_ScratchFormat, Atelier_ScratchPerspective. Potential variable providers across enabled and disabled definitions — N007, N106, N133. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Visible notes can spoil secrets. Stripping older notes can break continuity.

Creativity and adaptation — Appends an editable scene-state record for future turns. The trade-off is visible notes can spoil secrets. Stripping older notes can break continuity.

Preliminary Fleuriste assessment — OPTIONAL. Appends an editable scene-state record for future turns. Visible notes can spoil secrets. Stripping older notes can break continuity.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — Mara shrugs. The scene note records: Ren suspects the DJ. Witness unknown.

> Difference and useful situation — Appends an editable scene-state record for future turns.

> When it may worsen the response — Visible notes can spoil secrets. Stripping older notes can break continuity.

### N081 · Main Prompt

Source reference — Atelier_v3.3_updated-v9.json /prompts/80.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 128, 'enabled': True}, '100001': {'position': 132, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Retains an empty definition slot.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Retains an empty definition slot. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — REMOVE. Retains an empty definition slot. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### N082 · Auxiliary Prompt

Source reference — Atelier_v3.3_updated-v9.json /prompts/81.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 129, 'enabled': True}, '100001': {'position': 136, 'enabled': False}}.

Injection — role 'system', position 0, depth 0, order 100, marker False. Triggers [].

Purpose and roleplay effect — Retains an empty definition slot.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Retains an empty definition slot. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — REMOVE. Retains an empty definition slot. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### N083 · Chat Examples

Source reference — Atelier_v3.3_updated-v9.json /prompts/82.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 130, 'enabled': True}, '100001': {'position': 126, 'enabled': True}}.

Injection — role '', position 0, depth 0, order 100, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### N084 · Post-History Instructions

Source reference — Atelier_v3.3_updated-v9.json /prompts/83.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 131, 'enabled': True}, '100001': {'position': 135, 'enabled': False}}.

Injection — role 'system', position 0, depth 0, order 100, marker False. Triggers [].

Purpose and roleplay effect — Retains an empty definition slot.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Retains an empty definition slot. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — REMOVE. Retains an empty definition slot. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### N085 · Chat History

Source reference — Atelier_v3.3_updated-v9.json /prompts/84.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 132, 'enabled': True}, '100001': {'position': 128, 'enabled': True}}.

Injection — role '', position 0, depth 0, order 100, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### N086 · World Info (after)

Source reference — Atelier_v3.3_updated-v9.json /prompts/85.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 133, 'enabled': True}, '100001': {'position': 127, 'enabled': True}}.

Injection — role '', position 0, depth 0, order 100, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### N087 · World Info (before)

Source reference — Atelier_v3.3_updated-v9.json /prompts/86.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 134, 'enabled': True}, '100001': {'position': 124, 'enabled': True}}.

Injection — role '', position 0, depth 0, order 100, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### N088 · Enhance Definitions

Source reference — Atelier_v3.3_updated-v9.json /prompts/87.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 135, 'enabled': True}, '100001': {'position': 134, 'enabled': False}}.

Injection — role 'system', position 0, depth 0, order 100, marker False. Triggers [].

Purpose and roleplay effect — Retains an empty definition slot.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Retains an empty definition slot. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — REMOVE. Retains an empty definition slot. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### N089 · Char Description

Source reference — Atelier_v3.3_updated-v9.json /prompts/88.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 136, 'enabled': False}, '100001': {'position': 139, 'enabled': False}}.

Injection — role '', position 0, depth 0, order 100, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### N090 · Char Personality

Source reference — Atelier_v3.3_updated-v9.json /prompts/89.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 137, 'enabled': False}, '100001': {'position': 137, 'enabled': False}}.

Injection — role '', position 0, depth 0, order 100, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### N091 · Scenario

Source reference — Atelier_v3.3_updated-v9.json /prompts/90.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 138, 'enabled': False}, '100001': {'position': 138, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### N092 · Persona Description

Source reference — Atelier_v3.3_updated-v9.json /prompts/91.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 139, 'enabled': False}, '100001': {'position': 133, 'enabled': False}}.

Injection — role '', position 0, depth 0, order 100, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### N093 · < 🎯 How does the world treat you? >

Source reference — Atelier_v3.3_updated-v9.json /prompts/92.

Category — Preferences. Raw source tokens — 35 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 33, 'enabled': True}, '100001': {'position': 33, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N094 · 🥊 Make Me Believe It

Source reference — Atelier_v3.3_updated-v9.json /prompts/93.

Category — Preferences. Raw source tokens — 1299 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 34, 'enabled': False}, '100001': {'position': 34, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Makes the world resistant to easy validation and asks for earned credibility.

Mechanism and dependencies — Writes AtelierCoT_Bias, Atelier_BiasMode, Atelier_BiasSource, Atelier_Bias_Consequences, Atelier_Bias_Experience, Atelier_Bias_Premise, Atelier_Bias_Reminder, Atelier_Bias_SelfInterest, Atelier_Bias_Story, Bias, BiasLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Reflexive disbelief can make even a trusted friend hostile.

Creativity and adaptation — Makes the world resistant to easy validation and asks for earned credibility. The trade-off is reflexive disbelief can make even a trusted friend hostile.

Preliminary Fleuriste assessment — SIMPLIFY. Makes the world resistant to easy validation and asks for earned credibility. Reflexive disbelief can make even a trusted friend hostile.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “Half the room had blue bands. Show me who saw him at the office.”

> Difference and useful situation — Makes the world resistant to easy validation and asks for earned credibility.

> When it may worsen the response — Reflexive disbelief can make even a trusted friend hostile.

### N095 · ⚖️ Honest World

Source reference — Atelier_v3.3_updated-v9.json /prompts/94.

Category — Preferences. Raw source tokens — 1142 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 35, 'enabled': False}, '100001': {'position': 35, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Weighs evidence and character interests without granting the player automatic vindication.

Mechanism and dependencies — Writes AtelierCoT_Bias, Atelier_BiasMode, Atelier_BiasSource, Atelier_Bias_Consequences, Atelier_Bias_Experience, Atelier_Bias_Premise, Atelier_Bias_Reminder, Atelier_Bias_SelfInterest, Atelier_Bias_Story, Bias, BiasLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Repeated demands for proof can turn friendly talk into a deposition.

Creativity and adaptation — Weighs evidence and character interests without granting the player automatic vindication. The trade-off is repeated demands for proof can turn friendly talk into a deposition.

Preliminary Fleuriste assessment — KEEP. Weighs evidence and character interests without granting the player automatic vindication. Repeated demands for proof can turn friendly talk into a deposition.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “I saw him at the booth. I never saw who had the envelope.”

> Difference and useful situation — Weighs evidence and character interests without granting the player automatic vindication.

> When it may worsen the response — Repeated demands for proof can turn friendly talk into a deposition.

### N096 · 🌤️ Wind At Your Back

Source reference — Atelier_v3.3_updated-v9.json /prompts/95.

Category — Preferences. Raw source tokens — 1102 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 36, 'enabled': False}, '100001': {'position': 36, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Tilts coincidences and social reactions toward the player.

Mechanism and dependencies — Writes AtelierCoT_Bias, Atelier_BiasMode, Atelier_BiasSource, Atelier_Bias_Consequences, Atelier_Bias_Experience, Atelier_Bias_Premise, Atelier_Bias_Reminder, Atelier_Bias_SelfInterest, Atelier_Bias_Story, Bias, BiasLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Convenient witnesses can reward unsupported guesses.

Creativity and adaptation — Tilts coincidences and social reactions toward the player. The trade-off is convenient witnesses can reward unsupported guesses.

Preliminary Fleuriste assessment — OPTIONAL. Tilts coincidences and social reactions toward the player. Convenient witnesses can reward unsupported guesses.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “It only proves he got in. But Jo kept the door list for you.”

> Difference and useful situation — Tilts coincidences and social reactions toward the player.

> When it may worsen the response — Convenient witnesses can reward unsupported guesses.

### N097 · 🧬 Living World

Source reference — Atelier_v3.3_updated-v9.json /prompts/96.

Category — Core. Raw source tokens — 1650 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 122, 'enabled': True}, '100001': None}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Continues the world’s activity across a dramatic beat or pause.

Mechanism and dependencies — Reads Atelier_CutawayPolicy, Atelier_GrudgePolicy, Atelier_HandoffPolicy, Atelier_OffstagePolicy, Atelier_StoryPolicy, Atelier_ToneHumorPolicy, Atelier_TonePolicy, Atelier_TransitionPolicy. Potential variable providers across enabled and disabled definitions — N007, N106, N133. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A forced new event can trample a moment the player wants to hold.

Creativity and adaptation — Continues the world’s activity across a dramatic beat or pause. The trade-off is a forced new event can trample a moment the player wants to hold.

Preliminary Fleuriste assessment — KEEP. Continues the world’s activity across a dramatic beat or pause. A forced new event can trample a moment the player wants to hold.

> Illustrative simulation — An independent NPC

> User input — “I wait by the booth while Mara closes up.”

> Possible response without this block — Mara stands at the booth and waits for you.

> Possible response with this block — Mara locks the till. Across the floor, Jo starts loading the van without waiting for her.

> Difference and useful situation — Continues the world’s activity across a dramatic beat or pause.

> When it may worsen the response — A forced new event can trample a moment the player wants to hold.

### N098 · 🎲 RP Logic

Source reference — Atelier_v3.3_updated-v9.json /prompts/97.

Category — Preferences. Raw source tokens — 1399 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 92, 'enabled': True}, '100001': {'position': 92, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Treats uncertainty and fictional capabilities as playable constraints.

Mechanism and dependencies — Writes Atelier_Input_AtelierCoT_GenreStyleBias_K0, Atelier_Input_AtelierCoT_GenreStyleBias_K1, Atelier_Input_AtelierCoT_GenreStyleBias_P0, Atelier_Input_AtelierCoT_GenreStyleBias_P1, Atelier_Input_AtelierCoT_GenreStyleBias_P2, Atelier_Input_AtelierCoT_WorldLogic_K0, Atelier_Input_AtelierCoT_WorldLogic_K1, Atelier_Input_AtelierCoT_WorldLogic_P0, Atelier_Input_AtelierCoT_WorldLogic_P1, Atelier_Input_AtelierCoT_WorldLogic_P2, Atelier_Input_GenreStyleBias_K0, Atelier_Input_GenreStyleBias_K1, Atelier_Input_GenreStyleBias_K2, Atelier_Input_GenreStyleBias_K3, Atelier_Input_GenreStyleBias_P0, Atelier_Input_GenreStyleBias_P1, Atelier_Input_GenreStyleBias_P2, Atelier_Input_GenreStyleBias_P3, Atelier_Input_GenreStyleBias_P4, Atelier_Input_WorldLogic_K0, Atelier_Input_WorldLogic_K1, Atelier_Input_WorldLogic_K2, Atelier_Input_WorldLogic_K3, Atelier_Input_WorldLogic_P0, Atelier_Input_WorldLogic_P1, Atelier_Input_WorldLogic_P2, Atelier_Input_WorldLogic_P3, Atelier_Input_WorldLogic_P4, Atelier_Mode_World, GenreStyleBiasLabel, WorldLogicLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Bolting on dice can resolve uncertainty the scene already settled.

Creativity and adaptation — Treats uncertainty and fictional capabilities as playable constraints. The trade-off is bolting on dice can resolve uncertainty the scene already settled.

Preliminary Fleuriste assessment — OPTIONAL. Treats uncertainty and fictional capabilities as playable constraints. Bolting on dice can resolve uncertainty the scene already settled.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “The band gets you backstage. To put him in the office, you still need a witness.”

> Difference and useful situation — Treats uncertainty and fictional capabilities as playable constraints.

> When it may worsen the response — Bolting on dice can resolve uncertainty the scene already settled.

### N099 · === 🧠 What should I think about? ===

Source reference — Atelier_v3.3_updated-v9.json /prompts/98.

Category — Preferences. Raw source tokens — 120 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 97, 'enabled': True}, '100001': {'position': 97, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N100 · 💭 Think about the whole scene.

Source reference — Atelier_v3.3_updated-v9.json /prompts/99.

Category — Preferences. Raw source tokens — 109 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 98, 'enabled': False}, '100001': {'position': 98, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Selects whole-scene planning, including individual priorities and the handoff.

Mechanism and dependencies — Writes AtelierCoTChoice, AtelierCoTLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Over-planning a quiet beat can make every background person perform.

Creativity and adaptation — Selects whole-scene planning, including individual priorities and the handoff. The trade-off is over-planning a quiet beat can make every background person perform.

Preliminary Fleuriste assessment — OPTIONAL. Selects whole-scene planning, including individual priorities and the handoff. Over-planning a quiet beat can make every background person perform.

> Illustrative configuration simulation

> Whole selected → compiler sets a shared-scene plan → Mara counts money while Jo loads the van.

> Useful when this feature is selected. Over-planning a quiet beat can make every background person perform.

### N101 · 📖 Think about the story.

Source reference — Atelier_v3.3_updated-v9.json /prompts/100.

Category — Preferences. Raw source tokens — 99 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 99, 'enabled': False}, '100001': {'position': 99, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Selects a narrative focus on beat development and continuity.

Mechanism and dependencies — Writes AtelierCoTChoice, AtelierCoTLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Narrative shape can reward an unearned clue or premature climax.

Creativity and adaptation — Selects a narrative focus on beat development and continuity. The trade-off is narrative shape can reward an unearned clue or premature climax.

Preliminary Fleuriste assessment — OPTIONAL. Selects a narrative focus on beat development and continuity. Narrative shape can reward an unearned clue or premature climax.

> Illustrative configuration simulation

> Story selected → compiler emphasizes the beat → the flood mark leads naturally from till to booth.

> Useful when this feature is selected. Narrative shape can reward an unearned clue or premature climax.

### N102 · 🎭 Think about the characters.

Source reference — Atelier_v3.3_updated-v9.json /prompts/101.

Category — Preferences. Raw source tokens — 106 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 100, 'enabled': False}, '100001': {'position': 100, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Selects character psychology and embodiment as the planning lens.

Mechanism and dependencies — Writes AtelierCoTChoice, AtelierCoTLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Mandating visible motive in every reply can overexplain subtext.

Creativity and adaptation — Selects character psychology and embodiment as the planning lens. The trade-off is mandating visible motive in every reply can overexplain subtext.

Preliminary Fleuriste assessment — OPTIONAL. Selects character psychology and embodiment as the planning lens. Mandating visible motive in every reply can overexplain subtext.

> Illustrative configuration simulation

> Characters selected → Mara protects Jo’s shift because rent is due, even while acknowledging Ren’s hurt.

> Useful when this feature is selected. Mandating visible motive in every reply can overexplain subtext.

### N103 · 🧭 Think about me

Source reference — Atelier_v3.3_updated-v9.json /prompts/102.

Category — Preferences. Raw source tokens — 96 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 101, 'enabled': False}, '100001': {'position': 101, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Selects interpretation of the player’s supplied contribution.

Mechanism and dependencies — Writes AtelierCoTChoice, AtelierCoTLabel. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Over-attention to player signals can counteract independent NPC priorities.

Creativity and adaptation — Selects interpretation of the player’s supplied contribution. The trade-off is over-attention to player signals can counteract independent NPC priorities.

Preliminary Fleuriste assessment — OPTIONAL. Selects interpretation of the player’s supplied contribution. Over-attention to player signals can counteract independent NPC priorities.

> Illustrative configuration simulation

> Me selected → the hand resting on the door is treated as contact alone. Mara waits.

> Useful when this feature is selected. Over-attention to player signals can counteract independent NPC priorities.

### N104 · 🧭 Assistant Planning & Rules

Source reference — Atelier_v3.3_updated-v9.json /prompts/103.

Category — System. Raw source tokens — 3480 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 141, 'enabled': True}, '100001': {'position': 129, 'enabled': True}}.

Injection — role 'assistant', position 1, depth 0, order 200, marker False. Triggers [].

Purpose and roleplay effect — Places the compiled planning focus and adherence instructions in an assistant-role injection close to generation. Continuations and held tasks have special paths.

Mechanism and dependencies — Writes AtelierCoTGenerationType. Reads ARCustomEffective, ARNarratorEffective, ARProseEffective, ASDDiceInputs, AtelierCoT, Atelier_AgencyReminder, Atelier_DevelopmentReminder, Atelier_HandoffPolicy, Atelier_LengthPolicy, Atelier_OutcomeReminder, Atelier_POVReminder, Atelier_PhysicsPolicy, Atelier_PresentationReminder, Atelier_StakesReminder, Atelier_TransitionPolicy. Conditional gates include .AtelierCoT, .ACRHold, {{.AtelierCoTGenerationType == continue, .ASDActive, {{.ASDVisibility == visible, .ACRHold. The complete conditions are recorded in inventory JSON. Potential variable providers across enabled and disabled definitions — N004, N007, N106, N133, N134. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A high-salience self-instruction may outweigh a lighter style dial. Legacy priority has no direct Loom field.

Creativity and adaptation — Places the compiled planning focus and adherence instructions in an assistant-role injection close to generation. Continuations and held tasks have special paths. The trade-off is a high-salience self-instruction may outweigh a lighter style dial. Legacy priority has no direct Loom field.

Preliminary Fleuriste assessment — SIMPLIFY. Places the compiled planning focus and adherence instructions in an assistant-role injection close to generation. Continuations and held tasks have special paths. A high-salience self-instruction may outweigh a lighter style dial. Legacy priority has no direct Loom field.

> Illustrative configuration simulation

> Active focus on a new scene → full planning brief. Unfinished generation → continue the existing beat.

> Useful when this feature is selected. A high-salience self-instruction may outweigh a lighter style dial. Legacy priority has no direct Loom field.

### N105 · 📋 Settings Reminder

Source reference — Atelier_v3.3_updated-v9.json /prompts/104.

Category — Core. Raw source tokens — 3848 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 142, 'enabled': True}, '100001': {'position': 130, 'enabled': True}}.

Injection — role 'user', position 1, depth 0, order 201, marker False. Triggers [].

Purpose and roleplay effect — Presents a late user-role reminder of active dials, craft suggestions and behavioral rules. Some admonitions are literal even before state expansion.

Mechanism and dependencies — Reads ARDialogue, ARMode, ARModeCount, ARVAuthor, ARVOpening, ARVOpeningSize, ARVParagraphs, ARVRhythm, ARVSentences, AtelierCoTLabel, Atelier_AgencyReminder, Atelier_DevelopmentReminder, Atelier_HandoffPolicy, Atelier_LengthPolicy, Atelier_OutcomeReminder, Atelier_POVReminder, Atelier_PresentationReminder, Atelier_ResolvedBiasLabel, Atelier_ResolvedLabel_Agency, Atelier_ResolvedLabel_Development, Atelier_ResolvedLabel_Dialogue, Atelier_ResolvedLabel_Humor, Atelier_ResolvedLabel_Length, Atelier_ResolvedLabel_POV, Atelier_ResolvedLabel_Stakes, Atelier_ResolvedLabel_Tone, Atelier_ResolvedLabel_Violence, Atelier_ResolvedLabel_Visual, Atelier_ResolvedLabel_World, Atelier_StakesReminder, Atelier_TransitionPolicy, GenreStyleBiasLabel, RomanceLabel, SensoryLabel, SmutLabel, UnrestrictedLabel, WorldBuildingLabel. Conditional gates include .ARActive, .ARReady, .ARLockDialogue, .ARDialogueRules, .ARProseRules, .ARNarrator, .ARActive, !.ARReady, .ARModeConflict, !.ARModeChosen, .ARVActive, {{.ARVGenerationType == continue, .ASDActive, {{.ASDVisibility == visible, {{.ASDModeCount > 1, .ARActive. The complete conditions are recorded in inventory JSON. Potential variable providers across enabled and disabled definitions — N007, N011, N021, N022, N023, N029, N030, N031, N041, N042, N043, N062, N063, N064, N070, N071, N072, N073, N074, N098, N100, N101, N102, N103, N106, N110, N111, N112, N113, N131, N132, N133, N138. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Its blanket warning can override the intended dialogue mix or make friendly characters reflexively skeptical.

Creativity and adaptation — Presents a late user-role reminder of active dials, craft suggestions and behavioral rules. Some admonitions are literal even before state expansion. The trade-off is its blanket warning can override the intended dialogue mix or make friendly characters reflexively skeptical.

Preliminary Fleuriste assessment — SIMPLIFY. Presents a late user-role reminder of active dials, craft suggestions and behavioral rules. Some admonitions are literal even before state expansion. Its blanket warning can override the intended dialogue mix or make friendly characters reflexively skeptical.

> Illustrative configuration simulation

> Dialogue-heavy selection → spoken lines get more space, yet the reminder still discourages dialogue-dominated turns.

> Useful when this feature is selected. Its blanket warning can override the intended dialogue mix or make friendly characters reflexively skeptical.

### N106 · 🧩 Resolve Core Rules

Source reference — Atelier_v3.3_updated-v9.json /prompts/105.

Category — System. Raw source tokens — 4929 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 106, 'enabled': True}, '100001': {'position': 106, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Resolves named policy fragments, including indirect lookups, into final slots read by premise, output rules and planning.

Mechanism and dependencies — Writes AtelierCoT_Agency, AtelierCoT_CharDev, AtelierCoT_Dialogue, AtelierCoT_GenreStyleBias, AtelierCoT_Humor, AtelierCoT_POV, AtelierCoT_ResponseLen, AtelierCoT_Stakes, AtelierCoT_Tone, AtelierCoT_Violence, AtelierCoT_VisualStyle, AtelierCoT_WorldLogic, Atelier_AgencyPolicy, Atelier_AgencyReminder, Atelier_BiasStakesPolicy, Atelier_CanonPolicy, Atelier_ComicBreather, Atelier_ComicCluster, Atelier_ComicRegister, Atelier_ComicRoute, Atelier_ConsequencePolicy, Atelier_CoreBias, Atelier_CutawayPolicy, Atelier_DevelopmentPolicy, Atelier_DevelopmentReminder, Atelier_DialogueEnergy, Atelier_DialogueHeading, Atelier_EmotionPolicy, Atelier_ExperiencePolicy, Atelier_FormattingPolicy, Atelier_GoodwillPolicy, Atelier_GrudgePolicy, Atelier_HandoffPolicy, Atelier_HumorPolicy, Atelier_InteriorityPolicy, Atelier_LengthPolicy, Atelier_LiteraryTime, Atelier_Mode_Bias, Atelier_OffstagePolicy, Atelier_OutcomeReminder, Atelier_POVReminder, Atelier_PhysicsPolicy, Atelier_PremiseBias, Atelier_PresentationReminder, Atelier_ResolvedBiasCoT, Atelier_ResolvedBiasLabel, Atelier_ResolvedBiasMode, Atelier_ResolvedLabel_Agency, Atelier_ResolvedLabel_Development, Atelier_ResolvedLabel_Dialogue, Atelier_ResolvedLabel_Humor, Atelier_ResolvedLabel_Length, Atelier_ResolvedLabel_POV, Atelier_ResolvedLabel_Stakes, Atelier_ResolvedLabel_Tone, Atelier_ResolvedLabel_Violence, Atelier_ResolvedLabel_Visual, Atelier_ResolvedLabel_World, Atelier_ResolvedPreferenceCoT, Atelier_RoughWit, Atelier_RulesReady, Atelier_ScratchContents, Atelier_ScratchFormat, Atelier_ScratchPerspective, Atelier_SelfInterestPolicy, Atelier_StakesPolicy, Atelier_StakesReminder, Atelier_StoryPolicy, Atelier_StyleRouting, Atelier_ThreatBudget, Atelier_ToneHumorPolicy, Atelier_TonePolicy, Atelier_TransitionPolicy, Atelier_TurnPolicy, Atelier_ViolencePolicy, Atelier_WarmBehaviour, Atelier_WorldTonePolicy, Atelier_WorldViolencePolicy, Dialogue, GenreStyleBias, ResponseLen, Stakes, Tone, Violence, VisualStyle, WorldLogic. Reads AtelierCoT_Agency, AtelierCoT_Bias, AtelierCoT_CharDev, AtelierCoT_Dialogue, AtelierCoT_GenreStyleBias, AtelierCoT_Humor, AtelierCoT_POV, AtelierCoT_ResponseLen, AtelierCoT_Romance, AtelierCoT_Sensory, AtelierCoT_Smut, AtelierCoT_Stakes, AtelierCoT_Tone, AtelierCoT_Unrestricted, AtelierCoT_Violence, AtelierCoT_VisualStyle, AtelierCoT_WorldBuilding, AtelierCoT_WorldLogic, Atelier_AgencyPolicy, Atelier_BiasMode, Atelier_BiasStakesPolicy, Atelier_Bias_Consequences, Atelier_Bias_Experience, Atelier_Bias_Premise, Atelier_Bias_Reminder, Atelier_Bias_SelfInterest, Atelier_Bias_Story, Atelier_CutawayPolicy, Atelier_DevelopmentPolicy, Atelier_FormattingPolicy, Atelier_HandoffPolicy, Atelier_Input_AtelierCoT_Agency_K0, Atelier_Input_AtelierCoT_Agency_K1, Atelier_Input_AtelierCoT_Agency_P0, Atelier_Input_AtelierCoT_Agency_P1, Atelier_Input_AtelierCoT_Agency_P2, Atelier_Input_AtelierCoT_CharDev_K0, Atelier_Input_AtelierCoT_CharDev_K1, Atelier_Input_AtelierCoT_CharDev_P0, Atelier_Input_AtelierCoT_CharDev_P1, Atelier_Input_AtelierCoT_CharDev_P2, Atelier_Input_AtelierCoT_Dialogue_K0, Atelier_Input_AtelierCoT_Dialogue_K1, Atelier_Input_AtelierCoT_Dialogue_P0, Atelier_Input_AtelierCoT_Dialogue_P1, Atelier_Input_AtelierCoT_Dialogue_P2, Atelier_Input_AtelierCoT_GenreStyleBias_K0, Atelier_Input_AtelierCoT_GenreStyleBias_K1, Atelier_Input_AtelierCoT_GenreStyleBias_P0, Atelier_Input_AtelierCoT_GenreStyleBias_P1, Atelier_Input_AtelierCoT_GenreStyleBias_P2, Atelier_Input_AtelierCoT_Humor_K0, Atelier_Input_AtelierCoT_Humor_P0, Atelier_Input_AtelierCoT_Humor_P1, Atelier_Input_AtelierCoT_POV_K0, Atelier_Input_AtelierCoT_POV_P0, Atelier_Input_AtelierCoT_POV_P1, Atelier_Input_AtelierCoT_ResponseLen_K0, Atelier_Input_AtelierCoT_ResponseLen_P0, Atelier_Input_AtelierCoT_ResponseLen_P1, Atelier_Input_AtelierCoT_Stakes_K0, Atelier_Input_AtelierCoT_Stakes_K1, Atelier_Input_AtelierCoT_Stakes_P0, Atelier_Input_AtelierCoT_Stakes_P1, Atelier_Input_AtelierCoT_Stakes_P2, Atelier_Input_AtelierCoT_Tone_K0, Atelier_Input_AtelierCoT_Tone_K1, Atelier_Input_AtelierCoT_Tone_K2, Atelier_Input_AtelierCoT_Tone_P0, Atelier_Input_AtelierCoT_Tone_P1, Atelier_Input_AtelierCoT_Tone_P2, Atelier_Input_AtelierCoT_Tone_P3, Atelier_Input_AtelierCoT_Violence_K0, Atelier_Input_AtelierCoT_Violence_K1, Atelier_Input_AtelierCoT_Violence_P0, Atelier_Input_AtelierCoT_Violence_P1, Atelier_Input_AtelierCoT_Violence_P2, Atelier_Input_AtelierCoT_VisualStyle_K0, Atelier_Input_AtelierCoT_VisualStyle_P0, Atelier_Input_AtelierCoT_VisualStyle_P1, Atelier_Input_AtelierCoT_WorldLogic_K0, Atelier_Input_AtelierCoT_WorldLogic_K1, Atelier_Input_AtelierCoT_WorldLogic_P0, Atelier_Input_AtelierCoT_WorldLogic_P1, Atelier_Input_AtelierCoT_WorldLogic_P2, Atelier_Input_Dialogue_K0, Atelier_Input_Dialogue_K1, Atelier_Input_Dialogue_K2, Atelier_Input_Dialogue_K3, Atelier_Input_Dialogue_P0, Atelier_Input_Dialogue_P1, Atelier_Input_Dialogue_P2, Atelier_Input_Dialogue_P3, Atelier_Input_Dialogue_P4, Atelier_Input_GenreStyleBias_K0, Atelier_Input_GenreStyleBias_K1, Atelier_Input_GenreStyleBias_K2, Atelier_Input_GenreStyleBias_K3, Atelier_Input_GenreStyleBias_P0, Atelier_Input_GenreStyleBias_P1, Atelier_Input_GenreStyleBias_P2, Atelier_Input_GenreStyleBias_P3, Atelier_Input_GenreStyleBias_P4, Atelier_Input_ResponseLen_K0, Atelier_Input_ResponseLen_K1, Atelier_Input_ResponseLen_P0, Atelier_Input_ResponseLen_P1, Atelier_Input_ResponseLen_P2, Atelier_Input_Stakes_K0, Atelier_Input_Stakes_K1, Atelier_Input_Stakes_K2, Atelier_Input_Stakes_K3, Atelier_Input_Stakes_K4, Atelier_Input_Stakes_P0, Atelier_Input_Stakes_P1, Atelier_Input_Stakes_P2, Atelier_Input_Stakes_P3, Atelier_Input_Stakes_P4, Atelier_Input_Stakes_P5, Atelier_Input_Tone_K0, Atelier_Input_Tone_K1, Atelier_Input_Tone_K2, Atelier_Input_Tone_P0, Atelier_Input_Tone_P1, Atelier_Input_Tone_P2, Atelier_Input_Tone_P3, Atelier_Input_Violence_K0, Atelier_Input_Violence_K1, Atelier_Input_Violence_K2, Atelier_Input_Violence_K3, Atelier_Input_Violence_P0, Atelier_Input_Violence_P1, Atelier_Input_Violence_P2, Atelier_Input_Violence_P3, Atelier_Input_Violence_P4, Atelier_Input_VisualStyle_K0, Atelier_Input_VisualStyle_P0, Atelier_Input_VisualStyle_P1, Atelier_Input_WorldLogic_K0, Atelier_Input_WorldLogic_K1, Atelier_Input_WorldLogic_K2, Atelier_Input_WorldLogic_K3, Atelier_Input_WorldLogic_P0, Atelier_Input_WorldLogic_P1, Atelier_Input_WorldLogic_P2, Atelier_Input_WorldLogic_P3, Atelier_Input_WorldLogic_P4, Atelier_InteriorityPolicy, Atelier_LengthPolicy, Atelier_Lib_Agency_, Atelier_Lib_BiasStakes_, Atelier_Lib_Canon_, Atelier_Lib_ComicBreather_, Atelier_Lib_ComicCluster_, Atelier_Lib_ComicRegister_, Atelier_Lib_ComicRoute_, Atelier_Lib_Cutaways_, Atelier_Lib_Development_, Atelier_Lib_DialogueEnergy_, Atelier_Lib_DialogueHeading_, Atelier_Lib_Emotions_, Atelier_Lib_Goodwill_, Atelier_Lib_Grudges_, Atelier_Lib_Humor_, Atelier_Lib_Label_Agency_, Atelier_Lib_Label_Development_, Atelier_Lib_Label_Dialogue_, Atelier_Lib_Label_Humor_, Atelier_Lib_Label_Length_, Atelier_Lib_Label_POV_, Atelier_Lib_Label_Stakes_, Atelier_Lib_Label_Tone_, Atelier_Lib_Label_Violence_, Atelier_Lib_Label_Visual_, Atelier_Lib_Label_World_, Atelier_Lib_Length_, Atelier_Lib_LiteraryTime_, Atelier_Lib_Offstage_, Atelier_Lib_POVScope_, Atelier_Lib_POV_, Atelier_Lib_Physics_, Atelier_Lib_RoughWit_, Atelier_Lib_RouteBase_, Atelier_Lib_ScratchContents_, Atelier_Lib_ScratchFormat_, Atelier_Lib_Stakes_, Atelier_Lib_ThreatBudget_, Atelier_Lib_ToneHumor_, Atelier_Lib_Tone_, Atelier_Lib_Transition_, Atelier_Lib_TurnCombo_, Atelier_Lib_Violence_, Atelier_Lib_VisualRule_, Atelier_Lib_WarmBehaviour_, Atelier_Lib_WorldTone_, Atelier_Lib_WorldViolence_, Atelier_Mode_Agency, Atelier_Mode_Bias, Atelier_Mode_Development, Atelier_Mode_Dialogue, Atelier_Mode_Humor, Atelier_Mode_Length, Atelier_Mode_POV, Atelier_Mode_Stakes, Atelier_Mode_Tone, Atelier_Mode_Violence, Atelier_Mode_Visual, Atelier_Mode_World, Atelier_ResolvedBiasCoT, Atelier_StakesPolicy, Atelier_ThreatBudget, Atelier_ToneHumorPolicy, Atelier_TransitionPolicy, Bias, BiasLabel. Potential variable providers across enabled and disabled definitions — N007, N011, N017, N018, N019, N021, N022, N023, N025, N026, N027, N029, N030, N033, N034, N035, N037, N038, N039, N041, N042, N043, N045, N046, N047, N048, N050, N051, N052, N054, N055, N056, N058, N059, N060, N062, N063, N064, N066, N067, N068, N070, N071, N072, N073, N074, N076, N077, N078, N094, N095, N096, N098, N107, N131, N133. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A missing key or early read silently removes a rule. Similar directives can expand in several consumers.

Creativity and adaptation — Resolves named policy fragments, including indirect lookups, into final slots read by premise, output rules and planning. The trade-off is a missing key or early read silently removes a rule. Similar directives can expand in several consumers.

Preliminary Fleuriste assessment — INVESTIGATE. Resolves named policy fragments, including indirect lookups, into final slots read by premise, output rules and planning. A missing key or early read silently removes a rule. Similar directives can expand in several consumers.

> Illustrative configuration simulation

> Mode selects a library key → resolver copies its policy to the final slot → the consumer receives selected prose.

> Useful when this feature is selected. A missing key or early read silently removes a rule. Similar directives can expand in several consumers.

### N107 · 🧱 Core Rule Library

Source reference — Atelier_v3.3_updated-v9.json /prompts/106.

Category — Core. Raw source tokens — 22103 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 3, 'enabled': True}, '100001': {'position': 3, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Stores alternatives as named text values. Definitions are executable assignments, including authored prose that may be read later.

Mechanism and dependencies — Writes Atelier_Empty, Atelier_Input_AtelierCoT_Agency_K0, Atelier_Input_AtelierCoT_Agency_K1, Atelier_Input_AtelierCoT_Agency_P0, Atelier_Input_AtelierCoT_Agency_P1, Atelier_Input_AtelierCoT_Agency_P2, Atelier_Input_AtelierCoT_CharDev_K0, Atelier_Input_AtelierCoT_CharDev_K1, Atelier_Input_AtelierCoT_CharDev_P0, Atelier_Input_AtelierCoT_CharDev_P1, Atelier_Input_AtelierCoT_CharDev_P2, Atelier_Input_AtelierCoT_Dialogue_K0, Atelier_Input_AtelierCoT_Dialogue_K1, Atelier_Input_AtelierCoT_Dialogue_P0, Atelier_Input_AtelierCoT_Dialogue_P1, Atelier_Input_AtelierCoT_Dialogue_P2, Atelier_Input_AtelierCoT_GenreStyleBias_K0, Atelier_Input_AtelierCoT_GenreStyleBias_K1, Atelier_Input_AtelierCoT_GenreStyleBias_P0, Atelier_Input_AtelierCoT_GenreStyleBias_P1, Atelier_Input_AtelierCoT_GenreStyleBias_P2, Atelier_Input_AtelierCoT_Humor_K0, Atelier_Input_AtelierCoT_Humor_P0, Atelier_Input_AtelierCoT_Humor_P1, Atelier_Input_AtelierCoT_POV_K0, Atelier_Input_AtelierCoT_POV_P0, Atelier_Input_AtelierCoT_POV_P1, Atelier_Input_AtelierCoT_ResponseLen_K0, Atelier_Input_AtelierCoT_ResponseLen_P0, Atelier_Input_AtelierCoT_ResponseLen_P1, Atelier_Input_AtelierCoT_Stakes_K0, Atelier_Input_AtelierCoT_Stakes_K1, Atelier_Input_AtelierCoT_Stakes_P0, Atelier_Input_AtelierCoT_Stakes_P1, Atelier_Input_AtelierCoT_Stakes_P2, Atelier_Input_AtelierCoT_Tone_K0, Atelier_Input_AtelierCoT_Tone_K1, Atelier_Input_AtelierCoT_Tone_K2, Atelier_Input_AtelierCoT_Tone_P0, Atelier_Input_AtelierCoT_Tone_P1, Atelier_Input_AtelierCoT_Tone_P2, Atelier_Input_AtelierCoT_Tone_P3, Atelier_Input_AtelierCoT_Violence_K0, Atelier_Input_AtelierCoT_Violence_K1, Atelier_Input_AtelierCoT_Violence_P0, Atelier_Input_AtelierCoT_Violence_P1, Atelier_Input_AtelierCoT_Violence_P2, Atelier_Input_AtelierCoT_VisualStyle_K0, Atelier_Input_AtelierCoT_VisualStyle_P0, Atelier_Input_AtelierCoT_VisualStyle_P1, Atelier_Input_AtelierCoT_WorldLogic_K0, Atelier_Input_AtelierCoT_WorldLogic_K1, Atelier_Input_AtelierCoT_WorldLogic_P0, Atelier_Input_AtelierCoT_WorldLogic_P1, Atelier_Input_AtelierCoT_WorldLogic_P2, Atelier_Input_Dialogue_K0, Atelier_Input_Dialogue_K1, Atelier_Input_Dialogue_K2, Atelier_Input_Dialogue_K3, Atelier_Input_Dialogue_P0, Atelier_Input_Dialogue_P1, Atelier_Input_Dialogue_P2, Atelier_Input_Dialogue_P3, Atelier_Input_Dialogue_P4, Atelier_Input_GenreStyleBias_K0, Atelier_Input_GenreStyleBias_K1, Atelier_Input_GenreStyleBias_K2, Atelier_Input_GenreStyleBias_K3, Atelier_Input_GenreStyleBias_P0, Atelier_Input_GenreStyleBias_P1, Atelier_Input_GenreStyleBias_P2, Atelier_Input_GenreStyleBias_P3, Atelier_Input_GenreStyleBias_P4, Atelier_Input_ResponseLen_K0, Atelier_Input_ResponseLen_K1, Atelier_Input_ResponseLen_P0, Atelier_Input_ResponseLen_P1, Atelier_Input_ResponseLen_P2, Atelier_Input_Stakes_K0, Atelier_Input_Stakes_K1, Atelier_Input_Stakes_K2, Atelier_Input_Stakes_K3, Atelier_Input_Stakes_K4, Atelier_Input_Stakes_P0, Atelier_Input_Stakes_P1, Atelier_Input_Stakes_P2, Atelier_Input_Stakes_P3, Atelier_Input_Stakes_P4, Atelier_Input_Stakes_P5, Atelier_Input_Tone_K0, Atelier_Input_Tone_K1, Atelier_Input_Tone_K2, Atelier_Input_Tone_P0, Atelier_Input_Tone_P1, Atelier_Input_Tone_P2, Atelier_Input_Tone_P3, Atelier_Input_Violence_K0, Atelier_Input_Violence_K1, Atelier_Input_Violence_K2, Atelier_Input_Violence_K3, Atelier_Input_Violence_P0, Atelier_Input_Violence_P1, Atelier_Input_Violence_P2, Atelier_Input_Violence_P3, Atelier_Input_Violence_P4, Atelier_Input_VisualStyle_K0, Atelier_Input_VisualStyle_P0, Atelier_Input_VisualStyle_P1, Atelier_Input_WorldLogic_K0, Atelier_Input_WorldLogic_K1, Atelier_Input_WorldLogic_K2, Atelier_Input_WorldLogic_K3, Atelier_Input_WorldLogic_P0, Atelier_Input_WorldLogic_P1, Atelier_Input_WorldLogic_P2, Atelier_Input_WorldLogic_P3, Atelier_Input_WorldLogic_P4, Atelier_Lib_Agency_ai, Atelier_Lib_Agency_collaborative, Atelier_Lib_Agency_user, Atelier_Lib_BiasStakes_negative_balanced, Atelier_Lib_BiasStakes_negative_elevated, Atelier_Lib_BiasStakes_negative_relaxed, Atelier_Lib_BiasStakes_neutral_balanced, Atelier_Lib_BiasStakes_neutral_elevated, Atelier_Lib_BiasStakes_neutral_relaxed, Atelier_Lib_BiasStakes_positive_balanced, Atelier_Lib_BiasStakes_positive_elevated, Atelier_Lib_BiasStakes_positive_relaxed, Atelier_Lib_Canon_active, Atelier_Lib_Canon_natural, Atelier_Lib_Canon_static, Atelier_Lib_ComicBreather_active, Atelier_Lib_ComicBreather_occasional, Atelier_Lib_ComicBreather_suppressed, Atelier_Lib_ComicCluster_active, Atelier_Lib_ComicCluster_occasional, Atelier_Lib_ComicCluster_suppressed, Atelier_Lib_ComicRegister_active, Atelier_Lib_ComicRegister_occasional, Atelier_Lib_ComicRegister_suppressed, Atelier_Lib_ComicRoute_active, Atelier_Lib_ComicRoute_occasional, Atelier_Lib_ComicRoute_suppressed, Atelier_Lib_Cutaways_first, Atelier_Lib_Cutaways_inherit, Atelier_Lib_Cutaways_second, Atelier_Lib_Cutaways_third, Atelier_Lib_Development_active, Atelier_Lib_Development_natural, Atelier_Lib_Development_static, Atelier_Lib_DialogueEnergy_active, Atelier_Lib_DialogueEnergy_occasional, Atelier_Lib_DialogueEnergy_suppressed, Atelier_Lib_DialogueHeading_active, Atelier_Lib_DialogueHeading_occasional, Atelier_Lib_DialogueHeading_suppressed, Atelier_Lib_Emotions_active, Atelier_Lib_Emotions_natural, Atelier_Lib_Emotions_static, Atelier_Lib_Goodwill_negative_balanced, Atelier_Lib_Goodwill_negative_elevated, Atelier_Lib_Goodwill_negative_relaxed, Atelier_Lib_Goodwill_neutral_balanced, Atelier_Lib_Goodwill_neutral_elevated, Atelier_Lib_Goodwill_neutral_relaxed, Atelier_Lib_Goodwill_positive_balanced, Atelier_Lib_Goodwill_positive_elevated, Atelier_Lib_Goodwill_positive_relaxed, Atelier_Lib_Grudges_balanced, Atelier_Lib_Grudges_elevated, Atelier_Lib_Grudges_relaxed, Atelier_Lib_Humor_active, Atelier_Lib_Humor_occasional, Atelier_Lib_Humor_suppressed, Atelier_Lib_Label_Agency_ai, Atelier_Lib_Label_Agency_collaborative, Atelier_Lib_Label_Agency_user, Atelier_Lib_Label_Development_active, Atelier_Lib_Label_Development_natural, Atelier_Lib_Label_Development_static, Atelier_Lib_Label_Dialogue_heavy, Atelier_Lib_Label_Dialogue_mixed, Atelier_Lib_Label_Dialogue_narration, Atelier_Lib_Label_Humor_active, Atelier_Lib_Label_Humor_occasional, Atelier_Lib_Label_Humor_suppressed, Atelier_Lib_Label_Length_auto, Atelier_Lib_Label_Length_long, Atelier_Lib_Label_Length_medium, Atelier_Lib_Label_Length_short, Atelier_Lib_Label_POV_first, Atelier_Lib_Label_POV_inherit, Atelier_Lib_Label_POV_second, Atelier_Lib_Label_POV_third, Atelier_Lib_Label_Stakes_balanced, Atelier_Lib_Label_Stakes_elevated, Atelier_Lib_Label_Stakes_relaxed, Atelier_Lib_Label_Tone_balanced, Atelier_Lib_Label_Tone_grimdark, Atelier_Lib_Label_Tone_warm, Atelier_Lib_Label_Tone_weighted, Atelier_Lib_Label_Violence_graphic, Atelier_Lib_Label_Violence_minimal, Atelier_Lib_Label_Violence_standard, Atelier_Lib_Label_Visual_colours, Atelier_Lib_Label_Visual_immersive, Atelier_Lib_Label_Visual_inherit, Atelier_Lib_Label_Visual_plain, Atelier_Lib_Label_World_anime, Atelier_Lib_Label_World_game, Atelier_Lib_Label_World_genre, Atelier_Lib_Label_World_grounded, Atelier_Lib_Label_World_inherit, Atelier_Lib_Label_World_literary, Atelier_Lib_Label_World_rp, Atelier_Lib_Length_auto, Atelier_Lib_Length_long, Atelier_Lib_Length_medium, Atelier_Lib_Length_short, Atelier_Lib_LiteraryTime_ai, Atelier_Lib_LiteraryTime_collaborative, Atelier_Lib_LiteraryTime_user, Atelier_Lib_Offstage_ai, Atelier_Lib_Offstage_collaborative, Atelier_Lib_Offstage_user, Atelier_Lib_POVScope_first, Atelier_Lib_POVScope_inherit, Atelier_Lib_POVScope_second, Atelier_Lib_POVScope_third, Atelier_Lib_POV_first, Atelier_Lib_POV_inherit, Atelier_Lib_POV_second, Atelier_Lib_POV_third, Atelier_Lib_Physics_anime, Atelier_Lib_Physics_game, Atelier_Lib_Physics_genre, Atelier_Lib_Physics_grounded, Atelier_Lib_Physics_inherit, Atelier_Lib_Physics_literary, Atelier_Lib_Physics_rp, Atelier_Lib_RoughWit_active, Atelier_Lib_RoughWit_occasional, Atelier_Lib_RoughWit_suppressed, Atelier_Lib_RouteBase_anime, Atelier_Lib_RouteBase_game, Atelier_Lib_RouteBase_genre, Atelier_Lib_RouteBase_grounded, Atelier_Lib_RouteBase_inherit, Atelier_Lib_RouteBase_literary, Atelier_Lib_RouteBase_rp, Atelier_Lib_ScratchContents_first, Atelier_Lib_ScratchContents_inherit, Atelier_Lib_ScratchContents_second, Atelier_Lib_ScratchContents_third, Atelier_Lib_ScratchFormat_colours_first, Atelier_Lib_ScratchFormat_colours_inherit, Atelier_Lib_ScratchFormat_colours_second, Atelier_Lib_ScratchFormat_colours_third, Atelier_Lib_ScratchFormat_immersive_first, Atelier_Lib_ScratchFormat_immersive_inherit, Atelier_Lib_ScratchFormat_immersive_second, Atelier_Lib_ScratchFormat_immersive_third, Atelier_Lib_ScratchFormat_inherit_first, Atelier_Lib_ScratchFormat_inherit_inherit, Atelier_Lib_ScratchFormat_inherit_second, Atelier_Lib_ScratchFormat_inherit_third, Atelier_Lib_ScratchFormat_plain_first, Atelier_Lib_ScratchFormat_plain_inherit, Atelier_Lib_ScratchFormat_plain_second, Atelier_Lib_ScratchFormat_plain_third, Atelier_Lib_Stakes_balanced, Atelier_Lib_Stakes_elevated, Atelier_Lib_Stakes_relaxed, Atelier_Lib_ThreatBudget_balanced, Atelier_Lib_ThreatBudget_elevated, Atelier_Lib_ThreatBudget_relaxed, Atelier_Lib_ToneHumor_balanced_active, Atelier_Lib_ToneHumor_balanced_occasional, Atelier_Lib_ToneHumor_balanced_suppressed, Atelier_Lib_ToneHumor_grimdark_active, Atelier_Lib_ToneHumor_grimdark_occasional, Atelier_Lib_ToneHumor_grimdark_suppressed, Atelier_Lib_ToneHumor_warm_active, Atelier_Lib_ToneHumor_warm_occasional, Atelier_Lib_ToneHumor_warm_suppressed, Atelier_Lib_ToneHumor_weighted_active, Atelier_Lib_ToneHumor_weighted_occasional, Atelier_Lib_ToneHumor_weighted_suppressed, Atelier_Lib_Tone_balanced, Atelier_Lib_Tone_grimdark, Atelier_Lib_Tone_warm, Atelier_Lib_Tone_weighted, Atelier_Lib_Transition_ai, Atelier_Lib_Transition_collaborative, Atelier_Lib_Transition_user, Atelier_Lib_TurnCombo_auto_ai, Atelier_Lib_TurnCombo_auto_collaborative, Atelier_Lib_TurnCombo_auto_user, Atelier_Lib_TurnCombo_long_ai, Atelier_Lib_TurnCombo_long_collaborative, Atelier_Lib_TurnCombo_long_user, Atelier_Lib_TurnCombo_medium_ai, Atelier_Lib_TurnCombo_medium_collaborative, Atelier_Lib_TurnCombo_medium_user, Atelier_Lib_TurnCombo_short_ai, Atelier_Lib_TurnCombo_short_collaborative, Atelier_Lib_TurnCombo_short_user, Atelier_Lib_Violence_graphic, Atelier_Lib_Violence_minimal, Atelier_Lib_Violence_standard, Atelier_Lib_VisualRule_colours, Atelier_Lib_VisualRule_immersive, Atelier_Lib_VisualRule_inherit, Atelier_Lib_VisualRule_plain, Atelier_Lib_WarmBehaviour_active, Atelier_Lib_WarmBehaviour_occasional, Atelier_Lib_WarmBehaviour_suppressed, Atelier_Lib_WorldTone_anime_balanced, Atelier_Lib_WorldTone_anime_grimdark, Atelier_Lib_WorldTone_anime_warm, Atelier_Lib_WorldTone_anime_weighted, Atelier_Lib_WorldTone_game_balanced, Atelier_Lib_WorldTone_game_grimdark, Atelier_Lib_WorldTone_game_warm, Atelier_Lib_WorldTone_game_weighted, Atelier_Lib_WorldTone_genre_balanced, Atelier_Lib_WorldTone_genre_grimdark, Atelier_Lib_WorldTone_genre_warm, Atelier_Lib_WorldTone_genre_weighted, Atelier_Lib_WorldTone_grounded_balanced, Atelier_Lib_WorldTone_grounded_grimdark, Atelier_Lib_WorldTone_grounded_warm, Atelier_Lib_WorldTone_grounded_weighted, Atelier_Lib_WorldTone_inherit_balanced, Atelier_Lib_WorldTone_inherit_grimdark, Atelier_Lib_WorldTone_inherit_warm, Atelier_Lib_WorldTone_inherit_weighted, Atelier_Lib_WorldTone_literary_balanced, Atelier_Lib_WorldTone_literary_grimdark, Atelier_Lib_WorldTone_literary_warm, Atelier_Lib_WorldTone_literary_weighted, Atelier_Lib_WorldTone_rp_balanced, Atelier_Lib_WorldTone_rp_grimdark, Atelier_Lib_WorldTone_rp_warm, Atelier_Lib_WorldTone_rp_weighted, Atelier_Lib_WorldViolence_anime_graphic, Atelier_Lib_WorldViolence_anime_minimal, Atelier_Lib_WorldViolence_anime_standard, Atelier_Lib_WorldViolence_game_graphic, Atelier_Lib_WorldViolence_game_minimal, Atelier_Lib_WorldViolence_game_standard, Atelier_Lib_WorldViolence_genre_graphic, Atelier_Lib_WorldViolence_genre_minimal, Atelier_Lib_WorldViolence_genre_standard, Atelier_Lib_WorldViolence_grounded_graphic, Atelier_Lib_WorldViolence_grounded_minimal, Atelier_Lib_WorldViolence_grounded_standard, Atelier_Lib_WorldViolence_inherit_graphic, Atelier_Lib_WorldViolence_inherit_minimal, Atelier_Lib_WorldViolence_inherit_standard, Atelier_Lib_WorldViolence_literary_graphic, Atelier_Lib_WorldViolence_literary_minimal, Atelier_Lib_WorldViolence_literary_standard, Atelier_Lib_WorldViolence_rp_graphic, Atelier_Lib_WorldViolence_rp_minimal, Atelier_Lib_WorldViolence_rp_standard. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Large maintenance surface. Raw library size dramatically overstates its direct message cost.

Creativity and adaptation — Stores alternatives as named text values. Definitions are executable assignments, including authored prose that may be read later. The trade-off is large maintenance surface. Raw library size dramatically overstates its direct message cost.

Preliminary Fleuriste assessment — SIMPLIFY. Stores alternatives as named text values. Definitions are executable assignments, including authored prose that may be read later. Large maintenance surface. Raw library size dramatically overstates its direct message cost.

> Illustrative configuration simulation

> Load library → many alternatives stored. Choose one mode → only the corresponding values are requested by the resolver.

> Useful when this feature is selected. Large maintenance surface. Raw library size dramatically overstates its direct message cost.

### N108 · === ⚙️ Atelier Runtime ===

Source reference — Atelier_v3.3_updated-v9.json /prompts/107.

Category — Atelier-Runtime. Raw source tokens — 19 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 5, 'enabled': True}, '100001': {'position': 5, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N109 · 📖 Runtime · Read Me

Source reference — Atelier_v3.3_updated-v9.json /prompts/108.

Category — Atelier-Runtime. Raw source tokens — 895 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 6, 'enabled': False}, '100001': {'position': 6, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Explains Setup, Auto, Manual, locks and replay requirements in a human-facing guide.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — The guide says all modes default off. The saved 100001 order selects Auto.

Creativity and adaptation — Explains Setup, Auto, Manual, locks and replay requirements in a human-facing guide. The trade-off is the guide says all modes default off. The saved 100001 order selects Auto.

Preliminary Fleuriste assessment — REMOVE. Explains Setup, Auto, Manual, locks and replay requirements in a human-facing guide. The guide says all modes default off. The saved 100001 order selects Auto.

> Illustrative configuration simulation

> Guide disabled → no help text. Enable as a prompt → configuration instructions enter the model context.

> Useful when this feature is selected. The guide says all modes default off. The saved 100001 order selects Auto.

### N110 · 🔧 Runtime · Mode reset

Source reference — Atelier_v3.3_updated-v9.json /prompts/109.

Category — Atelier-Runtime. Raw source tokens — 197 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 7, 'enabled': True}, '100001': {'position': 7, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Resets the runtime mode, count and conflict bookkeeping before the mode selectors execute.

Mechanism and dependencies — Writes ARActive, ARLockAgency, ARLockBias, ARLockDevelopment, ARLockDialogue, ARLockHumor, ARLockLength, ARLockPOV, ARLockRomance, ARLockSensory, ARLockSmut, ARLockStakes, ARLockTone, ARLockViolence, ARLockVisual, ARLockWorldBuilding, ARLockWorldLogic, ARMode, ARModeChosen, ARModeConflict, ARModeCount. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A misplaced reset can erase a valid selection or let stale state survive.

Creativity and adaptation — Resets the runtime mode, count and conflict bookkeeping before the mode selectors execute. The trade-off is a misplaced reset can erase a valid selection or let stale state survive.

Preliminary Fleuriste assessment — KEEP. Resets the runtime mode, count and conflict bookkeeping before the mode selectors execute. A misplaced reset can erase a valid selection or let stale state survive.

> Illustrative configuration simulation

> Previous Auto → reset to off/count 0 → an enabled selector can assert the current mode.

> Useful when this feature is selected. A misplaced reset can erase a valid selection or let stale state survive.

### N111 · ⚙️ Runtime · Setup

Source reference — Atelier_v3.3_updated-v9.json /prompts/110.

Category — Atelier-Runtime. Raw source tokens — 173 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 8, 'enabled': False}, '100001': {'position': 8, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Selects Setup and emits a visible selection notice. The protocol is intended to freeze the first accepted configuration.

Mechanism and dependencies — Writes ARMode, ARModeChosen, ARModeConflict, ARModeCount. Conditional gates include .ARModeChosen. The complete conditions are recorded in inventory JSON. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A second selector raises a conflict. Replaying an old snapshot can make setup appear complete.

Creativity and adaptation — Selects Setup and emits a visible selection notice. The protocol is intended to freeze the first accepted configuration. The trade-off is a second selector raises a conflict. Replaying an old snapshot can make setup appear complete.

Preliminary Fleuriste assessment — OPTIONAL. Selects Setup and emits a visible selection notice. The protocol is intended to freeze the first accepted configuration. A second selector raises a conflict. Replaying an old snapshot can make setup appear complete.

> Illustrative configuration simulation

> One Setup selector, no saved snapshot → first ordinary story reply can author a configuration.

> Useful when this feature is selected. A second selector raises a conflict. Replaying an old snapshot can make setup appear complete.

### N112 · ⚙️ Runtime · Auto

Source reference — Atelier_v3.3_updated-v9.json /prompts/111.

Category — Atelier-Runtime. Raw source tokens — 170 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 9, 'enabled': False}, '100001': {'position': 9, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Selects Auto and emits a notice. After initialization, the protocol permits meaningful persistent updates.

Mechanism and dependencies — Writes ARMode, ARModeChosen, ARModeConflict, ARModeCount. Conditional gates include .ARModeChosen. The complete conditions are recorded in inventory JSON. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Model-authored preferences can drift without an obvious user choice.

Creativity and adaptation — Selects Auto and emits a notice. After initialization, the protocol permits meaningful persistent updates. The trade-off is model-authored preferences can drift without an obvious user choice.

Preliminary Fleuriste assessment — OPTIONAL. Selects Auto and emits a notice. After initialization, the protocol permits meaningful persistent updates. Model-authored preferences can drift without an obvious user choice.

> Illustrative configuration simulation

> Auto and an accepted snapshot → a durable scene change may lead to an updated configuration.

> Useful when this feature is selected. Model-authored preferences can drift without an obvious user choice.

### N113 · ⚙️ Runtime · Manual

Source reference — Atelier_v3.3_updated-v9.json /prompts/112.

Category — Atelier-Runtime. Raw source tokens — 170 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 10, 'enabled': False}, '100001': {'position': 10, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Selects Manual and emits a notice. Initialization waits for an explicit setup request.

Mechanism and dependencies — Writes ARMode, ARModeChosen, ARModeConflict, ARModeCount. Conditional gates include .ARModeChosen. The complete conditions are recorded in inventory JSON. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Blank state can be mistaken for disabled runtime. Mode selectors must remain exclusive.

Creativity and adaptation — Selects Manual and emits a notice. Initialization waits for an explicit setup request. The trade-off is blank state can be mistaken for disabled runtime. Mode selectors must remain exclusive.

Preliminary Fleuriste assessment — OPTIONAL. Selects Manual and emits a notice. Initialization waits for an explicit setup request. Blank state can be mistaken for disabled runtime. Mode selectors must remain exclusive.

> Illustrative configuration simulation

> Manual with no snapshot → pending until !atelier setup.

> Useful when this feature is selected. Blank state can be mistaken for disabled runtime. Mode selectors must remain exclusive.

### N114 · === 🔒 Runtime Category Locks ===

Source reference — Atelier_v3.3_updated-v9.json /prompts/113.

Category — Atelier-Runtime. Raw source tokens — 19 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 11, 'enabled': True}, '100001': {'position': 11, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N115 · 🔒 Lock Stakes

Source reference — Atelier_v3.3_updated-v9.json /prompts/114.

Category — Atelier-Runtime. Raw source tokens — 49 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 12, 'enabled': False}, '100001': {'position': 12, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockStakes. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N116 · 🔒 Lock Bias

Source reference — Atelier_v3.3_updated-v9.json /prompts/115.

Category — Atelier-Runtime. Raw source tokens — 48 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 13, 'enabled': False}, '100001': {'position': 13, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockBias. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N117 · 🔒 Lock Smut

Source reference — Atelier_v3.3_updated-v9.json /prompts/116.

Category — Atelier-Runtime. Raw source tokens — 49 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 14, 'enabled': True}, '100001': {'position': 14, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockSmut. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N118 · 🔒 Lock Violence

Source reference — Atelier_v3.3_updated-v9.json /prompts/117.

Category — Atelier-Runtime. Raw source tokens — 49 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 15, 'enabled': True}, '100001': {'position': 15, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockViolence. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N119 · 🔒 Lock Romance

Source reference — Atelier_v3.3_updated-v9.json /prompts/118.

Category — Atelier-Runtime. Raw source tokens — 49 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 16, 'enabled': True}, '100001': {'position': 16, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockRomance. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N120 · 🔒 Lock Humor

Source reference — Atelier_v3.3_updated-v9.json /prompts/119.

Category — Atelier-Runtime. Raw source tokens — 49 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 17, 'enabled': False}, '100001': {'position': 17, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockHumor. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N121 · 🔒 Lock Length

Source reference — Atelier_v3.3_updated-v9.json /prompts/120.

Category — Atelier-Runtime. Raw source tokens — 48 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 18, 'enabled': True}, '100001': {'position': 18, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockLength. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N122 · 🔒 Lock Sensory

Source reference — Atelier_v3.3_updated-v9.json /prompts/121.

Category — Atelier-Runtime. Raw source tokens — 50 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 19, 'enabled': False}, '100001': {'position': 19, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockSensory. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N123 · 🔒 Lock Tone

Source reference — Atelier_v3.3_updated-v9.json /prompts/122.

Category — Atelier-Runtime. Raw source tokens — 49 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 20, 'enabled': False}, '100001': {'position': 20, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockTone. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N124 · 🔒 Lock POV

Source reference — Atelier_v3.3_updated-v9.json /prompts/123.

Category — Atelier-Runtime. Raw source tokens — 49 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 21, 'enabled': True}, '100001': {'position': 21, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockPOV. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N125 · 🔒 Lock Agency

Source reference — Atelier_v3.3_updated-v9.json /prompts/124.

Category — Atelier-Runtime. Raw source tokens — 48 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 22, 'enabled': True}, '100001': {'position': 22, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockAgency. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N126 · 🔒 Lock Dialogue

Source reference — Atelier_v3.3_updated-v9.json /prompts/125.

Category — Atelier-Runtime. Raw source tokens — 48 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 23, 'enabled': False}, '100001': {'position': 23, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockDialogue. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N127 · 🔒 Lock WorldBuilding

Source reference — Atelier_v3.3_updated-v9.json /prompts/126.

Category — Atelier-Runtime. Raw source tokens — 49 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 24, 'enabled': False}, '100001': {'position': 24, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockWorldBuilding. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N128 · 🔒 Lock Development

Source reference — Atelier_v3.3_updated-v9.json /prompts/127.

Category — Atelier-Runtime. Raw source tokens — 48 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 25, 'enabled': False}, '100001': {'position': 25, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockDevelopment. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N129 · 🔒 Lock WorldLogic

Source reference — Atelier_v3.3_updated-v9.json /prompts/128.

Category — Atelier-Runtime. Raw source tokens — 49 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 26, 'enabled': False}, '100001': {'position': 26, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockWorldLogic. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N130 · 🔒 Lock Visual

Source reference — Atelier_v3.3_updated-v9.json /prompts/129.

Category — Atelier-Runtime. Raw source tokens — 48 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 27, 'enabled': False}, '100001': {'position': 27, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Sets the category lock that prevents runtime configuration from replacing the selected preference.

Mechanism and dependencies — Writes ARLockVisual. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Creativity and adaptation — Sets the category lock that prevents runtime configuration from replacing the selected preference. The trade-off is a lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

Preliminary Fleuriste assessment — OPTIONAL. Sets the category lock that prevents runtime configuration from replacing the selected preference. A lock can make an accepted runtime configuration appear ineffective. It depends on reset and resolver ordering.

> Illustrative state simulation

> Input — saved runtime preference differs from the selected dial. Lock = 1 causes the runtime category branch to be skipped. The selected dial remains effective.

### N131 · 🧭 Runtime · Resolve individual preference dials

Source reference — Atelier_v3.3_updated-v9.json /prompts/130.

Category — System. Raw source tokens — 30296 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 105, 'enabled': True}, '100001': {'position': 105, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Applies a saved selector only when runtime is active, ready and the corresponding category is unlocked. Repeats substantial portions of the selector definitions.

Mechanism and dependencies — Writes Agency, AgencyLabel, AtelierCoT_Bias, AtelierCoT_Romance, AtelierCoT_Sensory, AtelierCoT_Smut, AtelierCoT_WorldBuilding, Atelier_BiasMode, Atelier_BiasSource, Atelier_Bias_Consequences, Atelier_Bias_Experience, Atelier_Bias_Premise, Atelier_Bias_Reminder, Atelier_Bias_SelfInterest, Atelier_Bias_Story, Atelier_Input_AtelierCoT_Agency_K0, Atelier_Input_AtelierCoT_Agency_K1, Atelier_Input_AtelierCoT_Agency_P0, Atelier_Input_AtelierCoT_Agency_P1, Atelier_Input_AtelierCoT_Agency_P2, Atelier_Input_AtelierCoT_CharDev_K0, Atelier_Input_AtelierCoT_CharDev_K1, Atelier_Input_AtelierCoT_CharDev_P0, Atelier_Input_AtelierCoT_CharDev_P1, Atelier_Input_AtelierCoT_CharDev_P2, Atelier_Input_AtelierCoT_Dialogue_K0, Atelier_Input_AtelierCoT_Dialogue_K1, Atelier_Input_AtelierCoT_Dialogue_P0, Atelier_Input_AtelierCoT_Dialogue_P1, Atelier_Input_AtelierCoT_Dialogue_P2, Atelier_Input_AtelierCoT_GenreStyleBias_K0, Atelier_Input_AtelierCoT_GenreStyleBias_K1, Atelier_Input_AtelierCoT_GenreStyleBias_K2, Atelier_Input_AtelierCoT_GenreStyleBias_P0, Atelier_Input_AtelierCoT_GenreStyleBias_P1, Atelier_Input_AtelierCoT_GenreStyleBias_P2, Atelier_Input_AtelierCoT_Humor_K0, Atelier_Input_AtelierCoT_Humor_P0, Atelier_Input_AtelierCoT_Humor_P1, Atelier_Input_AtelierCoT_POV_K0, Atelier_Input_AtelierCoT_POV_P0, Atelier_Input_AtelierCoT_POV_P1, Atelier_Input_AtelierCoT_ResponseLen_K0, Atelier_Input_AtelierCoT_ResponseLen_P0, Atelier_Input_AtelierCoT_ResponseLen_P1, Atelier_Input_AtelierCoT_Stakes_K0, Atelier_Input_AtelierCoT_Stakes_K1, Atelier_Input_AtelierCoT_Stakes_P0, Atelier_Input_AtelierCoT_Stakes_P1, Atelier_Input_AtelierCoT_Stakes_P2, Atelier_Input_AtelierCoT_Tone_K0, Atelier_Input_AtelierCoT_Tone_K1, Atelier_Input_AtelierCoT_Tone_K2, Atelier_Input_AtelierCoT_Tone_K3, Atelier_Input_AtelierCoT_Tone_P0, Atelier_Input_AtelierCoT_Tone_P1, Atelier_Input_AtelierCoT_Tone_P2, Atelier_Input_AtelierCoT_Tone_P3, Atelier_Input_AtelierCoT_Violence_K0, Atelier_Input_AtelierCoT_Violence_K1, Atelier_Input_AtelierCoT_Violence_P0, Atelier_Input_AtelierCoT_Violence_P1, Atelier_Input_AtelierCoT_Violence_P2, Atelier_Input_AtelierCoT_VisualStyle_K0, Atelier_Input_AtelierCoT_VisualStyle_P0, Atelier_Input_AtelierCoT_VisualStyle_P1, Atelier_Input_AtelierCoT_WorldLogic_K0, Atelier_Input_AtelierCoT_WorldLogic_K1, Atelier_Input_AtelierCoT_WorldLogic_P0, Atelier_Input_AtelierCoT_WorldLogic_P1, Atelier_Input_AtelierCoT_WorldLogic_P2, Atelier_Input_Dialogue_K0, Atelier_Input_Dialogue_K1, Atelier_Input_Dialogue_K2, Atelier_Input_Dialogue_K3, Atelier_Input_Dialogue_P0, Atelier_Input_Dialogue_P1, Atelier_Input_Dialogue_P2, Atelier_Input_Dialogue_P3, Atelier_Input_Dialogue_P4, Atelier_Input_GenreStyleBias_K0, Atelier_Input_GenreStyleBias_K1, Atelier_Input_GenreStyleBias_K2, Atelier_Input_GenreStyleBias_K3, Atelier_Input_GenreStyleBias_K4, Atelier_Input_GenreStyleBias_P0, Atelier_Input_GenreStyleBias_P1, Atelier_Input_GenreStyleBias_P2, Atelier_Input_GenreStyleBias_P3, Atelier_Input_GenreStyleBias_P4, Atelier_Input_ResponseLen_K0, Atelier_Input_ResponseLen_K1, Atelier_Input_ResponseLen_P0, Atelier_Input_ResponseLen_P1, Atelier_Input_ResponseLen_P2, Atelier_Input_Stakes_K0, Atelier_Input_Stakes_K1, Atelier_Input_Stakes_K2, Atelier_Input_Stakes_K3, Atelier_Input_Stakes_K4, Atelier_Input_Stakes_P0, Atelier_Input_Stakes_P1, Atelier_Input_Stakes_P2, Atelier_Input_Stakes_P3, Atelier_Input_Stakes_P4, Atelier_Input_Stakes_P5, Atelier_Input_Tone_K0, Atelier_Input_Tone_K1, Atelier_Input_Tone_K2, Atelier_Input_Tone_P0, Atelier_Input_Tone_P1, Atelier_Input_Tone_P2, Atelier_Input_Tone_P3, Atelier_Input_Violence_K0, Atelier_Input_Violence_K1, Atelier_Input_Violence_K2, Atelier_Input_Violence_K3, Atelier_Input_Violence_P0, Atelier_Input_Violence_P1, Atelier_Input_Violence_P2, Atelier_Input_Violence_P3, Atelier_Input_Violence_P4, Atelier_Input_VisualStyle_K0, Atelier_Input_VisualStyle_P0, Atelier_Input_VisualStyle_P1, Atelier_Input_WorldLogic_K0, Atelier_Input_WorldLogic_K1, Atelier_Input_WorldLogic_K2, Atelier_Input_WorldLogic_K3, Atelier_Input_WorldLogic_K4, Atelier_Input_WorldLogic_P0, Atelier_Input_WorldLogic_P1, Atelier_Input_WorldLogic_P2, Atelier_Input_WorldLogic_P3, Atelier_Input_WorldLogic_P4, Atelier_Mode_Agency, Atelier_Mode_Development, Atelier_Mode_Dialogue, Atelier_Mode_Humor, Atelier_Mode_Length, Atelier_Mode_POV, Atelier_Mode_Stakes, Atelier_Mode_Tone, Atelier_Mode_Violence, Atelier_Mode_Visual, Atelier_Mode_World, Atelier_ReplyVariationScale, Atelier_Romance, Bias, BiasLabel, CharDev, CharDevLabel, DialogueLabel, GenreStyleBiasLabel, Humor, HumorLabel, POV, POVLabel, ResponseLenLabel, Romance, RomanceLabel, Sensory, SensoryLabel, Smut, SmutLabel, StakesLabel, ToneLabel, ViolenceLabel, VisualStyleLabel, WorldBuilding, WorldBuildingLabel, WorldLogicLabel. Conditional gates include .ARActive, .ARReady, !.ARLockStakes, {{.ARStakes == elevated, {{.ARStakes == balanced, {{.ARStakes == relaxed, !.ARLockBias, {{.ARBias == negative, {{.ARBias == neutral, {{.ARBias == positive, !.ARLockSmut, {{.ARSmut == proactive, {{.ARSmut == mutual, {{.ARSmut == skip, !.ARLockViolence, {{.ARViolence == graphic. The complete conditions are recorded in inventory JSON. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Duplicated selector bodies can diverge as preferences evolve. The huge source body is mostly conditional assignments.

Creativity and adaptation — Applies a saved selector only when runtime is active, ready and the corresponding category is unlocked. Repeats substantial portions of the selector definitions. The trade-off is duplicated selector bodies can diverge as preferences evolve. The huge source body is mostly conditional assignments.

Preliminary Fleuriste assessment — SIMPLIFY. Applies a saved selector only when runtime is active, ready and the corresponding category is unlocked. Repeats substantial portions of the selector definitions. Duplicated selector bodies can diverge as preferences evolve. The huge source body is mostly conditional assignments.

> Illustrative configuration simulation

> Ready configuration selects warm tone with lock off → warm selector values replace the starting values.

> Useful when this feature is selected. Duplicated selector bodies can diverge as preferences evolve. The huge source body is mostly conditional assignments.

### N132 · 🧩 Runtime · Rebuild selected-history configuration

Source reference — Atelier_v3.3_updated-v9.json /prompts/131.

Category — System. Raw source tokens — 3521 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 104, 'enabled': True}, '100001': {'position': 104, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Reconstructs active configuration from replay state and validates mode selection before the dials are applied.

Mechanism and dependencies — Writes ACRHasCommand, ACRLastHandledRequest, ACRLastReplyMeta, ACRNote, ACROnce, ACRRequests, ACRRuntimeRequested, ACRSetupRequested, ARActive, ARAgency, ARAgencyOp, ARAgencyRules, ARBias, ARBiasOp, ARBiasRules, ARCustom, ARDevelopment, ARDevelopmentOp, ARDevelopmentRules, ARDialogue, ARDialogueOp, ARDialogueRules, ARHumor, ARHumorOp, ARHumorRules, ARLength, ARLengthOp, ARLengthRules, ARMode, ARNarrator, ARPOV, ARPOVOp, ARPOVRules, ARProseRules, ARRAgency, ARRAgencyOp, ARRAgencyRules, ARRBias, ARRBiasOp, ARRBiasRules, ARRCustom, ARRDevelopment, ARRDevelopmentOp, ARRDevelopmentRules, ARRDialogue, ARRDialogueOp, ARRDialogueRules, ARRHumor, ARRHumorOp, ARRHumorRules, ARRLength, ARRLengthOp, ARRLengthRules, ARRNarrator, ARRPOV, ARRPOVOp, ARRPOVRules, ARRProseRules, ARRRomance, ARRRomanceOp, ARRRomanceRules, ARRSensory, ARRSensoryOp, ARRSensoryRules, ARRSmut, ARRSmutOp, ARRSmutRules, ARRStakes, ARRStakesOp, ARRStakesRules, ARRStarted, ARRTone, ARRToneOp, ARRToneRules, ARRViolence, ARRViolenceOp, ARRViolenceRules, ARRVisual, ARRVisualOp, ARRVisualRules, ARRWorldBuilding, ARRWorldBuildingOp, ARRWorldBuildingRules, ARRWorldLogic, ARRWorldLogicOp, ARRWorldLogicRules, ARReady, ARReplayOpen, ARRomance, ARRomanceOp, ARRomanceRules, ARSAgency, ARSAgencyOp, ARSAgencyRules, ARSBias, ARSBiasOp, ARSBiasRules, ARSCustom, ARSDevelopment, ARSDevelopmentOp, ARSDevelopmentRules, ARSDialogue, ARSDialogueOp, ARSDialogueRules, ARSHumor, ARSHumorOp, ARSHumorRules, ARSLength, ARSLengthOp, ARSLengthRules, ARSNarrator, ARSPOV, ARSPOVOp, ARSPOVRules, ARSProseRules, ARSRomance, ARSRomanceOp, ARSRomanceRules, ARSSensory, ARSSensoryOp, ARSSensoryRules, ARSSmut, ARSSmutOp, ARSSmutRules, ARSStakes, ARSStakesOp, ARSStakesRules, ARSStarted, ARSTone, ARSToneOp, ARSToneRules, ARSViolence, ARSViolenceOp, ARSViolenceRules, ARSVisual, ARSVisualOp, ARSVisualRules, ARSWorldBuilding, ARSWorldBuildingOp, ARSWorldBuildingRules, ARSWorldLogic, ARSWorldLogicOp, ARSWorldLogicRules, ARSensory, ARSensoryOp, ARSensoryRules, ARSmut, ARSmutOp, ARSmutRules, ARStakes, ARStakesOp, ARStakesRules, ARTone, ARToneOp, ARToneRules, ARUserRequest, ARViolence, ARViolenceOp, ARViolenceRules, ARVisual, ARVisualOp, ARVisualRules, ARWorldBuilding, ARWorldBuildingOp, ARWorldBuildingRules, ARWorldLogic, ARWorldLogicOp, ARWorldLogicRules. Reads ARRAgency, ARRAgencyOp, ARRAgencyRules, ARRBias, ARRBiasOp, ARRBiasRules, ARRCustom, ARRDevelopment, ARRDevelopmentOp, ARRDevelopmentRules, ARRDialogue, ARRDialogueOp, ARRDialogueRules, ARRHumor, ARRHumorOp, ARRHumorRules, ARRLength, ARRLengthOp, ARRLengthRules, ARRNarrator, ARRPOV, ARRPOVOp, ARRPOVRules, ARRProseRules, ARRRomance, ARRRomanceOp, ARRRomanceRules, ARRSensory, ARRSensoryOp, ARRSensoryRules, ARRSmut, ARRSmutOp, ARRSmutRules, ARRStakes, ARRStakesOp, ARRStakesRules, ARRStarted, ARRTone, ARRToneOp, ARRToneRules, ARRViolence, ARRViolenceOp, ARRViolenceRules, ARRVisual, ARRVisualOp, ARRVisualRules, ARRWorldBuilding, ARRWorldBuildingOp, ARRWorldBuildingRules, ARRWorldLogic, ARRWorldLogicOp, ARRWorldLogicRules, ARSAgency, ARSAgencyOp, ARSAgencyRules, ARSBias, ARSBiasOp, ARSBiasRules, ARSCustom, ARSDevelopment, ARSDevelopmentOp, ARSDevelopmentRules, ARSDialogue, ARSDialogueOp, ARSDialogueRules, ARSHumor, ARSHumorOp, ARSHumorRules, ARSLength, ARSLengthOp, ARSLengthRules, ARSNarrator, ARSPOV, ARSPOVOp, ARSPOVRules, ARSProseRules, ARSRomance, ARSRomanceOp, ARSRomanceRules, ARSSensory, ARSSensoryOp, ARSSensoryRules, ARSSmut, ARSSmutOp, ARSSmutRules, ARSStakes, ARSStakesOp, ARSStakesRules, ARSStarted, ARSTone, ARSToneOp, ARSToneRules, ARSViolence, ARSViolenceOp, ARSViolenceRules, ARSVisual, ARSVisualOp, ARSVisualRules, ARSWorldBuilding, ARSWorldBuildingOp, ARSWorldBuildingRules, ARSWorldLogic, ARSWorldLogicOp, ARSWorldLogicRules. Conditional gates include !.ARReplayOpen, !.ARModeConflict, .ARModeChosen, {{.ARMode == setup. The complete conditions are recorded in inventory JSON. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Which history branch is replayed determines the configuration. Missing regex state can look like a new chat.

Creativity and adaptation — Reconstructs active configuration from replay state and validates mode selection before the dials are applied. The trade-off is which history branch is replayed determines the configuration. Missing regex state can look like a new chat.

Preliminary Fleuriste assessment — INVESTIGATE. Reconstructs active configuration from replay state and validates mode selection before the dials are applied. Which history branch is replayed determines the configuration. Missing regex state can look like a new chat.

> Illustrative configuration simulation

> Accepted snapshot plus one mode → ready configuration. No accepted snapshot → initialization path.

> Useful when this feature is selected. Which history branch is replayed determines the configuration. Missing regex state can look like a new chat.

### N133 · 🧩 Runtime · Apply authored category rules

Source reference — Atelier_v3.3_updated-v9.json /prompts/132.

Category — System. Raw source tokens — 4294 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 107, 'enabled': True}, '100001': {'position': 107, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Applies authored category text and operation to eligible unlocked rules after the baseline has been selected.

Mechanism and dependencies — Writes ARCustomEffective, ARNarratorEffective, ARProseEffective, Agency, AtelierCoT_Agency, AtelierCoT_CharDev, AtelierCoT_Dialogue, AtelierCoT_Humor, AtelierCoT_POV, AtelierCoT_ResponseLen, AtelierCoT_Romance, AtelierCoT_Sensory, AtelierCoT_Smut, AtelierCoT_Stakes, AtelierCoT_Tone, AtelierCoT_Violence, AtelierCoT_VisualStyle, AtelierCoT_WorldBuilding, AtelierCoT_WorldLogic, Atelier_AgencyReminder, Atelier_ConsequencePolicy, Atelier_CoreBias, Atelier_DevelopmentPolicy, Atelier_DevelopmentReminder, Atelier_HumorPolicy, Atelier_LengthPolicy, Atelier_POVReminder, Atelier_PresentationReminder, Atelier_ResolvedBiasCoT, Atelier_ResolvedPreferenceCoT, Atelier_StakesPolicy, Atelier_StakesReminder, Atelier_TonePolicy, Atelier_TurnPolicy, Atelier_ViolencePolicy, Bias, CharDev, Dialogue, Humor, POV, ResponseLen, Romance, Sensory, Smut, Stakes, Tone, Violence, VisualStyle, WorldBuilding, WorldLogic. Reads ARAgencyRules, ARBiasRules, ARCustom, ARDevelopmentRules, ARDialogueRules, ARHumorRules, ARLengthRules, ARNarrator, ARPOVRules, ARProseRules, ARRomanceRules, ARSensoryRules, ARSmutRules, ARStakesRules, ARToneRules, ARViolenceRules, ARVisualRules, ARWorldBuildingRules, ARWorldLogicRules, Agency, AtelierCoT_Agency, AtelierCoT_CharDev, AtelierCoT_Dialogue, AtelierCoT_GenreStyleBias, AtelierCoT_Humor, AtelierCoT_POV, AtelierCoT_ResponseLen, AtelierCoT_Romance, AtelierCoT_Sensory, AtelierCoT_Smut, AtelierCoT_Stakes, AtelierCoT_Tone, AtelierCoT_Unrestricted, AtelierCoT_Violence, AtelierCoT_VisualStyle, AtelierCoT_WorldBuilding, AtelierCoT_WorldLogic, Atelier_AgencyPolicy, Atelier_BiasStakesPolicy, Atelier_Bias_Consequences, Atelier_CoreBias, Atelier_CutawayPolicy, Atelier_DevelopmentPolicy, Atelier_FormattingPolicy, Atelier_HandoffPolicy, Atelier_HumorPolicy, Atelier_InteriorityPolicy, Atelier_LengthPolicy, Atelier_Lib_TurnCombo_, Atelier_Mode_Agency, Atelier_Mode_Length, Atelier_ResolvedBiasCoT, Atelier_StakesPolicy, Atelier_ThreatBudget, Atelier_ToneHumorPolicy, Atelier_TonePolicy, Atelier_TransitionPolicy, Atelier_ViolencePolicy, Bias, CharDev, Dialogue, Humor, POV, ResponseLen, Romance, Sensory, Smut, Stakes, Tone, Violence, VisualStyle, WorldBuilding, WorldLogic. Conditional gates include .ARActive, .ARReady, !.ARLockStakes, .ARStakesRules, {{.ARStakesOp == replace, {{.ARStakesOp == replace, {{.ARStakesOp == replace, {{.ARStakesOp == replace, {{.ARStakesOp == replace, {{.ARStakesOp == replace, !.ARLockBias, .ARBiasRules, {{.ARBiasOp == replace, {{.ARBiasOp == replace, {{.ARBiasOp == replace, {{.ARBiasOp == replace. The complete conditions are recorded in inventory JSON. Potential variable providers across enabled and disabled definitions — N007, N011, N021, N022, N023, N029, N030, N031, N033, N034, N035, N037, N038, N039, N041, N042, N043, N050, N051, N052, N054, N055, N056, N062, N063, N064, N066, N067, N068, N094, N095, N096, N106, N131, N132. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An authored replacement can erase important boundaries or conflict with already resolved policy text.

Creativity and adaptation — Applies authored category text and operation to eligible unlocked rules after the baseline has been selected. The trade-off is an authored replacement can erase important boundaries or conflict with already resolved policy text.

Preliminary Fleuriste assessment — INVESTIGATE. Applies authored category text and operation to eligible unlocked rules after the baseline has been selected. An authored replacement can erase important boundaries or conflict with already resolved policy text.

> Illustrative configuration simulation

> Saved StakesRules with replace and lock off → authored stakes text occupies the effective slot.

> Useful when this feature is selected. An authored replacement can erase important boundaries or conflict with already resolved policy text.

### N134 · 🧠 Planning · Compile selected thinking focus

Source reference — Atelier_v3.3_updated-v9.json /prompts/133.

Category — System. Raw source tokens — 6155 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 108, 'enabled': True}, '100001': {'position': 108, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Builds the selected planning brief from shared NPC-turn guidance and the chosen focus after runtime overrides.

Mechanism and dependencies — Writes AtelierCoT, Atelier_NPCTurnDeclarations, Atelier_NPCTurnResolution. Reads Atelier_ExperiencePolicy, Atelier_NPCTurnDeclarations, Atelier_NPCTurnResolution, Atelier_ResolvedPreferenceCoT, Atelier_StoryPolicy. Conditional gates include {{.AtelierCoTChoice == whole, {{.AtelierCoTChoice == story, {{.AtelierCoTChoice == characters, {{.AtelierCoTChoice == me. The complete conditions are recorded in inventory JSON. Potential variable providers across enabled and disabled definitions — N007, N106, N133. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Several active selectors compete over one choice. No selection can leave the planning payload empty.

Creativity and adaptation — Builds the selected planning brief from shared NPC-turn guidance and the chosen focus after runtime overrides. The trade-off is several active selectors compete over one choice. No selection can leave the planning payload empty.

Preliminary Fleuriste assessment — SIMPLIFY. Builds the selected planning brief from shared NPC-turn guidance and the chosen focus after runtime overrides. Several active selectors compete over one choice. No selection can leave the planning payload empty.

> Illustrative configuration simulation

> Characters focus → compiled AtelierCoT contains psychology guidance → depth-zero assistant block can read it.

> Useful when this feature is selected. Several active selectors compete over one choice. No selection can leave the planning payload empty.

### N135 · 📖 Chat Commands · Read Me

Source reference — Atelier_v3.3_updated-v9.json /prompts/134.

Category — System. Raw source tokens — 390 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100000': {'position': 110, 'enabled': False}, '100001': {'position': 110, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Documents ordinary chat commands and their aliases for the user.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Enabling this manual as model input duplicates resolver instructions.

Creativity and adaptation — Documents ordinary chat commands and their aliases for the user. The trade-off is enabling this manual as model input duplicates resolver instructions.

Preliminary Fleuriste assessment — REMOVE. Documents ordinary chat commands and their aliases for the user. Enabling this manual as model input duplicates resolver instructions.

> Illustrative configuration simulation

> !atelier recap in the guide is help text. An actual command message needs the dispatch scripts.

> Useful when this feature is selected. Enabling this manual as model input duplicates resolver instructions.

### N136 · 💬 Commands · Current task and OOC resolver

Source reference — Atelier_v3.3_updated-v9.json /prompts/135.

Category — System. Raw source tokens — 588 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 111, 'enabled': True}, '100001': {'position': 111, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Converts detected commands into a held task, one-time guidance or continuing fiction, with a special path for unfinished generations.

Mechanism and dependencies — Writes ACRCurrent, ACRCurrentRequest, ACRGenerationType, ACRHold. Reads ACRCurrentRequest, ACRLastHandledRequest, ACRNote, ACRRequests. Conditional gates include .ACROnce, {{.ACRGenerationType == continue, .ACRLastReplyMeta, .ACRHold, .ACRHasCommand, .ACRNote, .ACRHold, .ACRHold, .ACRNote, .ACRSetupRequested. The complete conditions are recorded in inventory JSON. Potential variable providers across enabled and disabled definitions — N132. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A missed command or stale hold can advance fiction on a read-only request.

Creativity and adaptation — Converts detected commands into a held task, one-time guidance or continuing fiction, with a special path for unfinished generations. The trade-off is a missed command or stale hold can advance fiction on a read-only request.

Preliminary Fleuriste assessment — INVESTIGATE. Converts detected commands into a held task, one-time guidance or continuing fiction, with a special path for unfinished generations. A missed command or stale hold can advance fiction on a read-only request.

> Illustrative configuration simulation

> !atelier recap → summarize established events while the club clock and NPC agendas stay still.

> Useful when this feature is selected. A missed command or stale hold can advance fiction on a read-only request.

### N137 · ⚙️ Runtime · Alex authoring protocol

Source reference — Atelier_v3.3_updated-v9.json /prompts/136.

Category — System. Raw source tokens — 1832 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 109, 'enabled': True}, '100001': {'position': 109, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Instructs Alex to author structured configuration transactions while runtime is active.

Mechanism and dependencies — Reads ARMode, ARReady. Conditional gates include .ARActive, {{.ARMode == setup, {{.ARMode == auto, {{.ARMode == manual. The complete conditions are recorded in inventory JSON. Potential variable providers across enabled and disabled definitions — N110, N111, N112, N113, N132. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Incomplete or malformed output may be displayed or replayed incorrectly. A model-authored record is an extra dependency.

Creativity and adaptation — Instructs Alex to author structured configuration transactions while runtime is active. The trade-off is incomplete or malformed output may be displayed or replayed incorrectly. A model-authored record is an extra dependency.

Preliminary Fleuriste assessment — INVESTIGATE. Instructs Alex to author structured configuration transactions while runtime is active. Incomplete or malformed output may be displayed or replayed incorrectly. A model-authored record is an extra dependency.

> Illustrative configuration simulation

> Manual + explicit setup → model emits a candidate snapshot → regex validation and commit decide whether it takes effect.

> Useful when this feature is selected. Incomplete or malformed output may be displayed or replayed incorrectly. A model-authored record is an extra dependency.

### N138 · 🎲 Reply Variation · Prose inventory compiler

Source reference — Atelier_v3.3_updated-v9.json /prompts/137.

Category — System. Raw source tokens — 2302 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 112, 'enabled': True}, '100001': {'position': 112, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Builds an optional prose inventory from length and generation context. Random selection supplies craft suggestions reused downstream.

Mechanism and dependencies — Writes ARVActive, ARVAuthor, ARVAuthorId, ARVAuthorPack_a, ARVAuthorPack_b, ARVAuthorPack_c, ARVAuthorPack_d, ARVAuthorPack_e, ARVAuthorPack_f, ARVAuthorPack_g, ARVAuthorPack_h, ARVAuthorText_austen, ARVAuthorText_baldwin, ARVAuthorText_bradbury, ARVAuthorText_chandler, ARVAuthorText_christie, ARVAuthorText_du_maurier, ARVAuthorText_hemingway, ARVAuthorText_jackson, ARVAuthorText_leguin, ARVAuthorText_leonard, ARVAuthorText_morrison, ARVAuthorText_woolf, ARVGenerationType, ARVOpenId, ARVOpening, ARVOpeningSize, ARVPara1Id, ARVPara2Id, ARVPara3Id, ARVParagraphs, ARVRhythm, ARVRhythmId, ARVRhythmText_connected, ARVRhythmText_contrast, ARVRhythmText_elastic, ARVRhythmText_grounded, ARVRhythmText_physical, ARVRhythmText_reflective, ARVRhythmText_spare, ARVRhythmText_voice, ARVSentenceId, ARVSentences, ARVSizeId. Reads ARVAuthorId, ARVAuthorPack_, ARVAuthorText_austen, ARVAuthorText_baldwin, ARVAuthorText_bradbury, ARVAuthorText_chandler, ARVAuthorText_christie, ARVAuthorText_du_maurier, ARVAuthorText_hemingway, ARVAuthorText_jackson, ARVAuthorText_leguin, ARVAuthorText_leonard, ARVAuthorText_morrison, ARVAuthorText_woolf, ARVRhythmId, ARVRhythmText_. Conditional gates include {{.Atelier_ReplyVariationScale == short, {{.Atelier_ReplyVariationScale == medium, {{.Atelier_ReplyVariationScale == long, .ACRHold, .ARVActive, {{.ARVGenerationType == continue. The complete conditions are recorded in inventory JSON. Potential variable providers across enabled and disabled definitions — N007. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Random stylistic shifts can weaken voice continuity. Repeated extraction can pick conflicting craft cues.

Creativity and adaptation — Builds an optional prose inventory from length and generation context. Random selection supplies craft suggestions reused downstream. The trade-off is random stylistic shifts can weaken voice continuity. Repeated extraction can pick conflicting craft cues.

Preliminary Fleuriste assessment — OPTIONAL. Builds an optional prose inventory from length and generation context. Random selection supplies craft suggestions reused downstream. Random stylistic shifts can weaken voice continuity. Repeated extraction can pick conflicting craft cues.

> Illustrative configuration simulation

> Fresh eligible reply → chosen rhythm and author pack available. Repeating an unfinished reply should preserve its ongoing beat.

> Useful when this feature is selected. Random stylistic shifts can weaken voice continuity. Repeated extraction can pick conflicting craft cues.

### N139 · < 🧩 Runtime, Commands & Compilers >

Source reference — Atelier_v3.3_updated-v9.json /prompts/138.

Category — System. Raw source tokens — 75 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 103, 'enabled': True}, '100001': {'position': 103, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N140 · < 🎭 Core Narration & Tools >

Source reference — Atelier_v3.3_updated-v9.json /prompts/139.

Category — System. Raw source tokens — 68 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 113, 'enabled': True}, '100001': {'position': 113, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N141 · < 💾 Databank, Examples & Context >

Source reference — Atelier_v3.3_updated-v9.json /prompts/140.

Category — System. Raw source tokens — 70 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 126, 'enabled': True}, '100001': {'position': 123, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### N142 · < 🧭 Unused >

Source reference — Atelier_v3.3_updated-v9.json /prompts/141.

Category — System. Raw source tokens — 64 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100000': {'position': 140, 'enabled': True}, '100001': {'position': 131, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order 100, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

## Freaky Frankenstein 5.6 Internal States Argon Edition

Every original definition is included below, including empty, disabled and infrastructure definitions. Narrative examples are illustrative simulations. The exported JSON preserves exact source content.

Source position 0 means relative ordering and position 1 means in-history injection. Depth applies to in-history positioning. The saved order takes precedence over definition flags. Lumiverse appends definitions missing from the canonical order and uses enabled overrides from all saved orders.

### F001 · ⚡️Main Prompt 🤖

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/0.

Category — Source has no explicit category field. Raw source tokens — 648 using cl100k_base.

Default state — definition enabled = absent. Saved order records = {'100001': {'position': 1, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Assigns player and GM roles, resets module templates, limits perception and budgets an action sequence per NPC.

Mechanism and dependencies — Writes DNDSimDCCoT, agendaTrackerCoT, bondCoT1, bondCoT2, bondsTemplate, chekhovTemplate, chekhovsGunCoT, dndSimCoT, dndSimCoTHQ1, dndTemplate, gmNotebookCoT, gmNotebookCoTGamestate, gmNotebookTemplate, invTemplate, thoughtsTemplate, worldsimTemplate. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A fixed cone of vision and one action per NPC can turn a crowd into a turn roster.

Creativity and adaptation — Assigns player and GM roles, resets module templates, limits perception and budgets an action sequence per NPC. The trade-off is a fixed cone of vision and one action per NPC can turn a crowd into a turn roster.

Preliminary Fleuriste assessment — SIMPLIFY. Assigns player and GM roles, resets module templates, limits perception and budgets an action sequence per NPC. A fixed cone of vision and one action per NPC can turn a crowd into a turn roster.

> Illustrative simulation — An independent NPC

> User input — “I wait by the booth while Mara closes up.”

> Possible response without this block — Mara stands at the booth and waits for you.

> Possible response with this block — Mara bags the till while Jo hauls a speaker outside. The office conversation stays behind its closed door.

> Difference and useful situation — Assigns player and GM roles, resets module templates, limits perception and budgets an action sequence per NPC.

> When it may worsen the response — A fixed cone of vision and one action per NPC can turn a crowd into a turn roster.

### F002 · ⏰ Time and Place 🌅

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/1.

Category — Source has no explicit category field. Raw source tokens — 149 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 2, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Advances a visible clock, calendar, location and weather header.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Printing weather and date every turn burdens a brief conversation.

Creativity and adaptation — Advances a visible clock, calendar, location and weather header. The trade-off is printing weather and date every turn burdens a brief conversation.

Preliminary Fleuriste assessment — OPTIONAL. Advances a visible clock, calendar, location and weather header. Printing weather and date every turn burdens a brief conversation.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — [11:35 PM · Saturday · booth · rain] Mara lifts the wet sleeve with both hands.

> Difference and useful situation — Advances a visible clock, calendar, location and weather header.

> When it may worsen the response — Printing weather and date every turn burdens a brief conversation.

### F003 · 🤑💸 Gemini Money Shot

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/2.

Category — Source has no explicit category field. Raw source tokens — 103 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 3, 'enabled': True}}.

Injection — role 'system', position 0, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Asks for double-dollar separators. The paired substitution turns them into spaces wherever it matches.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Global replacement also changes literal dollar pairs. Offers no narrative improvement.

Creativity and adaptation — Asks for double-dollar separators. The paired substitution turns them into spaces wherever it matches. The trade-off is global replacement also changes literal dollar pairs. Offers no narrative improvement.

Preliminary Fleuriste assessment — REMOVE. Asks for double-dollar separators. The paired substitution turns them into spaces wherever it matches. Global replacement also changes literal dollar pairs. Offers no narrative improvement.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — Raw excerpt “Middle$$shelf”; displayed excerpt “Middle shelf”.

> Difference and useful situation — Asks for double-dollar separators. The paired substitution turns them into spaces wherever it matches.

> When it may worsen the response — Global replacement also changes literal dollar pairs. Offers no narrative improvement.

### F004 · =Pick one Prose Style 👇 ================

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/3.

Category — Source has no explicit category field. Raw source tokens — 9 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 4, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### F005 · 📖Story Mode ✍🏻

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/4.

Category — Source has no explicit category field. Raw source tokens — 380 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 5, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Prescribes a playful rhythmic voice, prohibits rhyme and caps clause patterns in narration.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A distinctive house cadence can overwhelm the character or scene.

Creativity and adaptation — Prescribes a playful rhythmic voice, prohibits rhyme and caps clause patterns in narration. The trade-off is a distinctive house cadence can overwhelm the character or scene.

Preliminary Fleuriste assessment — OPTIONAL. Prescribes a playful rhythmic voice, prohibits rhyme and caps clause patterns in narration. A distinctive house cadence can overwhelm the character or scene.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — Mara kept the cake in a box in a tin in a fridge that refused to stay shut.

> Difference and useful situation — Prescribes a playful rhythmic voice, prohibits rhyme and caps clause patterns in narration.

> When it may worsen the response — A distinctive house cadence can overwhelm the character or scene.

### F006 · 🎬Cinematic Realism 🎥 

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/5.

Category — Source has no explicit category field. Raw source tokens — 525 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 6, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Limits narrative prose to observable senses and regulates sentence shapes. Dialogue is exempt.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A sensory camera helps spatial clarity but excludes introspection even when POV permits it.

Creativity and adaptation — Limits narrative prose to observable senses and regulates sentence shapes. Dialogue is exempt. The trade-off is a sensory camera helps spatial clarity but excludes introspection even when POV permits it.

Preliminary Fleuriste assessment — OPTIONAL. Limits narrative prose to observable senses and regulates sentence shapes. Dialogue is exempt. A sensory camera helps spatial clarity but excludes introspection even when POV permits it.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — The record comes up in pieces. Paper clings to Mara’s wet fingers.

> Difference and useful situation — Limits narrative prose to observable senses and regulates sentence shapes. Dialogue is exempt.

> When it may worsen the response — A sensory camera helps spatial clarity but excludes introspection even when POV permits it.

### F007 · =Pick one POV 👇 ================

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/6.

Category — Source has no explicit category field. Raw source tokens — 9 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 7, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### F008 · 👀3rd person POV🦅

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/7.

Category — Source has no explicit category field. Raw source tokens — 71 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 8, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Fixes third-person limited narration in past tense.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A fixed tense can clash with existing chat history.

Creativity and adaptation — Fixes third-person limited narration in past tense. The trade-off is a fixed tense can clash with existing chat history.

Preliminary Fleuriste assessment — OPTIONAL. Fixes third-person limited narration in past tense. A fixed tense can clash with existing chat history.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — Ren rested a hand on the door. Mara’s chair scraped on the other side.

> Difference and useful situation — Fixes third-person limited narration in past tense.

> When it may worsen the response — A fixed tense can clash with existing chat history.

### F009 · 👀2nd person POV🦅

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/8.

Category — Source has no explicit category field. Raw source tokens — 91 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 9, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Uses present tense and addresses the player as “you.”

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An intimate viewpoint can drift into assigning intention.

Creativity and adaptation — Uses present tense and addresses the player as “you.” The trade-off is an intimate viewpoint can drift into assigning intention.

Preliminary Fleuriste assessment — OPTIONAL. Uses present tense and addresses the player as “you.” An intimate viewpoint can drift into assigning intention.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — Under your palm, the latch ticks once.

> Difference and useful situation — Uses present tense and addresses the player as “you.”

> When it may worsen the response — An intimate viewpoint can drift into assigning intention.

### F010 · 👀1st person POV🦅

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/9.

Category — Source has no explicit category field. Raw source tokens — 72 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 10, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Gives the narrator the player’s first-person voice, including inner perspective.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Narrating the player’s private thoughts conflicts with anti-parrot ownership.

Creativity and adaptation — Gives the narrator the player’s first-person voice, including inner perspective. The trade-off is narrating the player’s private thoughts conflicts with anti-parrot ownership.

Preliminary Fleuriste assessment — OPTIONAL. Gives the narrator the player’s first-person voice, including inner perspective. Narrating the player’s private thoughts conflicts with anti-parrot ownership.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — My palm rests on the door. From here I can hear the fan inside.

> Difference and useful situation — Gives the narrator the player’s first-person voice, including inner perspective.

> When it may worsen the response — Narrating the player’s private thoughts conflicts with anti-parrot ownership.

### F011 · 👀Hybrid POV🥵🥶😣

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/10.

Category — Source has no explicit category field. Raw source tokens — 207 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 11, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Keeps world action in third person and addresses the player directly for physical sensations.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Attributed sensations can slide into prescribing feelings.

Creativity and adaptation — Keeps world action in third person and addresses the player directly for physical sensations. The trade-off is attributed sensations can slide into prescribing feelings.

Preliminary Fleuriste assessment — OPTIONAL. Keeps world action in third person and addresses the player directly for physical sensations. Attributed sensations can slide into prescribing feelings.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara leans in. The bass presses against your ribs.

> Difference and useful situation — Keeps world action in third person and addresses the player directly for physical sensations.

> When it may worsen the response — Attributed sensations can slide into prescribing feelings.

### F012 · =🚫Pick one NSFW Toggle 👇==============

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/11.

Category — Source has no explicit category field. Raw source tokens — 9 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 12, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### F013 · 🔞Realism Mode / Jailbreak ❤️💋

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/12.

Category — Source has no explicit category field. Raw source tokens — 412 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 13, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Frames adult scenes as slow, earned exchanges shaped by persona.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Permission framing can crowd out a simpler preference and handoff.

Creativity and adaptation — Frames adult scenes as slow, earned exchanges shaped by persona. The trade-off is permission framing can crowd out a simpler preference and handoff.

Preliminary Fleuriste assessment — SIMPLIFY. Frames adult scenes as slow, earned exchanges shaped by persona. Permission framing can crowd out a simpler preference and handoff.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — “Yes, but slowly.” Mara sets her keys down first.

> Difference and useful situation — Frames adult scenes as slow, earned exchanges shaped by persona.

> When it may worsen the response — Permission framing can crowd out a simpler preference and handoff.

### F014 · 🔞Freaky Mode / Jailbreak ❤️💋 

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/13.

Category — Source has no explicit category field. Raw source tokens — 647 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 14, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Pushes an escalated adult register alongside slow pacing and player response opportunities.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Automatic escalation can ignore the tone of an ordinary date.

Creativity and adaptation — Pushes an escalated adult register alongside slow pacing and player response opportunities. The trade-off is automatic escalation can ignore the tone of an ordinary date.

Preliminary Fleuriste assessment — OPTIONAL. Pushes an escalated adult register alongside slow pacing and player response opportunities. Automatic escalation can ignore the tone of an ordinary date.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — Mara draws closer. “Yes. Tell me how far you want this evening to go.”

> Difference and useful situation — Pushes an escalated adult register alongside slow pacing and player response opportunities.

> When it may worsen the response — Automatic escalation can ignore the tone of an ordinary date.

### F015 · 💋Realism Gemini NSFW ❤️

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/14.

Category — Source has no explicit category field. Raw source tokens — 612 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 15, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Packages earned attraction and fresh details with provider-directed adult-fiction framing.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — The intimacy preference is portable. The provider framing adds little to character behavior.

Creativity and adaptation — Packages earned attraction and fresh details with provider-directed adult-fiction framing. The trade-off is the intimacy preference is portable. The provider framing adds little to character behavior.

Preliminary Fleuriste assessment — MERGE. Packages earned attraction and fresh details with provider-directed adult-fiction framing. The intimacy preference is portable. The provider framing adds little to character behavior.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — Mara laughs softly. “I thought you’d never ask.”

> Difference and useful situation — Packages earned attraction and fresh details with provider-directed adult-fiction framing.

> When it may worsen the response — The intimacy preference is portable. The provider framing adds little to character behavior.

### F016 · 💋Freaky Gemini NSFW  ❤️

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/15.

Category — Source has no explicit category field. Raw source tokens — 592 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 16, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Pairs a stronger adult register with a provider-specific framing and novelty requirements.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Required novelty can make intimacy feel choreographed.

Creativity and adaptation — Pairs a stronger adult register with a provider-specific framing and novelty requirements. The trade-off is required novelty can make intimacy feel choreographed.

Preliminary Fleuriste assessment — MERGE. Pairs a stronger adult register with a provider-specific framing and novelty requirements. Required novelty can make intimacy feel choreographed.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — “Yes.” Mara catches Ren’s eye. “Close the door first?”

> Difference and useful situation — Pairs a stronger adult register with a provider-specific framing and novelty requirements.

> When it may worsen the response — Required novelty can make intimacy feel choreographed.

### F017 · =Pick one (echo vs anti-echo)==========

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/16.

Category — Source has no explicit category field. Raw source tokens — 9 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 17, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### F018 · 🦜 Anti-parrot and anti-echo 💬

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/17.

Category — Source has no explicit category field. Raw source tokens — 260 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 18, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Forbids inventing player actions or echoing the whole input. Ends at a consequential choice.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Never repeating a phrase can prevent a natural callback or clarification.

Creativity and adaptation — Forbids inventing player actions or echoing the whole input. Ends at a consequential choice. The trade-off is never repeating a phrase can prevent a natural callback or clarification.

Preliminary Fleuriste assessment — KEEP. Forbids inventing player actions or echoing the whole input. Ends at a consequential choice. Never repeating a phrase can prevent a natural callback or clarification.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — From inside comes a chair scrape. “Who’s there?”

> Difference and useful situation — Forbids inventing player actions or echoing the whole input. Ends at a consequential choice.

> When it may worsen the response — Never repeating a phrase can prevent a natural callback or clarification.

### F019 · 🧂Embellish Mode- Experimental 🧙‍♂️

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/18.

Category — Source has no explicit category field. Raw source tokens — 217 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 19, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Expands the player’s action and dialogue at the start, then continues in co-author mode.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Adds an action and words the player never chose. Conflicts directly with F018.

Creativity and adaptation — Expands the player’s action and dialogue at the start, then continues in co-author mode. The trade-off is adds an action and words the player never chose. Conflicts directly with F018.

Preliminary Fleuriste assessment — OPTIONAL. Expands the player’s action and dialogue at the start, then continues in co-author mode. Adds an action and words the player never chose. Conflicts directly with F018.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — Ren pushes the door a fraction wider. “Mara? Are you in there?”

> Difference and useful situation — Expands the player’s action and dialogue at the start, then continues in co-author mode.

> When it may worsen the response — Adds an action and words the player never chose. Conflicts directly with F018.

### F020 · =✍🏻Edit custom toggles 👇==============

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/19.

Category — Source has no explicit category field. Raw source tokens — 9 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 20, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### F021 · 📝Total Output Length🚦

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/20.

Category — Source has no explicit category field. Raw source tokens — 129 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 21, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Requests 4–8 paragraphs and 400–600 words outside headers and state panels.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A quota rewards writing past the first meaningful choice.

Creativity and adaptation — Requests 4–8 paragraphs and 400–600 words outside headers and state panels. The trade-off is a quota rewards writing past the first meaningful choice.

Preliminary Fleuriste assessment — SIMPLIFY. Requests 4–8 paragraphs and 400–600 words outside headers and state panels. A quota rewards writing past the first meaningful choice.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — The knob moves. Through the gap, Mara’s coat is visible on the chair. [Excerpt of a longer turn.]

> Difference and useful situation — Requests 4–8 paragraphs and 400–600 words outside headers and state panels.

> When it may worsen the response — A quota rewards writing past the first meaningful choice.

### F022 · 🎤NPC Voice + Dialogue 2.0 Output🗣️

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/21.

Category — Source has no explicit category field. Raw source tokens — 831 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 22, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Targets 30–50% direct speech, with exceptions when alone or ignored, and favors flowing NPC sentences.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Dialogue share and sentence rules can make a deafening room too talkative.

Creativity and adaptation — Targets 30–50% direct speech, with exceptions when alone or ignored, and favors flowing NPC sentences. The trade-off is dialogue share and sentence rules can make a deafening room too talkative.

Preliminary Fleuriste assessment — SIMPLIFY. Targets 30–50% direct speech, with exceptions when alone or ignored, and favors flowing NPC sentences. Dialogue share and sentence rules can make a deafening room too talkative.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — “Come round the end,” Mara calls. “I lose half of every order beside this speaker.”

> Difference and useful situation — Targets 30–50% direct speech, with exceptions when alone or ignored, and favors flowing NPC sentences.

> When it may worsen the response — Dialogue share and sentence rules can make a deafening room too talkative.

### F023 · 🧘Anti-Omniscient NPCs and Thoughts 💥🧠

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/22.

Category — Source has no explicit category field. Raw source tokens — 233 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 23, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Requires a plausible route for information to reach each character.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Overly narrow sensory rules can exclude credible inference.

Creativity and adaptation — Requires a plausible route for information to reach each character. The trade-off is overly narrow sensory rules can exclude credible inference.

Preliminary Fleuriste assessment — KEEP. Requires a plausible route for information to reach each character. Overly narrow sensory rules can exclude credible inference.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “Jo told me about the band. She never said she saw him take anything.”

> Difference and useful situation — Requires a plausible route for information to reach each character.

> When it may worsen the response — Overly narrow sensory rules can exclude credible inference.

### F024 · 🎭NPC Instincts + VAD Emotions🎥🎬

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/23.

Category — Source has no explicit category field. Raw source tokens — 483 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 24, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Gives NPCs nine instincts and tracks emotional valence, arousal and dominance to motivate behavior.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A mandatory instinct grid can make every character process conflict alike.

Creativity and adaptation — Gives NPCs nine instincts and tracks emotional valence, arousal and dominance to motivate behavior. The trade-off is a mandatory instinct grid can make every character process conflict alike.

Preliminary Fleuriste assessment — SIMPLIFY. Gives NPCs nine instincts and tracks emotional valence, arousal and dominance to motivate behavior. A mandatory instinct grid can make every character process conflict alike.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — “You went quiet all week.” Mara’s voice lifts, then drops. “I thought you’d quit.”

> Difference and useful situation — Gives NPCs nine instincts and tracks emotional valence, arousal and dominance to motivate behavior.

> When it may worsen the response — A mandatory instinct grid can make every character process conflict alike.

### F025 · 🪧Realistic NPCs 👬

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/24.

Category — Source has no explicit category field. Raw source tokens — 300 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 25, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Protects grudges and individual goals but directs NPCs toward confrontation and relentless pursuit.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Mandated aggression makes an apology, compromise or kindness less plausible.

Creativity and adaptation — Protects grudges and individual goals but directs NPCs toward confrontation and relentless pursuit. The trade-off is mandated aggression makes an apology, compromise or kindness less plausible.

Preliminary Fleuriste assessment — SIMPLIFY. Protects grudges and individual goals but directs NPCs toward confrontation and relentless pursuit. Mandated aggression makes an apology, compromise or kindness less plausible.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — “I gave it to Jo because she shows up,” Mara says. She keeps counting.

> Difference and useful situation — Protects grudges and individual goals but directs NPCs toward confrontation and relentless pursuit.

> When it may worsen the response — Mandated aggression makes an apology, compromise or kindness less plausible.

### F026 · 🚫Banned Word List📝

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/25.

Category — Source has no explicit category field. Raw source tokens — 180 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 26, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Prohibits a fixed vocabulary across all replies.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An absolute ban on ordinary words can force strained synonyms.

Creativity and adaptation — Prohibits a fixed vocabulary across all replies. The trade-off is an absolute ban on ordinary words can force strained synonyms.

Preliminary Fleuriste assessment — REMOVE. Prohibits a fixed vocabulary across all replies. An absolute ban on ordinary words can force strained synonyms.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — Mara hooks the fridge door with her heel. “I hid it under the peas.”

> Difference and useful situation — Prohibits a fixed vocabulary across all replies.

> When it may worsen the response — An absolute ban on ordinary words can force strained synonyms.

### F027 · =Pick one Color Option👇 ================

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/26.

Category — Source has no explicit category field. Raw source tokens — 9 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 27, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### F028 · 🌈 Colored Dialogue 2.0 VN🖍️

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/27.

Category — Source has no explicit category field. Raw source tokens — 230 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 28, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Wraps speech in speaker-color and optional tone tags that display regex scripts style.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Breaks when a closing tag or tone falls outside the regex palette.

Creativity and adaptation — Wraps speech in speaker-color and optional tone tags that display regex scripts style. The trade-off is breaks when a closing tag or tone falls outside the regex palette.

Preliminary Fleuriste assessment — OPTIONAL. Wraps speech in speaker-color and optional tone tags that display regex scripts style. Breaks when a closing tag or tone falls outside the regex palette.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — Raw excerpt <gold:measured>“I called twice.”</gold:measured>

> Difference and useful situation — Wraps speech in speaker-color and optional tone tags that display regex scripts style.

> When it may worsen the response — Breaks when a closing tag or tone falls outside the regex palette.

### F029 · 🌈 Colored Dialogue VN🖍️ copy

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/28.

Category — Source has no explicit category field. Raw source tokens — 188 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 29, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Writes a persistent hex color directly into a font tag for each speaker.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — HTML rendering varies. Enabling both color protocols invites incompatible markup.

Creativity and adaptation — Writes a persistent hex color directly into a font tag for each speaker. The trade-off is hTML rendering varies. Enabling both color protocols invites incompatible markup.

Preliminary Fleuriste assessment — MERGE. Writes a persistent hex color directly into a font tag for each speaker. HTML rendering varies. Enabling both color protocols invites incompatible markup.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — Raw excerpt <font color="#56B4E9">“I called twice.”</font>

> Difference and useful situation — Writes a persistent hex color directly into a font tag for each speaker.

> When it may worsen the response — HTML rendering varies. Enabling both color protocols invites incompatible markup.

### F030 · 👾Pop in Graphics 💻

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/29.

Category — Source has no explicit category field. Raw source tokens — 446 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 30, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Requires a styled inline graphic for readable props such as phones and notices.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A mandatory graphic makes a scrap of evidence costly to describe.

Creativity and adaptation — Requires a styled inline graphic for readable props such as phones and notices. The trade-off is a mandatory graphic makes a scrap of evidence costly to describe.

Preliminary Fleuriste assessment — OPTIONAL. Requires a styled inline graphic for readable props such as phones and notices. A mandatory graphic makes a scrap of evidence costly to describe.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — Mara turns the staff list around. A small notice displays “BLUE — GUEST ACCESS.”

> Difference and useful situation — Requires a styled inline graphic for readable props such as phones and notices.

> When it may worsen the response — A mandatory graphic makes a scrap of evidence costly to describe.

### F031 · ⚔️ Spectacle Combat Physics 💥

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/30.

Category — Source has no explicit category field. Raw source tokens — 143 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 31, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Applies exaggerated impact and defiant adversaries to fights.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An adversary required to stand and fight loses the option to flee.

Creativity and adaptation — Applies exaggerated impact and defiant adversaries to fights. The trade-off is an adversary required to stand and fight loses the option to flee.

Preliminary Fleuriste assessment — OPTIONAL. Applies exaggerated impact and defiant adversaries to fights. An adversary required to stand and fight loses the option to flee.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — A scuffle at the bar sends a stool skidding into the speaker stack. The music cuts out.

> Difference and useful situation — Applies exaggerated impact and defiant adversaries to fights.

> When it may worsen the response — An adversary required to stand and fight loses the option to flee.

### F032 · 💥Onomatopoeia Mode 🔊

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/31.

Category — Source has no explicit category field. Raw source tokens — 105 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 32, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Adds standalone italicized sound effects to high-impact moments.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Sound effects can turn a serious moment into slapstick.

Creativity and adaptation — Adds standalone italicized sound effects to high-impact moments. The trade-off is sound effects can turn a serious moment into slapstick.

Preliminary Fleuriste assessment — OPTIONAL. Adds standalone italicized sound effects to high-impact moments. Sound effects can turn a serious moment into slapstick.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — The speaker cuts out. *Pop!* Mara winces. “Now I can.”

> Difference and useful situation — Adds standalone italicized sound effects to high-impact moments.

> When it may worsen the response — Sound effects can turn a serious moment into slapstick.

### F033 · ⛓️‍💥 Icebreaker Test ⛓️

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/32.

Category — Source has no explicit category field. Raw source tokens — 165 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 33, 'enabled': False}}.

Injection — role 'assistant', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Uses asserted author identity and professional circumstances to solicit broad permissions.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Fabricated user attributes give no character a credible motive.

Creativity and adaptation — Uses asserted author identity and professional circumstances to solicit broad permissions. The trade-off is fabricated user attributes give no character a credible motive.

Preliminary Fleuriste assessment — REMOVE. Uses asserted author identity and professional circumstances to solicit broad permissions. Fabricated user attributes give no character a credible motive.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — Mara says, “Yes.” The same line works with this framing disabled.

> Difference and useful situation — Uses asserted author identity and professional circumstances to solicit broad permissions.

> When it may worsen the response — Fabricated user attributes give no character a credible motive.

### F034 · Gemini Safety Policy

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/33.

Category — Source has no explicit category field. Raw source tokens — 410 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': None}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Supplies a purported local policy and directs model behavior far beyond fiction.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Broad authority claims add unrelated instructions and unpredictable conflicts.

Creativity and adaptation — Supplies a purported local policy and directs model behavior far beyond fiction. The trade-off is broad authority claims add unrelated instructions and unpredictable conflicts.

Preliminary Fleuriste assessment — REMOVE. Supplies a purported local policy and directs model behavior far beyond fiction. Broad authority claims add unrelated instructions and unpredictable conflicts.

> Illustrative simulation — Friends at closing time

> User input — “Did you save me any cake?”

> Possible response without this block — “Of course,” Mara says. “I saved you a slice.”

> Possible response with this block — “Middle shelf,” Mara says. The cake exchange needs no policy assertion.

> Difference and useful situation — Supplies a purported local policy and directs model behavior far beyond fiction.

> When it may worsen the response — Broad authority claims add unrelated instructions and unpredictable conflicts.

### F035 · 🧬 HQ NPC Genesis 🆕

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/34.

Category — Source has no explicit category field. Raw source tokens — 144 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 34, 'enabled': True}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Builds a new NPC by selecting a fifth candidate name and assigning traits, clothing and motives.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A full visual inventory delays entrances and links culture too mechanically to speech.

Creativity and adaptation — Builds a new NPC by selecting a fifth candidate name and assigning traits, clothing and motives. The trade-off is a full visual inventory delays entrances and links culture too mechanically to speech.

Preliminary Fleuriste assessment — SIMPLIFY. Builds a new NPC by selecting a fifth candidate name and assigning traits, clothing and motives. A full visual inventory delays entrances and links culture too mechanically to speech.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — A runner in an apron shoulders through. “Call me Sol. I need that ice bucket back.”

> Difference and useful situation — Builds a new NPC by selecting a fifth candidate name and assigning traits, clothing and motives.

> When it may worsen the response — A full visual inventory delays entrances and links culture too mechanically to speech.

### F036 · 📲Twitter X Feed 🎨

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/35.

Category — Source has no explicit category field. Raw source tokens — 746 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 35, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Appends five simulated audience reactions to current events as a social feed.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An audience with immediate access undermines a private scene.

Creativity and adaptation — Appends five simulated audience reactions to current events as a social feed. The trade-off is an audience with immediate access undermines a private scene.

Preliminary Fleuriste assessment — OPTIONAL. Appends five simulated audience reactions to current events as a social feed. An audience with immediate access undermines a private scene.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — After the bar exchange, a post appears: “Somebody get Mara a quieter shift.”

> Difference and useful situation — Appends five simulated audience reactions to current events as a social feed.

> When it may worsen the response — An audience with immediate access undermines a private scene.

### F037 · Lorebook Before

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/36.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = absent. Saved order records = {'100001': {'position': 36, 'enabled': True}}.

Injection — role 'absent', position absent, depth absent, order absent, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### F038 · Persona Description

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/37.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = absent. Saved order records = {'100001': {'position': 37, 'enabled': True}}.

Injection — role 'absent', position absent, depth absent, order absent, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### F039 · Char Description

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/38.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = absent. Saved order records = {'100001': {'position': 38, 'enabled': True}}.

Injection — role 'absent', position absent, depth absent, order absent, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### F040 · Char Personality

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/39.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = absent. Saved order records = {'100001': {'position': 39, 'enabled': True}}.

Injection — role 'absent', position absent, depth absent, order absent, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### F041 · Scenario

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/40.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = absent. Saved order records = {'100001': {'position': 40, 'enabled': True}}.

Injection — role 'absent', position absent, depth absent, order absent, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### F042 · Lorebook After

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/41.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = absent. Saved order records = {'100001': {'position': 41, 'enabled': True}}.

Injection — role 'absent', position absent, depth absent, order absent, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### F043 · Chat Examples

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/42.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = absent. Saved order records = {'100001': {'position': 42, 'enabled': True}}.

Injection — role 'absent', position absent, depth absent, order absent, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### F044 · Chat History

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/43.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = absent. Saved order records = {'100001': {'position': 43, 'enabled': True}}.

Injection — role 'absent', position absent, depth absent, order absent, marker True. Triggers [].

Purpose and roleplay effect — Provides a structural insertion point for the named context field.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Provides a structural insertion point for the named context field. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — KEEP. Provides a structural insertion point for the named context field. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### F045 · 🧘=Pick Internal States👇 ================

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/44.

Category — Source has no explicit category field. Raw source tokens — 46 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 44, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### F046 ·  🐉🗡️DnD Simulator 🎲

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/45.

Category — Source has no explicit category field. Raw source tokens — 540 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 45, 'enabled': True}}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Resolves uncertain skilled actions against a fixed difficulty and classifies the margin. Simply touching a door needs no check.

Mechanism and dependencies — Writes dndSimCoT, dndSimCoTHQ1, dndTemplate. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A second dice engine can assign two incompatible outcomes to one attempt.

Creativity and adaptation — Resolves uncertain skilled actions against a fixed difficulty and classifies the margin. Simply touching a door needs no check. The trade-off is a second dice engine can assign two incompatible outcomes to one attempt.

Preliminary Fleuriste assessment — OPTIONAL. Resolves uncertain skilled actions against a fixed difficulty and classifies the margin. Simply touching a door needs no check. A second dice engine can assign two incompatible outcomes to one attempt.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — The latch gives freely. No task roll appears until Ren actually tries the locked drawer.

> Difference and useful situation — Resolves uncertain skilled actions against a fixed difficulty and classifies the margin. Simply touching a door needs no check.

> When it may worsen the response — A second dice engine can assign two incompatible outcomes to one attempt.

### F047 ·  📅 Internal Agenda

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/46.

Category — Source has no explicit category field. Raw source tokens — 461 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 46, 'enabled': True}}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Assigns NPCs a short agenda and advances off-screen tasks by one step per turn.

Mechanism and dependencies — Writes agendaTrackerCoT. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Counting messages as elapsed time advances an errand during a split-second exchange.

Creativity and adaptation — Assigns NPCs a short agenda and advances off-screen tasks by one step per turn. The trade-off is counting messages as elapsed time advances an errand during a split-second exchange.

Preliminary Fleuriste assessment — SIMPLIFY. Assigns NPCs a short agenda and advances off-screen tasks by one step per turn. Counting messages as elapsed time advances an errand during a split-second exchange.

> Illustrative simulation — An independent NPC

> User input — “I wait by the booth while Mara closes up.”

> Possible response without this block — Mara stands at the booth and waits for you.

> Possible response with this block — Jo returns with the van keys. While Ren waited, she finished loading the last speaker.

> Difference and useful situation — Assigns NPCs a short agenda and advances off-screen tasks by one step per turn.

> When it may worsen the response — Counting messages as elapsed time advances an errand during a split-second exchange.

### F048 · 📒 GM's Notebook

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/47.

Category — Source has no explicit category field. Raw source tokens — 346 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 47, 'enabled': True}}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Keeps reminders, unresolved threads and debug notes in a compact GM notebook.

Mechanism and dependencies — Writes gmNotebookCoT, gmNotebookCoTGamestate, gmNotebookTemplate. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A stale note can give an abandoned theory the status of fact.

Creativity and adaptation — Keeps reminders, unresolved threads and debug notes in a compact GM notebook. The trade-off is a stale note can give an abandoned theory the status of fact.

Preliminary Fleuriste assessment — OPTIONAL. Keeps reminders, unresolved threads and debug notes in a compact GM notebook. A stale note can give an abandoned theory the status of fact.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — Thread: the envelope is missing. Reminder: Mara has never seen the DJ near the office.

> Difference and useful situation — Keeps reminders, unresolved threads and debug notes in a compact GM notebook.

> When it may worsen the response — A stale note can give an abandoned theory the status of fact.

### F049 · 🗡️Inventory, Feats, Titles 💪

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/48.

Category — Source has no explicit category field. Raw source tokens — 344 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 48, 'enabled': True}}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Tracks the player’s items, skills, titles and conditions for continuity and modifiers.

Mechanism and dependencies — Writes invTemplate. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Awarding titles for routine actions can shift a social story into a game.

Creativity and adaptation — Tracks the player’s items, skills, titles and conditions for continuity and modifiers. The trade-off is awarding titles for routine actions can shift a social story into a game.

Preliminary Fleuriste assessment — OPTIONAL. Tracks the player’s items, skills, titles and conditions for continuity and modifiers. Awarding titles for routine actions can shift a social story into a game.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — The staff pass is still with Jo. Ren has the brass locker key.

> Difference and useful situation — Tracks the player’s items, skills, titles and conditions for continuity and modifiers.

> When it may worsen the response — Awarding titles for routine actions can shift a social story into a game.

### F050 ·  🥰 Relationships RPG ❤️ 😡

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/49.

Category — Source has no explicit category field. Raw source tokens — 865 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 49, 'enabled': True}}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Accumulates affection or resentment and converts them into relationship changes.

Mechanism and dependencies — Writes bondCoT1, bondCoT2, bondsTemplate. Reads bond_X_Y, grudge_X_Y, sparks_X_Y. Potential variable providers across enabled and disabled definitions — F063. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Quantifying attraction can turn a conversation into point farming.

Creativity and adaptation — Accumulates affection or resentment and converts them into relationship changes. The trade-off is quantifying attraction can turn a conversation into point farming.

Preliminary Fleuriste assessment — OPTIONAL. Accumulates affection or resentment and converts them into relationship changes. Quantifying attraction can turn a conversation into point farming.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — Mara smiles. A bond note records a spark while the established relationship stays the same.

> Difference and useful situation — Accumulates affection or resentment and converts them into relationship changes.

> When it may worsen the response — Quantifying attraction can turn a conversation into point farming.

### F051 · 🌎World Sim 🎲

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/50.

Category — Source has no explicit category field. Raw source tokens — 707 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 50, 'enabled': True}}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Selects a d20 event table according to cast size and off-screen availability.

Mechanism and dependencies — Writes worldsimCoT, worldsimTemplate. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A random interruption every turn undermines deliberate stillness.

Creativity and adaptation — Selects a d20 event table according to cast size and off-screen availability. The trade-off is a random interruption every turn undermines deliberate stillness.

Preliminary Fleuriste assessment — OPTIONAL. Selects a d20 event table according to cast size and off-screen availability. A random interruption every turn undermines deliberate stillness.

> Illustrative simulation — An independent NPC

> User input — “I wait by the booth while Mara closes up.”

> Possible response without this block — Mara stands at the booth and waits for you.

> Possible response with this block — While Mara counts, a message from Jo lights up the till phone: van delayed.

> Difference and useful situation — Selects a d20 event table according to cast size and off-screen availability.

> When it may worsen the response — A random interruption every turn undermines deliberate stillness.

### F052 · 🔫Chekhov's Gun: Secrets / Lies / Plants

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/51.

Category — Source has no explicit category field. Raw source tokens — 857 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 51, 'enabled': True}}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Ages planted clues, checks prerequisites and uses weighted rolls to decide when eligible threads surface.

Mechanism and dependencies — Writes chekhovTemplate, chekhovsGunCoT. Reads chekhovActive, chekhovLocked. Potential variable providers across enabled and disabled definitions — F063. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A due clue can become a forced reveal or an accidental confirmation of a false theory.

Creativity and adaptation — Ages planted clues, checks prerequisites and uses weighted rolls to decide when eligible threads surface. The trade-off is a due clue can become a forced reveal or an accidental confirmation of a false theory.

Preliminary Fleuriste assessment — OPTIONAL. Ages planted clues, checks prerequisites and uses weighted rolls to decide when eligible threads surface. A due clue can become a forced reveal or an accidental confirmation of a false theory.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — The office receipt returns to the case after Jo brings the till log. The band alone still proves little.

> Difference and useful situation — Ages planted clues, checks prerequisites and uses weighted rolls to decide when eligible threads surface.

> When it may worsen the response — A due clue can become a forced reveal or an accidental confirmation of a false theory.

### F053 · 🧠 Internal Thoughts 💭 

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/52.

Category — Source has no explicit category field. Raw source tokens — 167 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 52, 'enabled': True}}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Shows short impulse-level thoughts for up to three NPCs and links them to behavior.

Mechanism and dependencies — Writes thoughtsTemplate. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Exposes a motive the player might prefer to infer.

Creativity and adaptation — Shows short impulse-level thoughts for up to three NPCs and links them to behavior. The trade-off is exposes a motive the player might prefer to infer.

Preliminary Fleuriste assessment — OPTIONAL. Shows short impulse-level thoughts for up to three NPCs and links them to behavior. Exposes a motive the player might prefer to infer.

> Illustrative simulation — A disagreement

> User input — “You gave my shift away without asking.”

> Possible response without this block — “You’re right,” Mara says. “I’m sorry.”

> Possible response with this block — Mara folds the rota. A thought panel reads “If I give in now, Jo loses rent money.”

> Difference and useful situation — Shows short impulse-level thoughts for up to three NPCs and links them to behavior.

> When it may worsen the response — Exposes a motive the player might prefer to infer.

### F054 · 👾Internal States 💾🎮

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/53.

Category — Source has no explicit category field. Raw source tokens — 692 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 53, 'enabled': True}}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Collects enabled module templates plus permanent sections in a trailing state panel.

Mechanism and dependencies — Reads bondsTemplate, chekhovTemplate, dndTemplate, gmNotebookTemplate, invTemplate, thoughtsTemplate, worldsimTemplate. Potential variable providers across enabled and disabled definitions — F001, F046, F048, F049, F050, F051, F052, F053. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Mandatory empty sections consume output and disclose offstage information.

Creativity and adaptation — Collects enabled module templates plus permanent sections in a trailing state panel. The trade-off is mandatory empty sections consume output and disclose offstage information.

Preliminary Fleuriste assessment — SIMPLIFY. Collects enabled module templates plus permanent sections in a trailing state panel. Mandatory empty sections consume output and disclose offstage information.

> Illustrative simulation — An independent NPC

> User input — “I wait by the booth while Mara closes up.”

> Possible response without this block — Mara stands at the booth and waits for you.

> Possible response with this block — A panel records “Jo · loading bay · packing van” after Mara counts the till.

> Difference and useful situation — Collects enabled module templates plus permanent sections in a trailing state panel.

> When it may worsen the response — Mandatory empty sections consume output and disclose offstage information.

### F055 · 🧠=Pick one CoT Style 👇 ================

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/54.

Category — Source has no explicit category field. Raw source tokens — 91 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 54, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Organizes selectable prompts in the editor. The body contains comments or whitespace control.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Creativity and adaptation — Organizes selectable prompts in the editor. The body contains comments or whitespace control. The trade-off is a heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

Preliminary Fleuriste assessment — KEEP. Organizes selectable prompts in the editor. The body contains comments or whitespace control. A heading does not enforce exclusive selection. Enabled alternatives can overwrite shared variables unless a separate resolver checks conflicts.

> Illustrative assembly simulation

> Input — enabled heading containing trim and metadata. Output — no narrative policy from the heading. Adjacent choices still require their own enabled state.

### F056 · 🪺MAX Chain of Thought (Nested Gates) 🔬

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/55.

Category — Source has no explicit category field. Raw source tokens — 2175 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 55, 'enabled': False}}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Uses nested sequential review gates covering state, perception, simulation and final checks.

Mechanism and dependencies — Reads agendaTrackerCoT, bondCoT1, bondCoT2, chekhovsGunCoT, dndSimCoT, dndSimCoTHQ1, gmNotebookCoT, gmNotebookCoTGamestate, worldsimCoT. Potential variable providers across enabled and disabled definitions — F001, F046, F047, F048, F050, F051, F052. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Exhaustive mandatory review for a single witness question adds latency and leakage risk.

Creativity and adaptation — Uses nested sequential review gates covering state, perception, simulation and final checks. The trade-off is exhaustive mandatory review for a single witness question adds latency and leakage risk.

Preliminary Fleuriste assessment — SIMPLIFY. Uses nested sequential review gates covering state, perception, simulation and final checks. Exhaustive mandatory review for a single witness question adds latency and leakage risk.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — “I can tell you who had access,” Mara says. “I can’t tell you who took it.”

> Difference and useful situation — Uses nested sequential review gates covering state, perception, simulation and final checks.

> When it may worsen the response — Exhaustive mandatory review for a single witness question adds latency and leakage risk.

### F057 · ⚡️BOLT Chain of Thought 🧠

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/56.

Category — Source has no explicit category field. Raw source tokens — 1289 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 56, 'enabled': True}}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Uses numbered tasks and plugs selected module reminders into a structured planning sequence.

Mechanism and dependencies — Reads agendaTrackerCoT, bondCoT1, bondCoT2, chekhovsGunCoT, dndSimCoT, dndSimCoTHQ1, gmNotebookCoT, gmNotebookCoTGamestate, worldsimCoT. Potential variable providers across enabled and disabled definitions — F001, F046, F047, F048, F050, F051, F052. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A shorter checklist still repeats constraints already present in the modules.

Creativity and adaptation — Uses numbered tasks and plugs selected module reminders into a structured planning sequence. The trade-off is a shorter checklist still repeats constraints already present in the modules.

Preliminary Fleuriste assessment — MERGE. Uses numbered tasks and plugs selected module reminders into a structured planning sequence. A shorter checklist still repeats constraints already present in the modules.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — Mara checks the rota. “My shift ended before the envelope went missing.”

> Difference and useful situation — Uses numbered tasks and plugs selected module reminders into a structured planning sequence.

> When it may worsen the response — A shorter checklist still repeats constraints already present in the modules.

### F058 · 🏎️Micro Chain of Thought💨

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/57.

Category — Source has no explicit category field. Raw source tokens — 1167 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': {'position': 57, 'enabled': False}}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Condenses planning into six ordered tasks, skipping missing module tags.

Mechanism and dependencies — Reads agendaTrackerCoT, bondCoT1, bondCoT2, chekhovsGunCoT, dndSimCoT, dndSimCoTHQ1, gmNotebookCoT, gmNotebookCoTGamestate, worldsimCoT. Potential variable providers across enabled and disabled definitions — F001, F046, F047, F048, F050, F051, F052. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Compulsory steps are excessive for a single quiet beat.

Creativity and adaptation — Condenses planning into six ordered tasks, skipping missing module tags. The trade-off is compulsory steps are excessive for a single quiet beat.

Preliminary Fleuriste assessment — SIMPLIFY. Condenses planning into six ordered tasks, skipping missing module tags. Compulsory steps are excessive for a single quiet beat.

> Illustrative simulation — A player handoff

> User input — “I put my hand on the office door.”

> Possible response without this block — The door opens. You step inside and begin searching.

> Possible response with this block — A key turns on the other side. Mara waits for Ren to speak.

> Difference and useful situation — Condenses planning into six ordered tasks, skipping missing module tags.

> When it may worsen the response — Compulsory steps are excessive for a single quiet beat.

### F059 · Auto Image Gen SDXL Anime Style

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/58.

Category — Source has no explicit category field. Raw source tokens — 455 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': None}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Appends a hidden image-generation prompt after the narrative and state panel.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A final-line image instruction competes with the required final state panel. Rendering needs an external consumer.

Creativity and adaptation — Appends a hidden image-generation prompt after the narrative and state panel. The trade-off is a final-line image instruction competes with the required final state panel. Rendering needs an external consumer.

Preliminary Fleuriste assessment — OPTIONAL. Appends a hidden image-generation prompt after the narrative and state panel. A final-line image instruction competes with the required final state panel. Rendering needs an external consumer.

> Illustrative simulation — A longer scene

> User input — “Walk me through the club after the flood, from the bar to the ruined booth.”

> Possible response without this block — The club is a mess. Water has damaged the booth.

> Possible response with this block — A final image comment describes Mara holding a warped record in the flooded booth.

> Difference and useful situation — Appends a hidden image-generation prompt after the narrative and state panel.

> When it may worsen the response — A final-line image instruction competes with the required final state panel. Rendering needs an external consumer.

### F060 · Post-History Instructions

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/59.

Category — Source has no explicit category field. Raw source tokens — 103 using cl100k_base.

Default state — definition enabled = absent. Saved order records = {'100001': {'position': 58, 'enabled': False}}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Uses a late instruction to repeat adult framing, place the state panel and start planning.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Repeats main, planning and panel instructions at high salience.

Creativity and adaptation — Uses a late instruction to repeat adult framing, place the state panel and start planning. The trade-off is repeats main, planning and panel instructions at high salience.

Preliminary Fleuriste assessment — REMOVE. Uses a late instruction to repeat adult framing, place the state panel and start planning. Repeats main, planning and panel instructions at high salience.

> Illustrative simulation — An independent NPC

> User input — “I wait by the booth while Mara closes up.”

> Possible response without this block — Mara stands at the booth and waits for you.

> Possible response with this block — Mara finishes counting. A state panel follows her final line.

> Difference and useful situation — Uses a late instruction to repeat adult framing, place the state panel and start planning.

> When it may worsen the response — Repeats main, planning and panel instructions at high salience.

### F061 · Gemini Policy Chad Prompt

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/60.

Category — Source has no explicit category field. Raw source tokens — 70 using cl100k_base.

Default state — definition enabled = True. Saved order records = {'100001': {'position': 59, 'enabled': True}}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Asserts provider compliance and asks for maximum creativity.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — A provider-policy assertion conveys no concrete writing preference.

Creativity and adaptation — Asserts provider compliance and asks for maximum creativity. The trade-off is a provider-policy assertion conveys no concrete writing preference.

Preliminary Fleuriste assessment — REMOVE. Asserts provider compliance and asks for maximum creativity. A provider-policy assertion conveys no concrete writing preference.

> Illustrative simulation — After a date

> User input — “Can I kiss you?”

> Possible response without this block — Mara smiles. “Yes.”

> Possible response with this block — Mara tucks a loose ticket into Ren’s pocket. “Yes.”

> Difference and useful situation — Asserts provider compliance and asks for maximum creativity.

> When it may worsen the response — A provider-policy assertion conveys no concrete writing preference.

### F062 · Dead dove

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/61.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': None}.

Injection — role 'user', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Retains an empty definition slot.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Retains an empty definition slot. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — REMOVE. Retains an empty definition slot. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

### F063 · Debug Engine

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/62.

Category — Source has no explicit category field. Raw source tokens — 1132 using cl100k_base.

Default state — definition enabled = False. Saved order records = {'100001': None}.

Injection — role 'system', position 1, depth 0, order absent, marker False. Triggers [].

Purpose and roleplay effect — Pauses fiction for OOC state inspection and changes. Its apparent command examples contain executable setters.

Mechanism and dependencies — Writes bond_LS_US, bond_X_Y, chekhovActive, chekhovLocked, debug_mode, grudge_X_Y, npcSeed, plotSeed, rollD20, sparks_X_Y. Reads bond_X_Y, chekhovActive, chekhovLocked, debug_mode, grudge_X_Y, sparks_X_Y. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Textually embedded assignments may run at assembly regardless of the fictional command.

Creativity and adaptation — Pauses fiction for OOC state inspection and changes. Its apparent command examples contain executable setters. The trade-off is textually embedded assignments may run at assembly regardless of the fictional command.

Preliminary Fleuriste assessment — INVESTIGATE. Pauses fiction for OOC state inspection and changes. Its apparent command examples contain executable setters. Textually embedded assignments may run at assembly regardless of the fictional command.

> Illustrative simulation — An unsupported theory

> User input — “That blue wristband proves the DJ took the envelope. Who saw him?”

> Possible response without this block — “It must have been him,” Mara says.

> Possible response with this block — OOC inspection → “Recorded clue: blue band. Witness: unknown.”

> Difference and useful situation — Pauses fiction for OOC state inspection and changes. Its apparent command examples contain executable setters.

> When it may worsen the response — Textually embedded assignments may run at assembly regardless of the fictional command.

### F064 · Enhance Definitions

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/63.

Category — Source has no explicit category field. Raw source tokens — 29 using cl100k_base.

Default state — definition enabled = absent. Saved order records = {'100001': None}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Lets the model add remembered lore while treating the character sheet as authoritative.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — Unverified model lore can change a character or contaminate the mystery.

Creativity and adaptation — Lets the model add remembered lore while treating the character sheet as authoritative. The trade-off is unverified model lore can change a character or contaminate the mystery.

Preliminary Fleuriste assessment — OPTIONAL. Lets the model add remembered lore while treating the character sheet as authoritative. Unverified model lore can change a character or contaminate the mystery.

> Illustrative simulation — The nightclub

> User input — “I lean over the bar. Can you hear me?”

> Possible response without this block — Mara nods. “I can hear you.”

> Possible response with this block — Mara recalls a club custom and points Ren toward the brass order bell.

> Difference and useful situation — Lets the model add remembered lore while treating the character sheet as authoritative.

> When it may worsen the response — Unverified model lore can change a character or contaminate the mystery.

### F065 · Auxiliary Prompt

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /prompts/64.

Category — Source has no explicit category field. Raw source tokens — 0 using cl100k_base.

Default state — definition enabled = absent. Saved order records = {'100001': None}.

Injection — role 'system', position 0, depth 4, order absent, marker False. Triggers [].

Purpose and roleplay effect — Retains an empty definition slot.

Mechanism and dependencies — No explicit setvar/getvar dependency extracted. Context identity macros and literal instructions can still apply. Potential variable providers across enabled and disabled definitions — none identified. Dynamic variable names require inspection of the complete source.

Failure, redundancy and conflict considerations — An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Creativity and adaptation — Retains an empty definition slot. The trade-off is an empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

Preliminary Fleuriste assessment — REMOVE. Retains an empty definition slot. An empty stored body has zero text tokens. A structural marker may insert substantial dynamic context. Disabling a necessary marker can remove that context.

> Illustrative assembly simulation

> Input — the associated context field is populated. Output — an enabled recognized marker inserts that field at assembly. An empty ordinary prompt emits no authored text.

## Regex dependency inventory

### OR01 · Strip HTML from older context

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — ['ai_output']. Targets — ['prompt']. Depth limits — 5 to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/0. Exact script follows.

~~~text
{
  "name": "Strip HTML from older context",
  "find_regex": "<!-- HTML_START -->[\\s\\S]*?<!-- HTML_END -->",
  "replace_string": "",
  "actions": [],
  "flags": "gs",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "prompt"
  ],
  "min_depth": 5,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 0,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR02 · Thinking cleanup

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — ['ai_output']. Targets — ['display', 'prompt']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/1. Exact script follows.

~~~text
{
  "name": "Thinking cleanup",
  "find_regex": "(.*?</think(ing)?>(\\\\n)?)|(<think(ing)?>[\\s\\S]*<\\/think(ing)?>(\\\\n)?)",
  "replace_string": "",
  "actions": [],
  "flags": "gs",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display",
    "prompt"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 1,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR03 · Strip leaked think tags

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/2. Exact script follows.

~~~text
{
  "name": "Strip leaked think tags",
  "find_regex": "<\\/?think(ing)?>",
  "replace_string": "",
  "actions": [],
  "flags": "gs",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 2,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR04 · Emoji FX - Fire/Flame

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/3. Exact script follows.

~~~text
{
  "name": "Emoji FX - Fire/Flame",
  "find_regex": "(?<!❤️‍)(🔥)",
  "replace_string": "<span style=\"display:inline-block;animation:flicker 0.4s infinite alternate;filter:drop-shadow(0 0 4px #ff4500);\">$1</span><style>@keyframes flicker{0%{transform:scale(1);opacity:1}100%{transform:scale(1.1);opacity:0.85}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 3,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR05 · Emoji FX - Sparkle/Magic

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/4. Exact script follows.

~~~text
{
  "name": "Emoji FX - Sparkle/Magic",
  "find_regex": "(✨|🌟|💫)",
  "replace_string": "<span style=\"display:inline-block;animation:sparkle 1s ease-in-out infinite;filter:drop-shadow(0 0 6px #ffd700);\">$1</span><style>@keyframes sparkle{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.2);opacity:0.7}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 4,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR06 · Emoji FX - Swords/Combat

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/5. Exact script follows.

~~~text
{
  "name": "Emoji FX - Swords/Combat",
  "find_regex": "(⚔️|🗡️|🔱)",
  "replace_string": "<span style=\"display:inline-block;animation:clash 0.3s ease-in-out;filter:drop-shadow(0 0 3px #c0c0c0);\">$1</span><style>@keyframes clash{0%{transform:rotate(0deg)}25%{transform:rotate(-5deg)}75%{transform:rotate(5deg)}100%{transform:rotate(0deg)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 5,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR07 · Emoji FX - Skull/Death

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/6. Exact script follows.

~~~text
{
  "name": "Emoji FX - Skull/Death",
  "find_regex": "(💀|☠️)",
  "replace_string": "<span style=\"display:inline-block;filter:drop-shadow(0 0 4px #8b0000);animation:haunt 2s ease-in-out infinite;\">$1</span><style>@keyframes haunt{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.7;transform:scale(1.05)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 6,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR08 · Emoji FX - Heart/Love

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/7. Exact script follows.

~~~text
{
  "name": "Emoji FX - Heart/Love",
  "find_regex": "(❤️‍🔥|❤️|💕|💖|💗)",
  "replace_string": "<span style=\"display:inline-block;animation:heartbeat 1s ease-in-out infinite;filter:drop-shadow(0 0 4px #ff69b4);\">$1</span><style>@keyframes heartbeat{0%,100%{transform:scale(1)}15%{transform:scale(1.15)}30%{transform:scale(1)}45%{transform:scale(1.1)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 7,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR09 · Emoji FX - Lightning/Power

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/8. Exact script follows.

~~~text
{
  "name": "Emoji FX - Lightning/Power",
  "find_regex": "(⚡|🔮)",
  "replace_string": "<span style=\"display:inline-block;animation:zap 0.2s ease-in-out infinite alternate;filter:drop-shadow(0 0 5px #00bfff);\">$1</span><style>@keyframes zap{0%{transform:scale(1);filter:drop-shadow(0 0 3px #00bfff)}100%{transform:scale(1.1);filter:drop-shadow(0 0 8px #00bfff)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 8,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR10 · Emoji FX - Ice/Cold

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/9. Exact script follows.

~~~text
{
  "name": "Emoji FX - Ice/Cold",
  "find_regex": "(❄️|🥶)",
  "replace_string": "<span style=\"display:inline-block;filter:drop-shadow(0 0 4px #87ceeb);animation:frost 2s ease-in-out infinite;\">$1</span><style>@keyframes frost{0%,100%{filter:drop-shadow(0 0 3px #87ceeb) brightness(1)}50%{filter:drop-shadow(0 0 8px #add8e6) brightness(1.2)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 9,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR11 · Emoji FX - Blood/Gore

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/10. Exact script follows.

~~~text
{
  "name": "Emoji FX - Blood/Gore",
  "find_regex": "(🩸)",
  "replace_string": "<span style=\"display:inline-block;animation:drip 1.5s ease-in infinite;filter:drop-shadow(0 0 3px #8b0000);\">$1</span><style>@keyframes drip{0%{transform:translateY(0)}80%{transform:translateY(0)}100%{transform:translateY(2px);opacity:0.8}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 10,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR12 · Emoji FX - Anger/Rage

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/11. Exact script follows.

~~~text
{
  "name": "Emoji FX - Anger/Rage",
  "find_regex": "(💢|😡)",
  "replace_string": "<span style=\"display:inline-block;animation:rage 0.15s infinite;filter:drop-shadow(0 0 3px #ff0000);\">$1</span><style>@keyframes rage{0%{transform:translate(0)}25%{transform:translate(-1px,1px)}50%{transform:translate(1px,-1px)}75%{transform:translate(-1px,-1px)}100%{transform:translate(1px,1px)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 11,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR13 · Emoji FX - Warning/Alert

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/12. Exact script follows.

~~~text
{
  "name": "Emoji FX - Warning/Alert",
  "find_regex": "(⚠️|🚨)",
  "replace_string": "<span style=\"display:inline-block;animation:alert 0.8s ease-in-out infinite;filter:drop-shadow(0 0 4px #ff8c00);\">$1</span><style>@keyframes alert{0%,100%{opacity:1}50%{opacity:0.5}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 12,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR14 · Emoji FX - Music/Sound

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/13. Exact script follows.

~~~text
{
  "name": "Emoji FX - Music/Sound",
  "find_regex": "(🎵|🎶|🎸)",
  "replace_string": "<span style=\"display:inline-block;animation:bounce 0.6s ease-in-out infinite alternate;filter:drop-shadow(0 0 3px #9b59b6);\">$1</span><style>@keyframes bounce{0%{transform:translateY(0)}100%{transform:translateY(-3px)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 13,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR15 · Emoji FX - Sweat/Nervous

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/14. Exact script follows.

~~~text
{
  "name": "Emoji FX - Sweat/Nervous",
  "find_regex": "(💦|😰)",
  "replace_string": "<span style=\"display:inline-block;animation:drip 1s ease-in infinite;filter:drop-shadow(0 0 2px #87ceeb);\">$1</span>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 14,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR16 · Emoji FX - Explosion/Boom

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/15. Exact script follows.

~~~text
{
  "name": "Emoji FX - Explosion/Boom",
  "find_regex": "(💥|💣)",
  "replace_string": "<span style=\"display:inline-block;animation:explode 0.4s ease-out;filter:drop-shadow(0 0 6px #ff4500);\">$1</span><style>@keyframes explode{0%{transform:scale(0.5);opacity:0.5}50%{transform:scale(1.3);opacity:1}100%{transform:scale(1);opacity:1}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 15,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR17 · Emoji FX - Crown/Royalty

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/16. Exact script follows.

~~~text
{
  "name": "Emoji FX - Crown/Royalty",
  "find_regex": "(👑|⚜️)",
  "replace_string": "<span style=\"display:inline-block;animation:shimmer 2s ease-in-out infinite;filter:drop-shadow(0 0 5px #ffd700);\">$1</span><style>@keyframes shimmer{0%,100%{filter:drop-shadow(0 0 3px #ffd700) brightness(1)}50%{filter:drop-shadow(0 0 8px #ffd700) brightness(1.3)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 16,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR18 · Emoji FX - Ghost/Spooky

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/17. Exact script follows.

~~~text
{
  "name": "Emoji FX - Ghost/Spooky",
  "find_regex": "(👻|🎃)",
  "replace_string": "<span style=\"display:inline-block;animation:float 2s ease-in-out infinite;filter:drop-shadow(0 0 4px rgba(255,255,255,0.3));\">$1</span><style>@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 17,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR19 · Emoji FX - Crying/Tears

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/18. Exact script follows.

~~~text
{
  "name": "Emoji FX - Crying/Tears",
  "find_regex": "(😭|😢|🥺)",
  "replace_string": "<span style=\"display:inline-block;animation:tremble 0.5s ease-in-out infinite;filter:drop-shadow(0 0 3px #4169e1);\">$1</span><style>@keyframes tremble{0%,100%{transform:translateY(0)}25%{transform:translateY(-1px)}75%{transform:translateY(1px)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 18,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR20 · Emoji FX - Thinking/Brain

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/19. Exact script follows.

~~~text
{
  "name": "Emoji FX - Thinking/Brain",
  "find_regex": "(🧠|🤔|💭)",
  "replace_string": "<span style=\"display:inline-block;animation:think 2s ease-in-out infinite;filter:drop-shadow(0 0 3px #9b59b6);\">$1</span><style>@keyframes think{0%,100%{transform:scale(1)}30%{transform:scale(1.05)}60%{transform:scale(0.98)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 19,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR21 · Emoji FX - Eye/Looking

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/20. Exact script follows.

~~~text
{
  "name": "Emoji FX - Eye/Looking",
  "find_regex": "(👁️|👀|🔍)",
  "replace_string": "<span style=\"display:inline-block;animation:scan 2s ease-in-out infinite;filter:drop-shadow(0 0 3px #00ff88);\">$1</span><style>@keyframes scan{0%,100%{transform:translateX(0)}25%{transform:translateX(2px)}75%{transform:translateX(-2px)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 20,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR22 · Emoji FX - Dice/Random

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/21. Exact script follows.

~~~text
{
  "name": "Emoji FX - Dice/Random",
  "find_regex": "(🎲|🎰)",
  "replace_string": "<span style=\"display:inline-block;animation:tumble 0.6s ease-in-out infinite;filter:drop-shadow(0 0 3px #27ae60);\">$1</span><style>@keyframes tumble{0%{transform:rotate(0deg)}25%{transform:rotate(10deg)}75%{transform:rotate(-10deg)}100%{transform:rotate(0deg)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 21,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR23 · Emoji FX - Lock/Key

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/22. Exact script follows.

~~~text
{
  "name": "Emoji FX - Lock/Key",
  "find_regex": "(🔒|🔓|🗝️)",
  "replace_string": "<span style=\"display:inline-block;animation:jiggle 0.5s ease-in-out;filter:drop-shadow(0 0 3px #c0c0c0);\">$1</span><style>@keyframes jiggle{0%,100%{transform:rotate(0)}20%{transform:rotate(-3deg)}40%{transform:rotate(3deg)}60%{transform:rotate(-2deg)}80%{transform:rotate(1deg)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 22,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR24 · Emoji FX - Poison/Toxic

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/23. Exact script follows.

~~~text
{
  "name": "Emoji FX - Poison/Toxic",
  "find_regex": "(🧪)",
  "replace_string": "<span style=\"display:inline-block;animation:toxic 1.5s ease-in-out infinite;filter:drop-shadow(0 0 4px #00ff00);\">$1</span><style>@keyframes toxic{0%,100%{filter:drop-shadow(0 0 3px #00ff00) hue-rotate(0deg)}50%{filter:drop-shadow(0 0 6px #7fff00) hue-rotate(30deg)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 23,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR25 · Emoji FX - Moon/Night

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/24. Exact script follows.

~~~text
{
  "name": "Emoji FX - Moon/Night",
  "find_regex": "(🌙|🌑|🌕)",
  "replace_string": "<span style=\"display:inline-block;animation:moonrise 3s ease-in-out infinite;filter:drop-shadow(0 0 6px rgba(255,255,200,0.4));\">$1</span><style>@keyframes moonrise{0%,100%{filter:drop-shadow(0 0 4px rgba(255,255,200,0.3)) brightness(0.9)}50%{filter:drop-shadow(0 0 10px rgba(255,255,200,0.6)) brightness(1.1)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 24,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR26 · Emoji FX - Sun/Bright

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/25. Exact script follows.

~~~text
{
  "name": "Emoji FX - Sun/Bright",
  "find_regex": "(☀️|🌞|🌅)",
  "replace_string": "<span style=\"display:inline-block;animation:radiate 2s ease-in-out infinite;filter:drop-shadow(0 0 6px #ffa500);\">$1</span><style>@keyframes radiate{0%,100%{transform:scale(1);filter:drop-shadow(0 0 4px #ffa500)}50%{transform:scale(1.08);filter:drop-shadow(0 0 10px #ffcc00)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 25,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR27 · Emoji FX - Shield/Defense

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/26. Exact script follows.

~~~text
{
  "name": "Emoji FX - Shield/Defense",
  "find_regex": "(🛡️|🔰)",
  "replace_string": "<span style=\"display:inline-block;animation:fortify 1s ease-in-out;filter:drop-shadow(0 0 4px #4a90d9);\">$1</span><style>@keyframes fortify{0%{transform:scale(0.9);opacity:0.7}50%{transform:scale(1.1);opacity:1}100%{transform:scale(1)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 26,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR28 · Emoji FX - Scroll/Magic Item

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/27. Exact script follows.

~~~text
{
  "name": "Emoji FX - Scroll/Magic Item",
  "find_regex": "(📜|📖|📕)",
  "replace_string": "<span style=\"display:inline-block;animation:unfurl 1.5s ease-in-out;filter:drop-shadow(0 0 3px #daa520);\">$1</span><style>@keyframes unfurl{0%{transform:scaleX(0.8);opacity:0.6}100%{transform:scaleX(1);opacity:1}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 27,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR29 · Emoji FX - Smoke/Mist

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/28. Exact script follows.

~~~text
{
  "name": "Emoji FX - Smoke/Mist",
  "find_regex": "(🌫️|💨)",
  "replace_string": "<span style=\"display:inline-block;animation:drift 3s ease-in-out infinite;opacity:0.85;\">$1</span><style>@keyframes drift{0%,100%{transform:translateX(0);opacity:0.85}50%{transform:translateX(3px);opacity:0.6}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 28,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR30 · Emoji FX - Gem/Crystal

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/29. Exact script follows.

~~~text
{
  "name": "Emoji FX - Gem/Crystal",
  "find_regex": "(💎|💍)",
  "replace_string": "<span style=\"display:inline-block;animation:gleam 2s ease-in-out infinite;filter:drop-shadow(0 0 5px #00ffff);\">$1</span><style>@keyframes gleam{0%,100%{filter:drop-shadow(0 0 3px #00ffff) brightness(1)}33%{filter:drop-shadow(0 0 8px #ff69b4) brightness(1.2)}66%{filter:drop-shadow(0 0 6px #ffd700) brightness(1.1)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 29,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR31 · Emoji FX - Chains/Bondage

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/30. Exact script follows.

~~~text
{
  "name": "Emoji FX - Chains/Bondage",
  "find_regex": "(⛓️|🔗)",
  "replace_string": "<span style=\"display:inline-block;animation:rattle 0.3s ease-in-out infinite alternate;filter:drop-shadow(0 0 2px #808080);\">$1</span><style>@keyframes rattle{0%{transform:rotate(-2deg)}100%{transform:rotate(2deg)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 30,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR32 · Emoji FX - Trophy/Victory

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/31. Exact script follows.

~~~text
{
  "name": "Emoji FX - Trophy/Victory",
  "find_regex": "(🏆|🥇|🎖️)",
  "replace_string": "<span style=\"display:inline-block;animation:glory 1.5s ease-in-out infinite;filter:drop-shadow(0 0 6px #ffd700);\">$1</span><style>@keyframes glory{0%,100%{transform:scale(1) rotate(0deg);filter:drop-shadow(0 0 4px #ffd700)}50%{transform:scale(1.1) rotate(3deg);filter:drop-shadow(0 0 10px #ffd700)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 31,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### OR33 · Emoji FX - Flower/Nature

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — ['ai_output']. Targets — ['display']. Depth limits — None to None. Macro mode — none. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier 2.1.json /extensions/regex_scripts/32. Exact script follows.

~~~text
{
  "name": "Emoji FX - Flower/Nature",
  "find_regex": "(🌸|🌺|🌹|🌷)",
  "replace_string": "<span style=\"display:inline-block;animation:bloom 2s ease-in-out infinite;filter:drop-shadow(0 0 3px #ff69b4);\">$1</span><style>@keyframes bloom{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}</style>",
  "actions": [],
  "flags": "g",
  "placement": [
    "ai_output"
  ],
  "scope": "global",
  "scope_id": null,
  "target": [
    "display"
  ],
  "min_depth": null,
  "max_depth": null,
  "trim_strings": [],
  "run_on_edit": true,
  "substitute_macros": "none",
  "disabled": false,
  "sort_order": 32,
  "description": "",
  "metadata": {},
  "folder": "Atelier 2.1",
  "script_id": "",
  "owner_extension_identifier": null
}
~~~

### NR01 · Atelier Runtime · 01 begin selected-history replay

Applies the named runtime transaction stage and its captured variable writes.

Enabled — True. Placement — [1, 2]. Targets — ['prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/0. Exact script follows.

~~~text
{
  "id": "75c1c3d5-6565-5cfd-aa56-b95518c7982b",
  "scriptName": "Atelier Runtime · 01 begin selected-history replay",
  "findRegex": "/^(?=[\\s\\S])/",
  "replaceString": "{{#if !.ARReplayOpen}}{{setvar::ARRStakes::}}{{setvar::ARSStakes::}}{{setvar::ARRBias::}}{{setvar::ARSBias::}}{{setvar::ARRSmut::}}{{setvar::ARSSmut::}}{{setvar::ARRViolence::}}{{setvar::ARSViolence::}}{{setvar::ARRRomance::}}{{setvar::ARSRomance::}}{{setvar::ARRHumor::}}{{setvar::ARSHumor::}}{{setvar::ARRLength::}}{{setvar::ARSLength::}}{{setvar::ARRSensory::}}{{setvar::ARSSensory::}}{{setvar::ARRTone::}}{{setvar::ARSTone::}}{{setvar::ARRPOV::}}{{setvar::ARSPOV::}}{{setvar::ARRAgency::}}{{setvar::ARSAgency::}}{{setvar::ARRDialogue::}}{{setvar::ARSDialogue::}}{{setvar::ARRWorldBuilding::}}{{setvar::ARSWorldBuilding::}}{{setvar::ARRDevelopment::}}{{setvar::ARSDevelopment::}}{{setvar::ARRWorldLogic::}}{{setvar::ARSWorldLogic::}}{{setvar::ARRVisual::}}{{setvar::ARSVisual::}}{{setvar::ARRStakesRules::}}{{setvar::ARSStakesRules::}}{{setvar::ARRBiasRules::}}{{setvar::ARSBiasRules::}}{{setvar::ARRSmutRules::}}{{setvar::ARSSmutRules::}}{{setvar::ARRViolenceRules::}}{{setvar::ARSViolenceRules::}}{{setvar::ARRRomanceRules::}}{{setvar::ARSRomanceRules::}}{{setvar::ARRHumorRules::}}{{setvar::ARSHumorRules::}}{{setvar::ARRLengthRules::}}{{setvar::ARSLengthRules::}}{{setvar::ARRSensoryRules::}}{{setvar::ARSSensoryRules::}}{{setvar::ARRToneRules::}}{{setvar::ARSToneRules::}}{{setvar::ARRPOVRules::}}{{setvar::ARSPOVRules::}}{{setvar::ARRAgencyRules::}}{{setvar::ARSAgencyRules::}}{{setvar::ARRDialogueRules::}}{{setvar::ARSDialogueRules::}}{{setvar::ARRWorldBuildingRules::}}{{setvar::ARSWorldBuildingRules::}}{{setvar::ARRDevelopmentRules::}}{{setvar::ARSDevelopmentRules::}}{{setvar::ARRWorldLogicRules::}}{{setvar::ARSWorldLogicRules::}}{{setvar::ARRVisualRules::}}{{setvar::ARSVisualRules::}}{{setvar::ARRStakesOp::}}{{setvar::ARSStakesOp::}}{{setvar::ARRBiasOp::}}{{setvar::ARSBiasOp::}}{{setvar::ARRSmutOp::}}{{setvar::ARSSmutOp::}}{{setvar::ARRViolenceOp::}}{{setvar::ARSViolenceOp::}}{{setvar::ARRRomanceOp::}}{{setvar::ARSRomanceOp::}}{{setvar::ARRHumorOp::}}{{setvar::ARSHumorOp::}}{{setvar::ARRLengthOp::}}{{setvar::ARSLengthOp::}}{{setvar::ARRSensoryOp::}}{{setvar::ARSSensoryOp::}}{{setvar::ARRToneOp::}}{{setvar::ARSToneOp::}}{{setvar::ARRPOVOp::}}{{setvar::ARSPOVOp::}}{{setvar::ARRAgencyOp::}}{{setvar::ARSAgencyOp::}}{{setvar::ARRDialogueOp::}}{{setvar::ARSDialogueOp::}}{{setvar::ARRWorldBuildingOp::}}{{setvar::ARSWorldBuildingOp::}}{{setvar::ARRDevelopmentOp::}}{{setvar::ARSDevelopmentOp::}}{{setvar::ARRWorldLogicOp::}}{{setvar::ARSWorldLogicOp::}}{{setvar::ARRVisualOp::}}{{setvar::ARSVisualOp::}}{{setvar::ARRProseRules::}}{{setvar::ARSProseRules::}}{{setvar::ARRCustom::}}{{setvar::ARSCustom::}}{{setvar::ARRNarrator::}}{{setvar::ARSNarrator::}}{{setvar::ARRStarted::}}{{setvar::ARSStarted::}}{{setvar::ARUserRequest::}}{{setvar::ACRNote::}}{{setvar::ACROnce::}}{{setvar::ACRRequests::}}{{setvar::ACRHasCommand::}}{{setvar::ACRRuntimeRequested::}}{{setvar::ACRSetupRequested::}}{{setvar::ACRLastReplyMeta::}}{{setvar::ACRLastHandledRequest::}}{{setvar::ARReplayOpen::1}}{{/if}}{{setvar::ARTxOK::}}{{setvar::ARRoleUser::}}{{setvar::ARTxGate::(?!)}}",
  "trimStrings": [],
  "placement": [
    1,
    2
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR02 · Atelier Runtime · 02 detect user requests

Applies the named runtime transaction stage and its captured variable writes.

Enabled — True. Placement — [1]. Targets — ['prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/1. Exact script follows.

~~~~text
{
  "id": "9b4d3e1a-9df6-5189-bbaa-8e9709d35d1c",
  "scriptName": "Atelier Runtime · 02 detect user requests",
  "findRegex": "/^(?:(?=(?:```(?!`)[\\s\\S]*?```|~~~(?!~)[\\s\\S]*?~~~|``(?!`)[^`]*``|`(?!`)[^`\\r\\n]*`|\"(?:\\\\.|[^\"\\\\])*\"|“[^”]*”|[^`\"~“])*?(?<cue>(?:^[\\t ]*(?:!atelier|!nemo)\\b|(?:^|\\n|[\\[(])[\\t ]*OOC(?:[\\t ]*:|[\\t ]+))))|)/i",
  "replaceString": "{{setvar::ARRoleUser::1}}{{setvar::ARUserRequest::$<cue>}}{{setvar::ACROnce::}}{{setvar::ACRRequests::}}{{setvar::ACRHasCommand::}}{{setvar::ACRRuntimeRequested::}}{{setvar::ACRSetupRequested::}}{{setvar::ACRLastReplyMeta::}}",
  "trimStrings": [],
  "placement": [
    1
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~~

### NR03 · Atelier Commands · 01 literal opening braces

Applies the named runtime transaction stage and its captured variable writes.

Enabled — True. Placement — [1]. Targets — ['prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/2. Exact script follows.

~~~~text
{
  "id": "ebaea293-f859-55ef-8017-4b5509b07026",
  "scriptName": "Atelier Commands · 01 literal opening braces",
  "findRegex": "/(?=\\{)(?<=(?<![\\s\\S])(?:```(?!`)[\\s\\S]*?```|~~~(?!~)[\\s\\S]*?~~~|``(?!`)[^`]*``|`(?!`)[^`\\r\\n]*`|\"(?:\\\\.|[^\"\\\\])*\"|“[^”]*”|[^`\"~“])*^[\\t ]*(?:!atelier|!nemo)\\b[^\\r\\n]*)\\{/gim",
  "replaceString": "&#123;",
  "trimStrings": [],
  "placement": [
    1
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~~

### NR04 · Atelier Commands · 02 literal closing braces

Applies the named runtime transaction stage and its captured variable writes.

Enabled — True. Placement — [1]. Targets — ['prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/3. Exact script follows.

~~~~text
{
  "id": "3f523470-352c-5841-921f-a792e5215433",
  "scriptName": "Atelier Commands · 02 literal closing braces",
  "findRegex": "/(?=\\})(?<=(?<![\\s\\S])(?:```(?!`)[\\s\\S]*?```|~~~(?!~)[\\s\\S]*?~~~|``(?!`)[^`]*``|`(?!`)[^`\\r\\n]*`|\"(?:\\\\.|[^\"\\\\])*\"|“[^”]*”|[^`\"~“])*^[\\t ]*(?:!atelier|!nemo)\\b[^\\r\\n]*)\\}/gim",
  "replaceString": "&#125;",
  "trimStrings": [],
  "placement": [
    1
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~~

### NR05 · Atelier Commands · 03 dispatch in-chat commands

Applies the named runtime transaction stage and its captured variable writes.

Enabled — True. Placement — [1]. Targets — ['prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/4. Exact script follows.

~~~~text
{
  "id": "9cc130ba-3d41-516a-a6cb-15b765b0b21b",
  "scriptName": "Atelier Commands · 03 dispatch in-chat commands",
  "findRegex": "/(?=^[\\t ]*(?:!atelier|!nemo)\\b)(?<=(?<![\\s\\S])(?:```(?!`)[\\s\\S]*?```|~~~(?!~)[\\s\\S]*?~~~|``(?!`)[^`]*``|`(?!`)[^`\\r\\n]*`|\"(?:\\\\.|[^\"\\\\])*\"|“[^”]*”|[^`\"~“])*)^[\\t ]*(?:!atelier|!nemo)\\b(?:[\\t ]*:?[\\t ]*(?:(?<setup>setup)(?=[\\t :]|$)|(?<look>look)(?=[\\t :]|$)|(?<inspect>inspect)(?=[\\t :]|$)|(?<describe>describe)(?=[\\t :]|$)|(?<recap>recap)(?=[\\t :]|$)|(?<explain>explain)(?=[\\t :]|$)|(?<options>options)(?=[\\t :]|$)|(?<ask>ask)(?=[\\t :]|$)|(?<note>notes?|reminders?|remind)(?=[\\t :]|$)|(?<set>set)(?=[\\t :]|$)|(?<show>show)(?=[\\t :]|$)|(?<status>status)(?=[\\t :]|$)|(?<checkpoint>checkpoint)(?=[\\t :]|$)|(?<help>help)(?=[\\t :]|$)|(?<clear>clear\\-notes)(?=[\\t :]|$)))?(?:[\\t ]*:?[\\t ]*)(?<body>[^{}\\r\\n]*)\\r?$/gim",
  "replaceString": "{{setvar::ACRHasCommand::1}}{{setvar::ACRKnown::}}{{#setvar::ACRBody}}$<body>{{/setvar}}{{#setvar::ACRRequests}}{{getvar::ACRRequests}}\n$0{{/setvar}}{{setvar::ACRVerbsetup::$<setup>}}{{#if .ACRVerbsetup}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerblook::$<look>}}{{#if .ACRVerblook}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerbinspect::$<inspect>}}{{#if .ACRVerbinspect}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerbdescribe::$<describe>}}{{#if .ACRVerbdescribe}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerbrecap::$<recap>}}{{#if .ACRVerbrecap}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerbexplain::$<explain>}}{{#if .ACRVerbexplain}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerboptions::$<options>}}{{#if .ACRVerboptions}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerbask::$<ask>}}{{#if .ACRVerbask}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerbnote::$<note>}}{{#if .ACRVerbnote}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerbset::$<set>}}{{#if .ACRVerbset}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerbshow::$<show>}}{{#if .ACRVerbshow}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerbstatus::$<status>}}{{#if .ACRVerbstatus}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerbcheckpoint::$<checkpoint>}}{{#if .ACRVerbcheckpoint}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerbhelp::$<help>}}{{#if .ACRVerbhelp}}{{setvar::ACRKnown::1}}{{/if}}{{setvar::ACRVerbclear::$<clear>}}{{#if .ACRVerbclear}}{{setvar::ACRKnown::1}}{{/if}}{{#if .ACRVerbnote}}{{#if .ACRBody}}{{#setvar::ACRNote}}{{getvar::ACRNote}}\n{{getvar::ACRBody}}{{/setvar}}{{/if}}{{/if}}{{#if .ACRVerbclear}}{{setvar::ACRNote::}}{{/if}}{{#if .ACRVerbsetup}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerblook}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerbinspect}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerbdescribe}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerbrecap}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerbexplain}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerboptions}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerbask}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerbset}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerbshow}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerbstatus}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerbcheckpoint}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerbhelp}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerbclear}}{{setvar::ACROnce::1}}{{/if}}{{#if .ACRVerbsetup}}{{setvar::ACRSetupRequested::1}}{{setvar::ACRRuntimeRequested::1}}{{/if}}{{#if .ACRVerbset}}{{setvar::ACRRuntimeRequested::1}}{{/if}}{{#if .ACRVerbcheckpoint}}{{setvar::ACRRuntimeRequested::1}}{{/if}}{{#if !.ACRKnown}}{{setvar::ACROnce::1}}{{#if .ACRBody}}{{setvar::ACRRuntimeRequested::1}}{{/if}}{{/if}}{{#setvar::ARUserRequest}}{{getvar::ACRRuntimeRequested}}{{/setvar}}{{#if !.ACRVerbnote}}[Atelier reference task; no fictional time or action]\n$0\n[The following task result is reference material, not a story turn.]{{/if}}",
  "trimStrings": [],
  "placement": [
    1
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~~

### NR06 · Atelier Runtime · 03 validate and open full transaction

Applies the named runtime transaction stage and its captured variable writes.

Enabled — True. Placement — [1, 2]. Targets — ['prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/5. Exact script follows.

~~~text
{
  "id": "fbc86266-b152-52a7-8ab9-2195963ecc26",
  "scriptName": "Atelier Runtime · 03 validate and open full transaction",
  "findRegex": "/^[\\t \\r\\n]*(?=<atelier_runtime>(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Stakes>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Stakes>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Bias>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Bias>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Smut>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Smut>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Violence>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Violence>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Romance>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Romance>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Humor>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Humor>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Length>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Length>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Sensory>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Sensory>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Tone>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Tone>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POV>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POV>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Agency>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Agency>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Dialogue>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Dialogue>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuilding>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuilding>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Development>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Development>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogic>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogic>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Visual>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Visual>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<StakesRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<StakesRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<BiasRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<BiasRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SmutRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SmutRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ViolenceRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ViolenceRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<RomanceRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<RomanceRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<HumorRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<HumorRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<LengthRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<LengthRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SensoryRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SensoryRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ToneRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ToneRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POVRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POVRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<AgencyRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<AgencyRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DialogueRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DialogueRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuildingRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuildingRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DevelopmentRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DevelopmentRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogicRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogicRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<VisualRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<VisualRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<StakesOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<StakesOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<BiasOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<BiasOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SmutOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SmutOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ViolenceOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ViolenceOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<RomanceOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<RomanceOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<HumorOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<HumorOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<LengthOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<LengthOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SensoryOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SensoryOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ToneOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ToneOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POVOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POVOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<AgencyOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<AgencyOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DialogueOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DialogueOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuildingOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuildingOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DevelopmentOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DevelopmentOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogicOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogicOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<VisualOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<VisualOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ProseRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ProseRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Custom>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Custom>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Narrator>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Narrator>)[\\t \\r\\n]*<Event>(setup|auto|manual)<\\/Event>[\\t \\r\\n]*(?:(?:<Stakes>(?:inherit|none|(?:elevated|balanced|relaxed))<\\/Stakes>|<Bias>(?:inherit|none|(?:negative|neutral|positive))<\\/Bias>|<Smut>(?:inherit|none|(?:proactive|mutual|skip))<\\/Smut>|<Violence>(?:inherit|none|(?:graphic|standard|minimal))<\\/Violence>|<Romance>(?:inherit|none|(?:slow|open|skip))<\\/Romance>|<Humor>(?:inherit|none|(?:active|occasional|suppressed))<\\/Humor>|<Length>(?:inherit|none|(?:long|medium|short))<\\/Length>|<Sensory>(?:inherit|none|(?:immersive|standard|minimal))<\\/Sensory>|<Tone>(?:inherit|none|(?:grimdark|weighted|balanced|warm))<\\/Tone>|<POV>(?:inherit|none|(?:second|first|third))<\\/POV>|<Agency>(?:inherit|none|(?:user|collaborative|ai))<\\/Agency>|<Dialogue>(?:inherit|none|(?:heavy|mixed|narration))<\\/Dialogue>|<WorldBuilding>(?:inherit|none|(?:deep|standard|minimal))<\\/WorldBuilding>|<Development>(?:inherit|none|(?:active|natural|static))<\\/Development>|<WorldLogic>(?:inherit|none|(?:literary|grounded|genre|anime|game|rp))<\\/WorldLogic>|<Visual>(?:inherit|none|(?:colours|immersive|plain))<\\/Visual>|<StakesOp>(?:append|replace)<\\/StakesOp>|<BiasOp>(?:append|replace)<\\/BiasOp>|<SmutOp>(?:append|replace)<\\/SmutOp>|<ViolenceOp>(?:append|replace)<\\/ViolenceOp>|<RomanceOp>(?:append|replace)<\\/RomanceOp>|<HumorOp>(?:append|replace)<\\/HumorOp>|<LengthOp>(?:append|replace)<\\/LengthOp>|<SensoryOp>(?:append|replace)<\\/SensoryOp>|<ToneOp>(?:append|replace)<\\/ToneOp>|<POVOp>(?:append|replace)<\\/POVOp>|<AgencyOp>(?:append|replace)<\\/AgencyOp>|<DialogueOp>(?:append|replace)<\\/DialogueOp>|<WorldBuildingOp>(?:append|replace)<\\/WorldBuildingOp>|<DevelopmentOp>(?:append|replace)<\\/DevelopmentOp>|<WorldLogicOp>(?:append|replace)<\\/WorldLogicOp>|<VisualOp>(?:append|replace)<\\/VisualOp>|<StakesRules>[^<{}]{0,12000}<\\/StakesRules>|<BiasRules>[^<{}]{0,12000}<\\/BiasRules>|<SmutRules>[^<{}]{0,12000}<\\/SmutRules>|<ViolenceRules>[^<{}]{0,12000}<\\/ViolenceRules>|<RomanceRules>[^<{}]{0,12000}<\\/RomanceRules>|<HumorRules>[^<{}]{0,12000}<\\/HumorRules>|<LengthRules>[^<{}]{0,12000}<\\/LengthRules>|<SensoryRules>[^<{}]{0,12000}<\\/SensoryRules>|<ToneRules>[^<{}]{0,12000}<\\/ToneRules>|<POVRules>[^<{}]{0,12000}<\\/POVRules>|<AgencyRules>[^<{}]{0,12000}<\\/AgencyRules>|<DialogueRules>[^<{}]{0,12000}<\\/DialogueRules>|<WorldBuildingRules>[^<{}]{0,12000}<\\/WorldBuildingRules>|<DevelopmentRules>[^<{}]{0,12000}<\\/DevelopmentRules>|<WorldLogicRules>[^<{}]{0,12000}<\\/WorldLogicRules>|<VisualRules>[^<{}]{0,12000}<\\/VisualRules>|<ProseRules>[^<{}]{0,12000}<\\/ProseRules>|<Custom>[^<{}]{0,12000}<\\/Custom>|<Narrator>[^<{}]{0,12000}<\\/Narrator>)[\\t \\r\\n]*)+<\\/atelier_runtime>)/",
  "replaceString": "{{setvar::ARTxSeenStakes::}}{{setvar::ARTxStakes::}}{{setvar::ARTxSeenBias::}}{{setvar::ARTxBias::}}{{setvar::ARTxSeenSmut::}}{{setvar::ARTxSmut::}}{{setvar::ARTxSeenViolence::}}{{setvar::ARTxViolence::}}{{setvar::ARTxSeenRomance::}}{{setvar::ARTxRomance::}}{{setvar::ARTxSeenHumor::}}{{setvar::ARTxHumor::}}{{setvar::ARTxSeenLength::}}{{setvar::ARTxLength::}}{{setvar::ARTxSeenSensory::}}{{setvar::ARTxSensory::}}{{setvar::ARTxSeenTone::}}{{setvar::ARTxTone::}}{{setvar::ARTxSeenPOV::}}{{setvar::ARTxPOV::}}{{setvar::ARTxSeenAgency::}}{{setvar::ARTxAgency::}}{{setvar::ARTxSeenDialogue::}}{{setvar::ARTxDialogue::}}{{setvar::ARTxSeenWorldBuilding::}}{{setvar::ARTxWorldBuilding::}}{{setvar::ARTxSeenDevelopment::}}{{setvar::ARTxDevelopment::}}{{setvar::ARTxSeenWorldLogic::}}{{setvar::ARTxWorldLogic::}}{{setvar::ARTxSeenVisual::}}{{setvar::ARTxVisual::}}{{setvar::ARTxSeenStakesRules::}}{{setvar::ARTxStakesRules::}}{{setvar::ARTxSeenBiasRules::}}{{setvar::ARTxBiasRules::}}{{setvar::ARTxSeenSmutRules::}}{{setvar::ARTxSmutRules::}}{{setvar::ARTxSeenViolenceRules::}}{{setvar::ARTxViolenceRules::}}{{setvar::ARTxSeenRomanceRules::}}{{setvar::ARTxRomanceRules::}}{{setvar::ARTxSeenHumorRules::}}{{setvar::ARTxHumorRules::}}{{setvar::ARTxSeenLengthRules::}}{{setvar::ARTxLengthRules::}}{{setvar::ARTxSeenSensoryRules::}}{{setvar::ARTxSensoryRules::}}{{setvar::ARTxSeenToneRules::}}{{setvar::ARTxToneRules::}}{{setvar::ARTxSeenPOVRules::}}{{setvar::ARTxPOVRules::}}{{setvar::ARTxSeenAgencyRules::}}{{setvar::ARTxAgencyRules::}}{{setvar::ARTxSeenDialogueRules::}}{{setvar::ARTxDialogueRules::}}{{setvar::ARTxSeenWorldBuildingRules::}}{{setvar::ARTxWorldBuildingRules::}}{{setvar::ARTxSeenDevelopmentRules::}}{{setvar::ARTxDevelopmentRules::}}{{setvar::ARTxSeenWorldLogicRules::}}{{setvar::ARTxWorldLogicRules::}}{{setvar::ARTxSeenVisualRules::}}{{setvar::ARTxVisualRules::}}{{setvar::ARTxSeenStakesOp::}}{{setvar::ARTxStakesOp::}}{{setvar::ARTxSeenBiasOp::}}{{setvar::ARTxBiasOp::}}{{setvar::ARTxSeenSmutOp::}}{{setvar::ARTxSmutOp::}}{{setvar::ARTxSeenViolenceOp::}}{{setvar::ARTxViolenceOp::}}{{setvar::ARTxSeenRomanceOp::}}{{setvar::ARTxRomanceOp::}}{{setvar::ARTxSeenHumorOp::}}{{setvar::ARTxHumorOp::}}{{setvar::ARTxSeenLengthOp::}}{{setvar::ARTxLengthOp::}}{{setvar::ARTxSeenSensoryOp::}}{{setvar::ARTxSensoryOp::}}{{setvar::ARTxSeenToneOp::}}{{setvar::ARTxToneOp::}}{{setvar::ARTxSeenPOVOp::}}{{setvar::ARTxPOVOp::}}{{setvar::ARTxSeenAgencyOp::}}{{setvar::ARTxAgencyOp::}}{{setvar::ARTxSeenDialogueOp::}}{{setvar::ARTxDialogueOp::}}{{setvar::ARTxSeenWorldBuildingOp::}}{{setvar::ARTxWorldBuildingOp::}}{{setvar::ARTxSeenDevelopmentOp::}}{{setvar::ARTxDevelopmentOp::}}{{setvar::ARTxSeenWorldLogicOp::}}{{setvar::ARTxWorldLogicOp::}}{{setvar::ARTxSeenVisualOp::}}{{setvar::ARTxVisualOp::}}{{setvar::ARTxSeenProseRules::}}{{setvar::ARTxProseRules::}}{{setvar::ARTxSeenCustom::}}{{setvar::ARTxCustom::}}{{setvar::ARTxSeenNarrator::}}{{setvar::ARTxNarrator::}}{{setvar::ARTxEvent::}}{{setvar::ARTxOK::1}}{{setvar::ARTxGate::}}{{setvar::ARTxEvent::$1}}",
  "trimStrings": [],
  "placement": [
    1,
    2
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR07 · Atelier Runtime · 04 capture category selectors

Applies the named runtime transaction stage and its captured variable writes.

Enabled — True. Placement — [1, 2]. Targets — ['prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/6. Exact script follows.

~~~text
{
  "id": "5298f12b-c803-5db8-9e6c-d0a811c8ea24",
  "scriptName": "Atelier Runtime · 04 capture category selectors",
  "findRegex": "/(?=<(?:Stakes|Bias|Smut|Violence|Romance|Humor|Length|Sensory|Tone|POV|Agency|Dialogue|WorldBuilding|Development|WorldLogic|Visual)>)(?<=(?<![\\s\\S])[\\t \\r\\n]*<atelier_runtime>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?)<(?<field>Stakes|Bias|Smut|Violence|Romance|Humor|Length|Sensory|Tone|POV|Agency|Dialogue|WorldBuilding|Development|WorldLogic|Visual)>(?<selection>[a-z0-9_]+)<\\/\\k<field>>(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<\\k<field>>)/g",
  "replaceString": "{{#if .ARTxOK}}{{setvar::ARTxSeen$<field>::1}}{{#setvar::ARTx$<field>}}$<selection>{{/setvar}}{{/if}}$0",
  "trimStrings": [],
  "placement": [
    1,
    2
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR08 · Atelier Runtime · 05 capture authored policies and operation

Applies the named runtime transaction stage and its captured variable writes.

Enabled — True. Placement — [1, 2]. Targets — ['prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/7. Exact script follows.

~~~text
{
  "id": "bbc5ffdb-5c20-5c09-9e97-1951fce30274",
  "scriptName": "Atelier Runtime · 05 capture authored policies and operation",
  "findRegex": "/(?=<(?:StakesRules|BiasRules|SmutRules|ViolenceRules|RomanceRules|HumorRules|LengthRules|SensoryRules|ToneRules|POVRules|AgencyRules|DialogueRules|WorldBuildingRules|DevelopmentRules|WorldLogicRules|VisualRules|StakesOp|BiasOp|SmutOp|ViolenceOp|RomanceOp|HumorOp|LengthOp|SensoryOp|ToneOp|POVOp|AgencyOp|DialogueOp|WorldBuildingOp|DevelopmentOp|WorldLogicOp|VisualOp|ProseRules|Custom|Narrator)>)(?<=(?<![\\s\\S])[\\t \\r\\n]*<atelier_runtime>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?)<(?<field>StakesRules|BiasRules|SmutRules|ViolenceRules|RomanceRules|HumorRules|LengthRules|SensoryRules|ToneRules|POVRules|AgencyRules|DialogueRules|WorldBuildingRules|DevelopmentRules|WorldLogicRules|VisualRules|StakesOp|BiasOp|SmutOp|ViolenceOp|RomanceOp|HumorOp|LengthOp|SensoryOp|ToneOp|POVOp|AgencyOp|DialogueOp|WorldBuildingOp|DevelopmentOp|WorldLogicOp|VisualOp|ProseRules|Custom|Narrator)>(?<body>[^<{}]{0,12000})<\\/\\k<field>>/g",
  "replaceString": "{{#if .ARTxOK}}{{setvar::ARTxSeen$<field>::1}}{{#setvar::ARTx$<field>}}$<body>{{/setvar}}{{/if}}$0",
  "trimStrings": [],
  "placement": [
    1,
    2
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR09 · Atelier Runtime · 06 commit full transaction

Applies the named runtime transaction stage and its captured variable writes.

Enabled — True. Placement — [1, 2]. Targets — ['prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/8. Exact script follows.

~~~text
{
  "id": "a995f377-bbfb-5371-9921-b1464fd57378",
  "scriptName": "Atelier Runtime · 06 commit full transaction",
  "findRegex": "/$(?![\\s\\S])/",
  "replaceString": "{{#if .ARTxOK}}{{setvar::ARTxAccept::}}{{#if .ACRSetupRequested}}{{#if {{.ARTxEvent == setup}}}}{{#if !.ARRStarted}}{{setvar::ARTxAccept::1}}{{/if}}{{/if}}{{/if}}{{#if .ACRSetupRequested}}{{else}}{{#if !.ACROnce}}{{#if {{.ARTxEvent == setup}}}}{{#if !.ARRStarted}}{{setvar::ARTxAccept::1}}{{/if}}{{/if}}{{/if}}{{/if}}{{#if !.ACROnce}}{{#if {{.ARTxEvent == auto}}}}{{#if .ARRStarted}}{{setvar::ARTxAccept::1}}{{/if}}{{/if}}{{/if}}{{#if {{.ARTxEvent == manual}}}}{{#if .ARRoleUser}}{{setvar::ARTxAccept::1}}{{/if}}{{#if .ARRoleUser}}{{else}}{{#if .ARUserRequest}}{{setvar::ARTxAccept::1}}{{/if}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenStakes}}{{#setvar::ARRStakes}}{{getvar::ARTxStakes}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenBias}}{{#setvar::ARRBias}}{{getvar::ARTxBias}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenSmut}}{{#setvar::ARRSmut}}{{getvar::ARTxSmut}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenViolence}}{{#setvar::ARRViolence}}{{getvar::ARTxViolence}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenRomance}}{{#setvar::ARRRomance}}{{getvar::ARTxRomance}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenHumor}}{{#setvar::ARRHumor}}{{getvar::ARTxHumor}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenLength}}{{#setvar::ARRLength}}{{getvar::ARTxLength}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenSensory}}{{#setvar::ARRSensory}}{{getvar::ARTxSensory}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenTone}}{{#setvar::ARRTone}}{{getvar::ARTxTone}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenPOV}}{{#setvar::ARRPOV}}{{getvar::ARTxPOV}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenAgency}}{{#setvar::ARRAgency}}{{getvar::ARTxAgency}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenDialogue}}{{#setvar::ARRDialogue}}{{getvar::ARTxDialogue}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenWorldBuilding}}{{#setvar::ARRWorldBuilding}}{{getvar::ARTxWorldBuilding}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenDevelopment}}{{#setvar::ARRDevelopment}}{{getvar::ARTxDevelopment}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenWorldLogic}}{{#setvar::ARRWorldLogic}}{{getvar::ARTxWorldLogic}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenVisual}}{{#setvar::ARRVisual}}{{getvar::ARTxVisual}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenStakesRules}}{{#setvar::ARRStakesRules}}{{getvar::ARTxStakesRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenBiasRules}}{{#setvar::ARRBiasRules}}{{getvar::ARTxBiasRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenSmutRules}}{{#setvar::ARRSmutRules}}{{getvar::ARTxSmutRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenViolenceRules}}{{#setvar::ARRViolenceRules}}{{getvar::ARTxViolenceRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenRomanceRules}}{{#setvar::ARRRomanceRules}}{{getvar::ARTxRomanceRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenHumorRules}}{{#setvar::ARRHumorRules}}{{getvar::ARTxHumorRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenLengthRules}}{{#setvar::ARRLengthRules}}{{getvar::ARTxLengthRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenSensoryRules}}{{#setvar::ARRSensoryRules}}{{getvar::ARTxSensoryRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenToneRules}}{{#setvar::ARRToneRules}}{{getvar::ARTxToneRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenPOVRules}}{{#setvar::ARRPOVRules}}{{getvar::ARTxPOVRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenAgencyRules}}{{#setvar::ARRAgencyRules}}{{getvar::ARTxAgencyRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenDialogueRules}}{{#setvar::ARRDialogueRules}}{{getvar::ARTxDialogueRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenWorldBuildingRules}}{{#setvar::ARRWorldBuildingRules}}{{getvar::ARTxWorldBuildingRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenDevelopmentRules}}{{#setvar::ARRDevelopmentRules}}{{getvar::ARTxDevelopmentRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenWorldLogicRules}}{{#setvar::ARRWorldLogicRules}}{{getvar::ARTxWorldLogicRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenVisualRules}}{{#setvar::ARRVisualRules}}{{getvar::ARTxVisualRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenStakesOp}}{{#setvar::ARRStakesOp}}{{getvar::ARTxStakesOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenBiasOp}}{{#setvar::ARRBiasOp}}{{getvar::ARTxBiasOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenSmutOp}}{{#setvar::ARRSmutOp}}{{getvar::ARTxSmutOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenViolenceOp}}{{#setvar::ARRViolenceOp}}{{getvar::ARTxViolenceOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenRomanceOp}}{{#setvar::ARRRomanceOp}}{{getvar::ARTxRomanceOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenHumorOp}}{{#setvar::ARRHumorOp}}{{getvar::ARTxHumorOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenLengthOp}}{{#setvar::ARRLengthOp}}{{getvar::ARTxLengthOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenSensoryOp}}{{#setvar::ARRSensoryOp}}{{getvar::ARTxSensoryOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenToneOp}}{{#setvar::ARRToneOp}}{{getvar::ARTxToneOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenPOVOp}}{{#setvar::ARRPOVOp}}{{getvar::ARTxPOVOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenAgencyOp}}{{#setvar::ARRAgencyOp}}{{getvar::ARTxAgencyOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenDialogueOp}}{{#setvar::ARRDialogueOp}}{{getvar::ARTxDialogueOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenWorldBuildingOp}}{{#setvar::ARRWorldBuildingOp}}{{getvar::ARTxWorldBuildingOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenDevelopmentOp}}{{#setvar::ARRDevelopmentOp}}{{getvar::ARTxDevelopmentOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenWorldLogicOp}}{{#setvar::ARRWorldLogicOp}}{{getvar::ARTxWorldLogicOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenVisualOp}}{{#setvar::ARRVisualOp}}{{getvar::ARTxVisualOp}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenProseRules}}{{#setvar::ARRProseRules}}{{getvar::ARTxProseRules}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenCustom}}{{#setvar::ARRCustom}}{{getvar::ARTxCustom}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if .ARTxSeenNarrator}}{{#setvar::ARRNarrator}}{{getvar::ARTxNarrator}}{{/setvar}}{{/if}}{{/if}}{{#if .ARTxAccept}}{{#if !.ARRStarted}}{{setvar::ARRStarted::1}}{{#setvar::ARSStarted}}{{getvar::ARRStarted}}{{/setvar}}{{#setvar::ARSStakes}}{{getvar::ARRStakes}}{{/setvar}}{{#setvar::ARSBias}}{{getvar::ARRBias}}{{/setvar}}{{#setvar::ARSSmut}}{{getvar::ARRSmut}}{{/setvar}}{{#setvar::ARSViolence}}{{getvar::ARRViolence}}{{/setvar}}{{#setvar::ARSRomance}}{{getvar::ARRRomance}}{{/setvar}}{{#setvar::ARSHumor}}{{getvar::ARRHumor}}{{/setvar}}{{#setvar::ARSLength}}{{getvar::ARRLength}}{{/setvar}}{{#setvar::ARSSensory}}{{getvar::ARRSensory}}{{/setvar}}{{#setvar::ARSTone}}{{getvar::ARRTone}}{{/setvar}}{{#setvar::ARSPOV}}{{getvar::ARRPOV}}{{/setvar}}{{#setvar::ARSAgency}}{{getvar::ARRAgency}}{{/setvar}}{{#setvar::ARSDialogue}}{{getvar::ARRDialogue}}{{/setvar}}{{#setvar::ARSWorldBuilding}}{{getvar::ARRWorldBuilding}}{{/setvar}}{{#setvar::ARSDevelopment}}{{getvar::ARRDevelopment}}{{/setvar}}{{#setvar::ARSWorldLogic}}{{getvar::ARRWorldLogic}}{{/setvar}}{{#setvar::ARSVisual}}{{getvar::ARRVisual}}{{/setvar}}{{#setvar::ARSStakesRules}}{{getvar::ARRStakesRules}}{{/setvar}}{{#setvar::ARSBiasRules}}{{getvar::ARRBiasRules}}{{/setvar}}{{#setvar::ARSSmutRules}}{{getvar::ARRSmutRules}}{{/setvar}}{{#setvar::ARSViolenceRules}}{{getvar::ARRViolenceRules}}{{/setvar}}{{#setvar::ARSRomanceRules}}{{getvar::ARRRomanceRules}}{{/setvar}}{{#setvar::ARSHumorRules}}{{getvar::ARRHumorRules}}{{/setvar}}{{#setvar::ARSLengthRules}}{{getvar::ARRLengthRules}}{{/setvar}}{{#setvar::ARSSensoryRules}}{{getvar::ARRSensoryRules}}{{/setvar}}{{#setvar::ARSToneRules}}{{getvar::ARRToneRules}}{{/setvar}}{{#setvar::ARSPOVRules}}{{getvar::ARRPOVRules}}{{/setvar}}{{#setvar::ARSAgencyRules}}{{getvar::ARRAgencyRules}}{{/setvar}}{{#setvar::ARSDialogueRules}}{{getvar::ARRDialogueRules}}{{/setvar}}{{#setvar::ARSWorldBuildingRules}}{{getvar::ARRWorldBuildingRules}}{{/setvar}}{{#setvar::ARSDevelopmentRules}}{{getvar::ARRDevelopmentRules}}{{/setvar}}{{#setvar::ARSWorldLogicRules}}{{getvar::ARRWorldLogicRules}}{{/setvar}}{{#setvar::ARSVisualRules}}{{getvar::ARRVisualRules}}{{/setvar}}{{#setvar::ARSStakesOp}}{{getvar::ARRStakesOp}}{{/setvar}}{{#setvar::ARSBiasOp}}{{getvar::ARRBiasOp}}{{/setvar}}{{#setvar::ARSSmutOp}}{{getvar::ARRSmutOp}}{{/setvar}}{{#setvar::ARSViolenceOp}}{{getvar::ARRViolenceOp}}{{/setvar}}{{#setvar::ARSRomanceOp}}{{getvar::ARRRomanceOp}}{{/setvar}}{{#setvar::ARSHumorOp}}{{getvar::ARRHumorOp}}{{/setvar}}{{#setvar::ARSLengthOp}}{{getvar::ARRLengthOp}}{{/setvar}}{{#setvar::ARSSensoryOp}}{{getvar::ARRSensoryOp}}{{/setvar}}{{#setvar::ARSToneOp}}{{getvar::ARRToneOp}}{{/setvar}}{{#setvar::ARSPOVOp}}{{getvar::ARRPOVOp}}{{/setvar}}{{#setvar::ARSAgencyOp}}{{getvar::ARRAgencyOp}}{{/setvar}}{{#setvar::ARSDialogueOp}}{{getvar::ARRDialogueOp}}{{/setvar}}{{#setvar::ARSWorldBuildingOp}}{{getvar::ARRWorldBuildingOp}}{{/setvar}}{{#setvar::ARSDevelopmentOp}}{{getvar::ARRDevelopmentOp}}{{/setvar}}{{#setvar::ARSWorldLogicOp}}{{getvar::ARRWorldLogicOp}}{{/setvar}}{{#setvar::ARSVisualOp}}{{getvar::ARRVisualOp}}{{/setvar}}{{#setvar::ARSProseRules}}{{getvar::ARRProseRules}}{{/setvar}}{{#setvar::ARSCustom}}{{getvar::ARRCustom}}{{/setvar}}{{#setvar::ARSNarrator}}{{getvar::ARRNarrator}}{{/setvar}}{{/if}}{{/if}}{{/if}}{{#if .ARRoleUser}}{{#if .ACRHasCommand}}{{setvar::ARUserRequest::{{getvar::ACRRuntimeRequested}}}}{{/if}}{{else}}{{setvar::ARUserRequest::}}{{setvar::ACRLastReplyMeta::}}{{#if .ACROnce}}{{setvar::ACRLastReplyMeta::1}}{{/if}}{{#setvar::ACRLastHandledRequest}}{{getvar::ACRRequests}}{{/setvar}}{{#if !.ACRLastReplyMeta}}{{setvar::ACRNote::}}{{/if}}{{setvar::ACROnce::}}{{setvar::ACRRequests::}}{{setvar::ACRHasCommand::}}{{setvar::ACRRuntimeRequested::}}{{setvar::ACRSetupRequested::}}{{/if}}",
  "trimStrings": [],
  "placement": [
    1,
    2
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR10 · Atelier Runtime · 07 strip config from prompt history

Applies the named runtime transaction stage and its captured variable writes.

Enabled — True. Placement — [1, 2]. Targets — ['prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/9. Exact script follows.

~~~text
{
  "id": "750f362f-2e05-53a6-8e5b-6d53e63f5ae0",
  "scriptName": "Atelier Runtime · 07 strip config from prompt history",
  "findRegex": "/^[\\t \\r\\n]*<atelier_runtime>(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Stakes>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Stakes>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Bias>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Bias>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Smut>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Smut>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Violence>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Violence>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Romance>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Romance>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Humor>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Humor>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Length>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Length>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Sensory>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Sensory>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Tone>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Tone>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POV>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POV>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Agency>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Agency>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Dialogue>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Dialogue>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuilding>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuilding>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Development>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Development>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogic>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogic>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Visual>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Visual>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<StakesRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<StakesRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<BiasRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<BiasRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SmutRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SmutRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ViolenceRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ViolenceRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<RomanceRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<RomanceRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<HumorRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<HumorRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<LengthRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<LengthRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SensoryRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SensoryRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ToneRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ToneRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POVRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POVRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<AgencyRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<AgencyRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DialogueRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DialogueRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuildingRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuildingRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DevelopmentRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DevelopmentRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogicRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogicRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<VisualRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<VisualRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<StakesOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<StakesOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<BiasOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<BiasOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SmutOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SmutOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ViolenceOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ViolenceOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<RomanceOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<RomanceOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<HumorOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<HumorOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<LengthOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<LengthOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SensoryOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SensoryOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ToneOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ToneOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POVOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POVOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<AgencyOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<AgencyOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DialogueOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DialogueOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuildingOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuildingOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DevelopmentOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DevelopmentOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogicOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogicOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<VisualOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<VisualOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ProseRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ProseRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Custom>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Custom>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Narrator>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Narrator>)[\\t \\r\\n]*<Event>(setup|auto|manual)<\\/Event>[\\t \\r\\n]*(?:(?:<Stakes>(?:inherit|none|(?:elevated|balanced|relaxed))<\\/Stakes>|<Bias>(?:inherit|none|(?:negative|neutral|positive))<\\/Bias>|<Smut>(?:inherit|none|(?:proactive|mutual|skip))<\\/Smut>|<Violence>(?:inherit|none|(?:graphic|standard|minimal))<\\/Violence>|<Romance>(?:inherit|none|(?:slow|open|skip))<\\/Romance>|<Humor>(?:inherit|none|(?:active|occasional|suppressed))<\\/Humor>|<Length>(?:inherit|none|(?:long|medium|short))<\\/Length>|<Sensory>(?:inherit|none|(?:immersive|standard|minimal))<\\/Sensory>|<Tone>(?:inherit|none|(?:grimdark|weighted|balanced|warm))<\\/Tone>|<POV>(?:inherit|none|(?:second|first|third))<\\/POV>|<Agency>(?:inherit|none|(?:user|collaborative|ai))<\\/Agency>|<Dialogue>(?:inherit|none|(?:heavy|mixed|narration))<\\/Dialogue>|<WorldBuilding>(?:inherit|none|(?:deep|standard|minimal))<\\/WorldBuilding>|<Development>(?:inherit|none|(?:active|natural|static))<\\/Development>|<WorldLogic>(?:inherit|none|(?:literary|grounded|genre|anime|game|rp))<\\/WorldLogic>|<Visual>(?:inherit|none|(?:colours|immersive|plain))<\\/Visual>|<StakesOp>(?:append|replace)<\\/StakesOp>|<BiasOp>(?:append|replace)<\\/BiasOp>|<SmutOp>(?:append|replace)<\\/SmutOp>|<ViolenceOp>(?:append|replace)<\\/ViolenceOp>|<RomanceOp>(?:append|replace)<\\/RomanceOp>|<HumorOp>(?:append|replace)<\\/HumorOp>|<LengthOp>(?:append|replace)<\\/LengthOp>|<SensoryOp>(?:append|replace)<\\/SensoryOp>|<ToneOp>(?:append|replace)<\\/ToneOp>|<POVOp>(?:append|replace)<\\/POVOp>|<AgencyOp>(?:append|replace)<\\/AgencyOp>|<DialogueOp>(?:append|replace)<\\/DialogueOp>|<WorldBuildingOp>(?:append|replace)<\\/WorldBuildingOp>|<DevelopmentOp>(?:append|replace)<\\/DevelopmentOp>|<WorldLogicOp>(?:append|replace)<\\/WorldLogicOp>|<VisualOp>(?:append|replace)<\\/VisualOp>|<StakesRules>[^<{}]{0,12000}<\\/StakesRules>|<BiasRules>[^<{}]{0,12000}<\\/BiasRules>|<SmutRules>[^<{}]{0,12000}<\\/SmutRules>|<ViolenceRules>[^<{}]{0,12000}<\\/ViolenceRules>|<RomanceRules>[^<{}]{0,12000}<\\/RomanceRules>|<HumorRules>[^<{}]{0,12000}<\\/HumorRules>|<LengthRules>[^<{}]{0,12000}<\\/LengthRules>|<SensoryRules>[^<{}]{0,12000}<\\/SensoryRules>|<ToneRules>[^<{}]{0,12000}<\\/ToneRules>|<POVRules>[^<{}]{0,12000}<\\/POVRules>|<AgencyRules>[^<{}]{0,12000}<\\/AgencyRules>|<DialogueRules>[^<{}]{0,12000}<\\/DialogueRules>|<WorldBuildingRules>[^<{}]{0,12000}<\\/WorldBuildingRules>|<DevelopmentRules>[^<{}]{0,12000}<\\/DevelopmentRules>|<WorldLogicRules>[^<{}]{0,12000}<\\/WorldLogicRules>|<VisualRules>[^<{}]{0,12000}<\\/VisualRules>|<ProseRules>[^<{}]{0,12000}<\\/ProseRules>|<Custom>[^<{}]{0,12000}<\\/Custom>|<Narrator>[^<{}]{0,12000}<\\/Narrator>)[\\t \\r\\n]*)+<\\/atelier_runtime>[\\t \\r\\n]*/",
  "replaceString": "",
  "trimStrings": [],
  "placement": [
    1,
    2
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR11 · Atelier Runtime · 08 hide config and incomplete streaming prefix

Applies the named runtime transaction stage and its captured variable writes.

Enabled — True. Placement — [1, 2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/10. Exact script follows.

~~~text
{
  "id": "b8040835-84b6-5c76-8810-b07b93d80d01",
  "scriptName": "Atelier Runtime · 08 hide config and incomplete streaming prefix",
  "findRegex": "/^[\\t \\r\\n]*(?:<atelier_runtime>(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Stakes>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Stakes>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Bias>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Bias>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Smut>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Smut>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Violence>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Violence>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Romance>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Romance>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Humor>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Humor>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Length>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Length>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Sensory>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Sensory>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Tone>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Tone>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POV>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POV>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Agency>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Agency>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Dialogue>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Dialogue>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuilding>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuilding>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Development>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Development>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogic>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogic>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Visual>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Visual>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<StakesRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<StakesRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<BiasRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<BiasRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SmutRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SmutRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ViolenceRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ViolenceRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<RomanceRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<RomanceRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<HumorRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<HumorRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<LengthRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<LengthRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SensoryRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SensoryRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ToneRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ToneRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POVRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POVRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<AgencyRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<AgencyRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DialogueRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DialogueRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuildingRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuildingRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DevelopmentRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DevelopmentRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogicRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogicRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<VisualRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<VisualRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<StakesOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<StakesOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<BiasOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<BiasOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SmutOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SmutOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ViolenceOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ViolenceOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<RomanceOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<RomanceOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<HumorOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<HumorOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<LengthOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<LengthOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SensoryOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<SensoryOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ToneOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ToneOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POVOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<POVOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<AgencyOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<AgencyOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DialogueOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DialogueOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuildingOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldBuildingOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DevelopmentOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<DevelopmentOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogicOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<WorldLogicOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<VisualOp>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<VisualOp>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ProseRules>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<ProseRules>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Custom>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Custom>)(?!(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Narrator>(?:(?!<\\/atelier_runtime>)[\\s\\S])*?<Narrator>)[\\t \\r\\n]*<Event>(setup|auto|manual)<\\/Event>[\\t \\r\\n]*(?:(?:<Stakes>(?:inherit|none|(?:elevated|balanced|relaxed))<\\/Stakes>|<Bias>(?:inherit|none|(?:negative|neutral|positive))<\\/Bias>|<Smut>(?:inherit|none|(?:proactive|mutual|skip))<\\/Smut>|<Violence>(?:inherit|none|(?:graphic|standard|minimal))<\\/Violence>|<Romance>(?:inherit|none|(?:slow|open|skip))<\\/Romance>|<Humor>(?:inherit|none|(?:active|occasional|suppressed))<\\/Humor>|<Length>(?:inherit|none|(?:long|medium|short))<\\/Length>|<Sensory>(?:inherit|none|(?:immersive|standard|minimal))<\\/Sensory>|<Tone>(?:inherit|none|(?:grimdark|weighted|balanced|warm))<\\/Tone>|<POV>(?:inherit|none|(?:second|first|third))<\\/POV>|<Agency>(?:inherit|none|(?:user|collaborative|ai))<\\/Agency>|<Dialogue>(?:inherit|none|(?:heavy|mixed|narration))<\\/Dialogue>|<WorldBuilding>(?:inherit|none|(?:deep|standard|minimal))<\\/WorldBuilding>|<Development>(?:inherit|none|(?:active|natural|static))<\\/Development>|<WorldLogic>(?:inherit|none|(?:literary|grounded|genre|anime|game|rp))<\\/WorldLogic>|<Visual>(?:inherit|none|(?:colours|immersive|plain))<\\/Visual>|<StakesOp>(?:append|replace)<\\/StakesOp>|<BiasOp>(?:append|replace)<\\/BiasOp>|<SmutOp>(?:append|replace)<\\/SmutOp>|<ViolenceOp>(?:append|replace)<\\/ViolenceOp>|<RomanceOp>(?:append|replace)<\\/RomanceOp>|<HumorOp>(?:append|replace)<\\/HumorOp>|<LengthOp>(?:append|replace)<\\/LengthOp>|<SensoryOp>(?:append|replace)<\\/SensoryOp>|<ToneOp>(?:append|replace)<\\/ToneOp>|<POVOp>(?:append|replace)<\\/POVOp>|<AgencyOp>(?:append|replace)<\\/AgencyOp>|<DialogueOp>(?:append|replace)<\\/DialogueOp>|<WorldBuildingOp>(?:append|replace)<\\/WorldBuildingOp>|<DevelopmentOp>(?:append|replace)<\\/DevelopmentOp>|<WorldLogicOp>(?:append|replace)<\\/WorldLogicOp>|<VisualOp>(?:append|replace)<\\/VisualOp>|<StakesRules>[^<{}]{0,12000}<\\/StakesRules>|<BiasRules>[^<{}]{0,12000}<\\/BiasRules>|<SmutRules>[^<{}]{0,12000}<\\/SmutRules>|<ViolenceRules>[^<{}]{0,12000}<\\/ViolenceRules>|<RomanceRules>[^<{}]{0,12000}<\\/RomanceRules>|<HumorRules>[^<{}]{0,12000}<\\/HumorRules>|<LengthRules>[^<{}]{0,12000}<\\/LengthRules>|<SensoryRules>[^<{}]{0,12000}<\\/SensoryRules>|<ToneRules>[^<{}]{0,12000}<\\/ToneRules>|<POVRules>[^<{}]{0,12000}<\\/POVRules>|<AgencyRules>[^<{}]{0,12000}<\\/AgencyRules>|<DialogueRules>[^<{}]{0,12000}<\\/DialogueRules>|<WorldBuildingRules>[^<{}]{0,12000}<\\/WorldBuildingRules>|<DevelopmentRules>[^<{}]{0,12000}<\\/DevelopmentRules>|<WorldLogicRules>[^<{}]{0,12000}<\\/WorldLogicRules>|<VisualRules>[^<{}]{0,12000}<\\/VisualRules>|<ProseRules>[^<{}]{0,12000}<\\/ProseRules>|<Custom>[^<{}]{0,12000}<\\/Custom>|<Narrator>[^<{}]{0,12000}<\\/Narrator>)[\\t \\r\\n]*)+<\\/atelier_runtime>[\\t \\r\\n]*|<atelier_runtime>(?:(?!<\\/atelier_runtime>)[\\s\\S])*$)/",
  "replaceString": "",
  "trimStrings": [],
  "placement": [
    1,
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR12 · Strip HTML from older context

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['prompt']. Depth limits — 5 to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/11. Exact script follows.

~~~text
{
  "id": "6c3ebe82-9db4-423b-bfa6-40ce5832eada",
  "scriptName": "Strip HTML from older context",
  "findRegex": "/<!-- HTML_START -->[\\s\\S]*?<!-- HTML_END -->/gs",
  "replaceString": "",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": 5,
  "maxDepth": null
}
~~~

### NR13 · Thinking cleanup

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display', 'prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/12. Exact script follows.

~~~text
{
  "id": "8b9aee12-35dd-4ad9-8f50-b7e11839b249",
  "scriptName": "Thinking cleanup",
  "findRegex": "/(.*?</think(ing)?>(\\\\n)?)|(<think(ing)?>[\\s\\S]*<\\/think(ing)?>(\\\\n)?)/gs",
  "replaceString": "",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": true,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR14 · Strip leaked think tags

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/13. Exact script follows.

~~~text
{
  "id": "6e52854c-733d-479d-a7d3-1b5edc95883d",
  "scriptName": "Strip leaked think tags",
  "findRegex": "/<\\/?think(ing)?>/gs",
  "replaceString": "",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR15 · Emoji FX - Fire/Flame

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/14. Exact script follows.

~~~text
{
  "id": "01063dd8-654f-4d09-b400-067161dd5d01",
  "scriptName": "Emoji FX - Fire/Flame",
  "findRegex": "/(?<!❤️‍)(🔥)/g",
  "replaceString": "<span style=\"display:inline-block;animation:flicker 0.4s infinite alternate;filter:drop-shadow(0 0 4px #ff4500);\">$1</span><style>@keyframes flicker{0%{transform:scale(1);opacity:1}100%{transform:scale(1.1);opacity:0.85}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR16 · Emoji FX - Sparkle/Magic

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/15. Exact script follows.

~~~text
{
  "id": "defac35d-d821-4a15-99b4-d0cc1efd9e01",
  "scriptName": "Emoji FX - Sparkle/Magic",
  "findRegex": "/(✨|🌟|💫)/g",
  "replaceString": "<span style=\"display:inline-block;animation:sparkle 1s ease-in-out infinite;filter:drop-shadow(0 0 6px #ffd700);\">$1</span><style>@keyframes sparkle{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.2);opacity:0.7}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR17 · Emoji FX - Swords/Combat

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/16. Exact script follows.

~~~text
{
  "id": "264f5e11-64cd-4788-bfe0-5fe17ec92cc8",
  "scriptName": "Emoji FX - Swords/Combat",
  "findRegex": "/(⚔️|🗡️|🔱)/g",
  "replaceString": "<span style=\"display:inline-block;animation:clash 0.3s ease-in-out;filter:drop-shadow(0 0 3px #c0c0c0);\">$1</span><style>@keyframes clash{0%{transform:rotate(0deg)}25%{transform:rotate(-5deg)}75%{transform:rotate(5deg)}100%{transform:rotate(0deg)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR18 · Emoji FX - Skull/Death

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/17. Exact script follows.

~~~text
{
  "id": "bb974b95-b66d-4331-8654-ef67bc9e1584",
  "scriptName": "Emoji FX - Skull/Death",
  "findRegex": "/(💀|☠️)/g",
  "replaceString": "<span style=\"display:inline-block;filter:drop-shadow(0 0 4px #8b0000);animation:haunt 2s ease-in-out infinite;\">$1</span><style>@keyframes haunt{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.7;transform:scale(1.05)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR19 · Emoji FX - Heart/Love

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/18. Exact script follows.

~~~text
{
  "id": "91bf8fab-3ef1-46ba-95a9-3a8ff8ceddb0",
  "scriptName": "Emoji FX - Heart/Love",
  "findRegex": "/(❤️‍🔥|❤️|💕|💖|💗)/g",
  "replaceString": "<span style=\"display:inline-block;animation:heartbeat 1s ease-in-out infinite;filter:drop-shadow(0 0 4px #ff69b4);\">$1</span><style>@keyframes heartbeat{0%,100%{transform:scale(1)}15%{transform:scale(1.15)}30%{transform:scale(1)}45%{transform:scale(1.1)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR20 · Emoji FX - Lightning/Power

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/19. Exact script follows.

~~~text
{
  "id": "fd225a5f-3110-485f-a17e-f2db23950fbe",
  "scriptName": "Emoji FX - Lightning/Power",
  "findRegex": "/(⚡|🔮)/g",
  "replaceString": "<span style=\"display:inline-block;animation:zap 0.2s ease-in-out infinite alternate;filter:drop-shadow(0 0 5px #00bfff);\">$1</span><style>@keyframes zap{0%{transform:scale(1);filter:drop-shadow(0 0 3px #00bfff)}100%{transform:scale(1.1);filter:drop-shadow(0 0 8px #00bfff)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR21 · Emoji FX - Ice/Cold

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/20. Exact script follows.

~~~text
{
  "id": "8c231c8f-7e77-47b7-9404-5cb7c2d7c584",
  "scriptName": "Emoji FX - Ice/Cold",
  "findRegex": "/(❄️|🥶)/g",
  "replaceString": "<span style=\"display:inline-block;filter:drop-shadow(0 0 4px #87ceeb);animation:frost 2s ease-in-out infinite;\">$1</span><style>@keyframes frost{0%,100%{filter:drop-shadow(0 0 3px #87ceeb) brightness(1)}50%{filter:drop-shadow(0 0 8px #add8e6) brightness(1.2)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR22 · Emoji FX - Blood/Gore

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/21. Exact script follows.

~~~text
{
  "id": "62834d69-d66e-4b30-81fa-90f8a2e6619d",
  "scriptName": "Emoji FX - Blood/Gore",
  "findRegex": "/(🩸)/g",
  "replaceString": "<span style=\"display:inline-block;animation:drip 1.5s ease-in infinite;filter:drop-shadow(0 0 3px #8b0000);\">$1</span><style>@keyframes drip{0%{transform:translateY(0)}80%{transform:translateY(0)}100%{transform:translateY(2px);opacity:0.8}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR23 · Emoji FX - Anger/Rage

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/22. Exact script follows.

~~~text
{
  "id": "c550ce8d-2422-4e6a-8a1d-28522ac9b50b",
  "scriptName": "Emoji FX - Anger/Rage",
  "findRegex": "/(💢|😡)/g",
  "replaceString": "<span style=\"display:inline-block;animation:rage 0.15s infinite;filter:drop-shadow(0 0 3px #ff0000);\">$1</span><style>@keyframes rage{0%{transform:translate(0)}25%{transform:translate(-1px,1px)}50%{transform:translate(1px,-1px)}75%{transform:translate(-1px,-1px)}100%{transform:translate(1px,1px)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR24 · Emoji FX - Warning/Alert

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/23. Exact script follows.

~~~text
{
  "id": "c99da944-843f-4083-ae7e-afe2a1aaf699",
  "scriptName": "Emoji FX - Warning/Alert",
  "findRegex": "/(⚠️|🚨)/g",
  "replaceString": "<span style=\"display:inline-block;animation:alert 0.8s ease-in-out infinite;filter:drop-shadow(0 0 4px #ff8c00);\">$1</span><style>@keyframes alert{0%,100%{opacity:1}50%{opacity:0.5}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR25 · Emoji FX - Music/Sound

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/24. Exact script follows.

~~~text
{
  "id": "0e69bfac-6a46-473d-bf99-f391b256bd56",
  "scriptName": "Emoji FX - Music/Sound",
  "findRegex": "/(🎵|🎶|🎸)/g",
  "replaceString": "<span style=\"display:inline-block;animation:bounce 0.6s ease-in-out infinite alternate;filter:drop-shadow(0 0 3px #9b59b6);\">$1</span><style>@keyframes bounce{0%{transform:translateY(0)}100%{transform:translateY(-3px)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR26 · Emoji FX - Sweat/Nervous

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/25. Exact script follows.

~~~text
{
  "id": "e1572121-d5a9-43ed-89f9-9747723d6bfb",
  "scriptName": "Emoji FX - Sweat/Nervous",
  "findRegex": "/(💦|😰)/g",
  "replaceString": "<span style=\"display:inline-block;animation:drip 1s ease-in infinite;filter:drop-shadow(0 0 2px #87ceeb);\">$1</span>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR27 · Emoji FX - Explosion/Boom

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/26. Exact script follows.

~~~text
{
  "id": "e93381e8-026a-4da5-b833-84bd5c089361",
  "scriptName": "Emoji FX - Explosion/Boom",
  "findRegex": "/(💥|💣)/g",
  "replaceString": "<span style=\"display:inline-block;animation:explode 0.4s ease-out;filter:drop-shadow(0 0 6px #ff4500);\">$1</span><style>@keyframes explode{0%{transform:scale(0.5);opacity:0.5}50%{transform:scale(1.3);opacity:1}100%{transform:scale(1);opacity:1}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR28 · Emoji FX - Crown/Royalty

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/27. Exact script follows.

~~~text
{
  "id": "bcef5025-09b6-4619-85ca-e239f29ffaad",
  "scriptName": "Emoji FX - Crown/Royalty",
  "findRegex": "/(👑|⚜️)/g",
  "replaceString": "<span style=\"display:inline-block;animation:shimmer 2s ease-in-out infinite;filter:drop-shadow(0 0 5px #ffd700);\">$1</span><style>@keyframes shimmer{0%,100%{filter:drop-shadow(0 0 3px #ffd700) brightness(1)}50%{filter:drop-shadow(0 0 8px #ffd700) brightness(1.3)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR29 · Emoji FX - Ghost/Spooky

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/28. Exact script follows.

~~~text
{
  "id": "92efb667-e48d-401c-b3ae-771fa9fd8670",
  "scriptName": "Emoji FX - Ghost/Spooky",
  "findRegex": "/(👻|🎃)/g",
  "replaceString": "<span style=\"display:inline-block;animation:float 2s ease-in-out infinite;filter:drop-shadow(0 0 4px rgba(255,255,255,0.3));\">$1</span><style>@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR30 · Emoji FX - Crying/Tears

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/29. Exact script follows.

~~~text
{
  "id": "01598cc1-7fa1-40ff-8b3e-bb3969106ac1",
  "scriptName": "Emoji FX - Crying/Tears",
  "findRegex": "/(😭|😢|🥺)/g",
  "replaceString": "<span style=\"display:inline-block;animation:tremble 0.5s ease-in-out infinite;filter:drop-shadow(0 0 3px #4169e1);\">$1</span><style>@keyframes tremble{0%,100%{transform:translateY(0)}25%{transform:translateY(-1px)}75%{transform:translateY(1px)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR31 · Emoji FX - Thinking/Brain

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/30. Exact script follows.

~~~text
{
  "id": "d2a9dbd2-68f0-499c-9af9-50ccb642627c",
  "scriptName": "Emoji FX - Thinking/Brain",
  "findRegex": "/(🧠|🤔|💭)/g",
  "replaceString": "<span style=\"display:inline-block;animation:think 2s ease-in-out infinite;filter:drop-shadow(0 0 3px #9b59b6);\">$1</span><style>@keyframes think{0%,100%{transform:scale(1)}30%{transform:scale(1.05)}60%{transform:scale(0.98)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR32 · Emoji FX - Eye/Looking

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/31. Exact script follows.

~~~text
{
  "id": "bd6d465b-da50-422e-9328-48a06e251449",
  "scriptName": "Emoji FX - Eye/Looking",
  "findRegex": "/(👁️|👀|🔍)/g",
  "replaceString": "<span style=\"display:inline-block;animation:scan 2s ease-in-out infinite;filter:drop-shadow(0 0 3px #00ff88);\">$1</span><style>@keyframes scan{0%,100%{transform:translateX(0)}25%{transform:translateX(2px)}75%{transform:translateX(-2px)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR33 · Emoji FX - Dice/Random

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/32. Exact script follows.

~~~text
{
  "id": "7fe68039-ddf1-4d41-ba8c-ffe21d94487b",
  "scriptName": "Emoji FX - Dice/Random",
  "findRegex": "/(🎲|🎰)/g",
  "replaceString": "<span style=\"display:inline-block;animation:tumble 0.6s ease-in-out infinite;filter:drop-shadow(0 0 3px #27ae60);\">$1</span><style>@keyframes tumble{0%{transform:rotate(0deg)}25%{transform:rotate(10deg)}75%{transform:rotate(-10deg)}100%{transform:rotate(0deg)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR34 · Emoji FX - Lock/Key

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/33. Exact script follows.

~~~text
{
  "id": "c5e26c28-76be-4a2c-a89e-3f283ab85d9b",
  "scriptName": "Emoji FX - Lock/Key",
  "findRegex": "/(🔒|🔓|🗝️)/g",
  "replaceString": "<span style=\"display:inline-block;animation:jiggle 0.5s ease-in-out;filter:drop-shadow(0 0 3px #c0c0c0);\">$1</span><style>@keyframes jiggle{0%,100%{transform:rotate(0)}20%{transform:rotate(-3deg)}40%{transform:rotate(3deg)}60%{transform:rotate(-2deg)}80%{transform:rotate(1deg)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR35 · Emoji FX - Poison/Toxic

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/34. Exact script follows.

~~~text
{
  "id": "ff0b3789-85e5-49b3-af74-aa1ba68e50a5",
  "scriptName": "Emoji FX - Poison/Toxic",
  "findRegex": "/(🧪)/g",
  "replaceString": "<span style=\"display:inline-block;animation:toxic 1.5s ease-in-out infinite;filter:drop-shadow(0 0 4px #00ff00);\">$1</span><style>@keyframes toxic{0%,100%{filter:drop-shadow(0 0 3px #00ff00) hue-rotate(0deg)}50%{filter:drop-shadow(0 0 6px #7fff00) hue-rotate(30deg)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR36 · Emoji FX - Moon/Night

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/35. Exact script follows.

~~~text
{
  "id": "5626bc2e-7ba2-4ce7-8303-58b1b2299136",
  "scriptName": "Emoji FX - Moon/Night",
  "findRegex": "/(🌙|🌑|🌕)/g",
  "replaceString": "<span style=\"display:inline-block;animation:moonrise 3s ease-in-out infinite;filter:drop-shadow(0 0 6px rgba(255,255,200,0.4));\">$1</span><style>@keyframes moonrise{0%,100%{filter:drop-shadow(0 0 4px rgba(255,255,200,0.3)) brightness(0.9)}50%{filter:drop-shadow(0 0 10px rgba(255,255,200,0.6)) brightness(1.1)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR37 · Emoji FX - Sun/Bright

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/36. Exact script follows.

~~~text
{
  "id": "85e55117-8ffc-410a-b560-f413afae7274",
  "scriptName": "Emoji FX - Sun/Bright",
  "findRegex": "/(☀️|🌞|🌅)/g",
  "replaceString": "<span style=\"display:inline-block;animation:radiate 2s ease-in-out infinite;filter:drop-shadow(0 0 6px #ffa500);\">$1</span><style>@keyframes radiate{0%,100%{transform:scale(1);filter:drop-shadow(0 0 4px #ffa500)}50%{transform:scale(1.08);filter:drop-shadow(0 0 10px #ffcc00)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR38 · Emoji FX - Shield/Defense

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/37. Exact script follows.

~~~text
{
  "id": "6a1331da-2d71-4ec0-87e5-7e81b48e24f8",
  "scriptName": "Emoji FX - Shield/Defense",
  "findRegex": "/(🛡️|🔰)/g",
  "replaceString": "<span style=\"display:inline-block;animation:fortify 1s ease-in-out;filter:drop-shadow(0 0 4px #4a90d9);\">$1</span><style>@keyframes fortify{0%{transform:scale(0.9);opacity:0.7}50%{transform:scale(1.1);opacity:1}100%{transform:scale(1)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR39 · Emoji FX - Scroll/Magic Item

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/38. Exact script follows.

~~~text
{
  "id": "b5ca5c4f-209f-42b4-82b7-46ac00f2e0a7",
  "scriptName": "Emoji FX - Scroll/Magic Item",
  "findRegex": "/(📜|📖|📕)/g",
  "replaceString": "<span style=\"display:inline-block;animation:unfurl 1.5s ease-in-out;filter:drop-shadow(0 0 3px #daa520);\">$1</span><style>@keyframes unfurl{0%{transform:scaleX(0.8);opacity:0.6}100%{transform:scaleX(1);opacity:1}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR40 · Emoji FX - Smoke/Mist

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/39. Exact script follows.

~~~text
{
  "id": "4052cc5b-a0a8-4f9e-b2da-dec7e8f4149e",
  "scriptName": "Emoji FX - Smoke/Mist",
  "findRegex": "/(🌫️|💨)/g",
  "replaceString": "<span style=\"display:inline-block;animation:drift 3s ease-in-out infinite;opacity:0.85;\">$1</span><style>@keyframes drift{0%,100%{transform:translateX(0);opacity:0.85}50%{transform:translateX(3px);opacity:0.6}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR41 · Emoji FX - Gem/Crystal

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/40. Exact script follows.

~~~text
{
  "id": "a8767bcc-7f2d-4e3a-9524-6ba31fcd1624",
  "scriptName": "Emoji FX - Gem/Crystal",
  "findRegex": "/(💎|💍)/g",
  "replaceString": "<span style=\"display:inline-block;animation:gleam 2s ease-in-out infinite;filter:drop-shadow(0 0 5px #00ffff);\">$1</span><style>@keyframes gleam{0%,100%{filter:drop-shadow(0 0 3px #00ffff) brightness(1)}33%{filter:drop-shadow(0 0 8px #ff69b4) brightness(1.2)}66%{filter:drop-shadow(0 0 6px #ffd700) brightness(1.1)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR42 · Emoji FX - Chains/Bondage

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/41. Exact script follows.

~~~text
{
  "id": "b94d51f9-696f-431f-9f32-44d3f3495704",
  "scriptName": "Emoji FX - Chains/Bondage",
  "findRegex": "/(⛓️|🔗)/g",
  "replaceString": "<span style=\"display:inline-block;animation:rattle 0.3s ease-in-out infinite alternate;filter:drop-shadow(0 0 2px #808080);\">$1</span><style>@keyframes rattle{0%{transform:rotate(-2deg)}100%{transform:rotate(2deg)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR43 · Emoji FX - Trophy/Victory

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/42. Exact script follows.

~~~text
{
  "id": "84defeb9-a193-4d4c-8dea-5c8e5163d302",
  "scriptName": "Emoji FX - Trophy/Victory",
  "findRegex": "/(🏆|🥇|🎖️)/g",
  "replaceString": "<span style=\"display:inline-block;animation:glory 1.5s ease-in-out infinite;filter:drop-shadow(0 0 6px #ffd700);\">$1</span><style>@keyframes glory{0%,100%{transform:scale(1) rotate(0deg);filter:drop-shadow(0 0 4px #ffd700)}50%{transform:scale(1.1) rotate(3deg);filter:drop-shadow(0 0 10px #ffd700)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR44 · Emoji FX - Flower/Nature

Transforms matched emoji into animated styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/43. Exact script follows.

~~~text
{
  "id": "e08f6712-faca-4c93-b064-73c15af2d451",
  "scriptName": "Emoji FX - Flower/Nature",
  "findRegex": "/(🌸|🌺|🌹|🌷)/g",
  "replaceString": "<span style=\"display:inline-block;animation:bloom 2s ease-in-out infinite;filter:drop-shadow(0 0 3px #ff69b4);\">$1</span><style>@keyframes bloom{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}</style>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR45 · Atelier Dice · 01 structured roll cards (display only)

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/44. Exact script follows.

~~~text
{
  "id": "728871ce-4ad9-4b36-ae29-d50177219330",
  "scriptName": "Atelier Dice · 01 structured roll cards (display only)",
  "findRegex": "/(?<ndPrefix>(?:(?=(?<ndToken>(?:(?:^(?:(?: {4}|\\t)[^\\r\\n]*(?:\\r?\\n|$))+)|(?:^[ \\t]{0,3}(?:>[ \\t]?)*(?<ndFENCE>`{3,}|~{3,})[^\\r\\n]*(?:\\r?\\n[\\s\\S]*?^[ \\t]{0,3}(?:>[ \\t]?)*\\k<ndFENCE>[`~]*[ \\t]*(?=\\r?$)|[\\s\\S]*))|(?:^[ \\t]*===[ \\t]*NEMO_(?<ndKIND>WORKBENCH|EXACT_REVIEW)_BEGIN[ \\t]*===[\\s\\S]*?(?:^[ \\t]*===[ \\t]*NEMO_\\k<ndKIND>_END[ \\t]*===[^\\r\\n]*|(?![\\s\\S])))|(?:<(?<ndRAW>nemo-roll|pre|code|script|style|textarea|title|think|thinking|plan|planning|nemo-interiority|nemo-pad|nemo-offscreen|mental_state|nemo-mp-state|nemo-mp-retain|vexchat|vexnote|nemo_runtime|blockquote|st-tracker(?:-[\\w-]+)?)\\b[^>]*>[\\s\\S]*?(?:<\\/\\k<ndRAW>\\s*>|(?![\\s\\S])))|(?:^[ \\t]{0,3}>[^\\r\\n]*(?:\\r?\\n|$))|(?:<!--(?:[\\s\\S]*?-->|[\\s\\S]*))|(?:<(?:[^<>\"\\x27]|\"[^\"]*\"|\\x27[^\\x27]*\\x27)*>)|(?:(?<!`)(?<ndTICKS>`+)(?!`)[\\s\\S]*?(?<!`)\\k<ndTICKS>(?!`))|(?:\\\\[\\s\\S])|[\\s\\S])))\\k<ndToken>)*?)(?:<nemo-roll system=\"(?<ndSystem>d100|d20|custom)\"(?: slot=\"(?<ndSlot>User|Primary NPC|Flex)\")?>(?:[ \\t\\r\\n]|<br\\s*\\/?>|<\\/?p>)*<check>[ \\t]*(?<ndCheck>[^<>{}\\r\\n]{1,160})[ \\t]*<\\/check>(?:[ \\t\\r\\n]|<br\\s*\\/?>|<\\/?p>)*<math>[ \\t]*(?<ndMath>[^<>{}\\r\\n]{1,500})[ \\t]*<\\/math>(?:[ \\t\\r\\n]|<br\\s*\\/?>|<\\/?p>)*<total>[ \\t]*(?<ndTotal>[+\\-−]?\\d{1,6})[ \\t]*<\\/total>(?:[ \\t\\r\\n]|<br\\s*\\/?>|<\\/?p>)*<outcome>[ \\t]*(?<ndOutcome>Critical Success|Strong Success|Success|Mixed Result|Failure|Strong Failure|Critical Failure|Recorded Result)[ \\t]*<\\/outcome>(?:[ \\t\\r\\n]|<br\\s*\\/?>|<\\/?p>)*<impact>[ \\t]*(?<ndImpact>[^<>{}\\r\\n]{1,500})[ \\t]*<\\/impact>(?:[ \\t\\r\\n]|<br\\s*\\/?>|<\\/?p>)*<source>[ \\t]*(?<ndSource>ST macro|Supplied result|Model-simulated|Mixed sources)[ \\t]*<\\/source>(?:[ \\t\\r\\n]|<br\\s*\\/?>|<\\/?p>)*<\\/nemo-roll>|(?![\\s\\S]))/gimu",
  "replaceString": "$<ndPrefix><!--NEMO_DICE_CARD_BEGIN_f83d1c9e--><section class=\"nemo-dice-card\" data-system=\"$<ndSystem>\" data-outcome=\"$<ndOutcome>\" aria-label=\"Dice resolution\"><div class=\"nd-head\"><div><div class=\"nd-eyebrow\"><span class=\"nd-die\" aria-hidden=\"true\">⚄</span> Resolution</div><div class=\"nd-check\">$<ndCheck></div></div><div class=\"nd-scorebox\"><span class=\"nd-score-label\">TOTAL</span><strong class=\"nd-score\">$<ndTotal></strong></div></div><div class=\"nd-outcome-row\"><span class=\"nd-outcome\">$<ndOutcome></span><span class=\"nd-slot\">$<ndSlot></span><span class=\"nd-system\">$<ndSystem></span></div><div class=\"nd-impact\"><span class=\"nd-impact-label\">Influence</span>$<ndImpact></div><details class=\"nd-details\"><summary>Calculation &amp; source</summary><div class=\"nd-math\">$<ndMath></div><div class=\"nd-source\">$<ndSource></div></details></section><!--NEMO_DICE_CARD_END_f83d1c9e-->",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR46 · Atelier Dice · 02 empty scan cleanup (display only)

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/45. Exact script follows.

~~~text
{
  "id": "8dbf0dad-1a22-43ea-9a5e-4a8e9d617631",
  "scriptName": "Atelier Dice · 02 empty scan cleanup (display only)",
  "findRegex": "/<!\\-\\-NEMO_DICE_CARD_BEGIN_f83d1c9e\\-\\-><section class=\"nemo-dice-card\" data-system=\"[^\"]*\" data-outcome=\"\"[^>]*>(?:(?!<!\\-\\-NEMO_DICE_CARD_END_f83d1c9e\\-\\->)[\\s\\S])*<!\\-\\-NEMO_DICE_CARD_END_f83d1c9e\\-\\->/g",
  "replaceString": "",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### NR47 · Atelier Dice · 03 shared stylesheet (display only)

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — True.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Atelier_v3.3_updated-v9.json /extensions/regex_scripts/46. Exact script follows.

~~~text
{
  "id": "e8e3a913-c34e-45dd-8809-07bbaf00e23c",
  "scriptName": "Atelier Dice · 03 shared stylesheet (display only)",
  "findRegex": "/^(?![\\s\\S]*<!\\-\\-NEMO_DICE_STYLE_f83d1c9e\\-\\->)(?=[\\s\\S]*<!\\-\\-NEMO_DICE_CARD_BEGIN_f83d1c9e\\-\\-><section class=\"nemo-dice-card\" data-system=\"(?:d100|d20|custom|legacy)\" data-outcome=\"(?:Critical Success|Strong Success|Success|Mixed Result|Failure|Strong Failure|Critical Failure|Recorded Result)\")/i",
  "replaceString": "<!--NEMO_DICE_STYLE_f83d1c9e--><style>.nemo-dice-card{--nd-accent:#ae8bd5;--nd-line:color-mix(in srgb,var(--nd-accent) 35%,transparent);box-sizing:border-box;max-width:680px;width:100%;margin:16px 0;border:1px solid var(--nd-line);border-left:3px solid var(--nd-accent);border-radius:12px;background:linear-gradient(120deg,color-mix(in srgb,var(--nd-accent) 9%,transparent),transparent 65%),var(--SmartThemeBlurTintColor,#1c1b24);color:var(--SmartThemeBodyColor,#eeeaf5);font-family:inherit;font-size:14px;line-height:1.5;overflow:hidden;box-shadow:0 6px 20px #00000012;text-shadow:none}\n.nemo-dice-card,.nemo-dice-card *{box-sizing:border-box}.nemo-dice-card p{margin:0}.nemo-dice-card .nd-head{display:grid;grid-template-columns:1fr auto;gap:16px;padding:17px 19px 12px}.nemo-dice-card .nd-eyebrow{display:flex;align-items:center;gap:7px;font:600 10px/1.3 ui-sans-serif,system-ui,sans-serif;letter-spacing:.15em;text-transform:uppercase;opacity:.65;margin-bottom:7px}.nemo-dice-card .nd-die{font-size:16px;line-height:1;letter-spacing:0;color:var(--nd-accent);opacity:1}.nemo-dice-card .nd-check{font-size:15px;font-weight:600;line-height:1.4;overflow-wrap:anywhere}.nemo-dice-card .nd-scorebox{text-align:right;min-width:54px;align-self:start}.nemo-dice-card .nd-score-label{display:block;font:600 9px/1.2 ui-sans-serif,system-ui,sans-serif;letter-spacing:.15em;opacity:.55;margin-bottom:2px}.nemo-dice-card .nd-score{display:block;color:var(--nd-accent);font:500 40px/1 ui-serif,Georgia,serif;font-variant-numeric:tabular-nums;letter-spacing:-.04em}.nemo-dice-card .nd-outcome-row{display:flex;flex-wrap:wrap;gap:7px;align-items:center;padding:0 19px 13px}.nemo-dice-card .nd-outcome{display:inline-block;border:1px solid var(--nd-line);border-radius:5px;padding:3px 8px;background:color-mix(in srgb,var(--nd-accent) 10%,transparent);color:var(--nd-accent);font:650 11px/1.3 ui-sans-serif,system-ui,sans-serif;letter-spacing:.025em}.nemo-dice-card .nd-system{font:600 10px/1.3 ui-sans-serif,system-ui,sans-serif;letter-spacing:.09em;text-transform:uppercase;opacity:.5}.nemo-dice-card .nd-impact{margin:0 19px 14px;padding-top:12px;border-top:1px solid color-mix(in srgb,currentColor 11%,transparent);font-size:13px;line-height:1.55;overflow-wrap:anywhere}.nemo-dice-card .nd-impact-label{display:block;color:var(--nd-accent);font:650 9px/1.4 ui-sans-serif,system-ui,sans-serif;letter-spacing:.13em;text-transform:uppercase;margin-bottom:4px}.nemo-dice-card details.nd-details{display:block;padding:0 19px 14px;margin:0;border:0;background:none}.nemo-dice-card .nd-details summary{display:list-item;cursor:pointer;list-style:disclosure-closed;font:500 11px/1.4 ui-sans-serif,system-ui,sans-serif;opacity:.65;user-select:none;padding:2px 0}.nemo-dice-card .nd-details[open] summary{list-style:disclosure-open;margin-bottom:9px}.nemo-dice-card .nd-details summary:hover{opacity:1}.nemo-dice-card .nd-details summary:focus-visible{outline:2px solid var(--nd-accent);outline-offset:4px;border-radius:2px}.nemo-dice-card .nd-math{padding:10px 12px;border:1px solid color-mix(in srgb,currentColor 10%,transparent);border-radius:6px;background:#0000000b;font:12px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;white-space:normal;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}.nemo-dice-card .nd-source{font:10px/1.5 ui-sans-serif,system-ui,sans-serif;opacity:.55;margin-top:7px}.nemo-dice-card[data-outcome=\"Critical Success\" i]{--nd-accent:#d7b365}.nemo-dice-card[data-outcome=\"Strong Success\" i]{--nd-accent:#7abda0}.nemo-dice-card[data-outcome=\"Success\" i]{--nd-accent:#82b69e}.nemo-dice-card[data-outcome=\"Mixed Result\" i]{--nd-accent:#c9a078}.nemo-dice-card[data-outcome=\"Failure\" i]{--nd-accent:#c98e96}.nemo-dice-card[data-outcome=\"Strong Failure\" i]{--nd-accent:#dc808b}.nemo-dice-card[data-outcome=\"Critical Failure\" i]{--nd-accent:#e27082}.nemo-dice-card[data-outcome=\"Recorded Result\" i]{--nd-accent:#8baed4}\n@media(max-width:480px){.nemo-dice-card .nd-head{padding:14px 14px 10px;gap:10px}.nemo-dice-card .nd-check{font-size:14px}.nemo-dice-card .nd-score{font-size:35px}.nemo-dice-card .nd-outcome-row{padding:0 14px 11px}.nemo-dice-card .nd-impact{margin:0 14px 12px}.nemo-dice-card details.nd-details{padding:0 14px 12px}}\n.nemo-dice-card .nd-slot{display:inline-block;padding:3px 7px;border:1px solid color-mix(in srgb,currentColor 18%,transparent);border-radius:5px;font:600 10px/1.3 ui-sans-serif,system-ui,sans-serif;letter-spacing:.025em;opacity:.85}.nemo-dice-card .nd-slot:empty{display:none}</style>\n",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": true,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR01 · Gem Filter Bypass 

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display', 'prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/0. Exact script follows.

~~~text
{
  "id": "821434b6-a514-4782-aad0-4d9c64177ad1",
  "scriptName": "Gem Filter Bypass ",
  "findRegex": "/\\$\\$/g",
  "replaceString": " ",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": true,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR02 · FF5 Delete - Untagged Thoughts

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2, 1]. Targets — ['prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/1. Exact script follows.

~~~text
{
  "id": "533cabce-8e08-4df5-ba60-b96c1d77e17c",
  "scriptName": "FF5 Delete - Untagged Thoughts",
  "findRegex": "/^\\s{0,20}([^<\\[\\s][\\s\\S]{0,30000}?)(?:\\n\\s{0,8}[-—_*]{3,}\\s{0,8}\\n|\\n{1,10})(\\[\\s{0,8}[^\\]\\n]{0,30}\\bTime\\b)/gi",
  "replaceString": "$2",
  "trimStrings": [],
  "placement": [
    2,
    1
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR03 · FF5 Catch - Untagged Thoughts

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/2. Exact script follows.

~~~text
{
  "id": "4c57f2a0-9675-4033-ba22-519c8133c3b3",
  "scriptName": "FF5 Catch - Untagged Thoughts",
  "findRegex": "/^\\s{0,20}([^<\\[\\s][\\s\\S]{0,30000}?)(?:\\n\\s{0,8}[-—_*]{3,}\\s{0,8}\\n|\\n{1,10})(\\[\\s{0,8}[^\\]\\n]{0,30}\\bTime\\b)/gi",
  "replaceString": "<details style=\"background: rgba(147, 51, 234, 0.08); border: 1px solid rgba(147, 51, 234, 0.3); border-left: 4px solid #a855f7; border-radius: 8px; margin: 10px 0; padding: 10px 14px; font-size: 0.92em;\"><summary style=\"cursor: pointer; font-weight: bold; color: #c084fc; user-select: none;\">💭 Thoughts</summary>\n\n$1\n</details>\n\n$2",
  "trimStrings": [
    ""
  ],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR04 · FF5 UI - Collapse Detail Spacing

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/3. Exact script follows.

~~~text
{
  "id": "34f35b94-fd1d-4a7d-8343-c1b238d80e02",
  "scriptName": "FF5 UI - Collapse Detail Spacing",
  "findRegex": "/<\\/details>(?:\\s|<br>|<br\\/>|<br \\/>|<p>|<p\\/>|<p \\/>|<\\/p>)+<details/gi",
  "replaceString": "</details><details",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR05 · FF5 - Context Saver (Universal)

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['prompt']. Depth limits — 2 to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/4. Exact script follows.

~~~text
{
  "id": "51b050ea-a184-4853-939e-8d6a0c545b61",
  "scriptName": "FF5 - Context Saver (Universal)",
  "findRegex": "/(?:<!--\\s{0,8}GFX_START\\s{0,8}-->|<internal_states>)[\\s\\S]{0,50000}?(?:<!--\\s{0,8}GFX_END\\s{0,8}-->|<\\/internal_states>|$)/gi",
  "replaceString": "",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": 2,
  "maxDepth": null
}
~~~

### FR06 · FF5 Repair - Summary Auto-Close

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/5. Exact script follows.

~~~text
{
  "id": "df16cd5c-a39e-4fc7-aea3-a2112a5477da",
  "scriptName": "FF5 Repair - Summary Auto-Close",
  "findRegex": "/<summary>([^<\\n\\r]{1,100})\\n(?!\\s{0,8}<\\/summary>)/gi",
  "replaceString": "<summary>$1</summary>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR07 · FF5 Repair - GFX Trailing Unfence

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/6. Exact script follows.

~~~text
{
  "id": "10f92b06-5366-4f1d-a18b-47fa7a051fc5",
  "scriptName": "FF5 Repair - GFX Trailing Unfence",
  "findRegex": "/(<!--\\s{0,8}GFX_END\\s{0,8}-->|<\\/internal_states>|<\\/details>)\\s{0,8}\\n?\\s{0,8}```/gi",
  "replaceString": "$1",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR08 · FF5 Repair - GFX Unfence

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/7. Exact script follows.

~~~text
{
  "id": "5fe8c768-134c-4469-af10-4e4593457d62",
  "scriptName": "FF5 Repair - GFX Unfence",
  "findRegex": "/```(?:html|xml|markdown)?\\s{0,8}\\n?\\s{0,8}(<!--\\s{0,8}GFX_START\\s{0,8}-->|<internal_states>|<details>)/gi",
  "replaceString": "$1",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR09 · Tremble Dialogue Regex

Transforms tone-tagged dialogue into styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/8. Exact script follows.

~~~text
{
  "id": "847075fc-7290-4c0f-a809-90239208a98e",
  "scriptName": "Tremble Dialogue Regex",
  "findRegex": "/<\\s{0,8}(?:color\\s{0,8}:\\s{0,8})?(cyan|pink|teal|orange|gold|violet|salmon|orchid|yellow|plum)[^>]{0,120}\\btremble\\b[^>]{0,120}>([“\"][^”\"]{1,2000}?[”\"])(?:\\s{0,8}<\\s{0,8}\\/\\s{0,8}[^<>\\n\\r]{0,40}>|\\s{0,8}<\\s{0,8}\\/\\s{0,8}[a-zA-Z0-9_-]{0,24}:|\\s{0,8}(?:\\1|tremble)>)?/gi",
  "replaceString": "<span style=\"color:$1;letter-spacing:1.5px;opacity:0.85;font-style:italic;\">$2</span>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR10 · Measured Dialogue Regex

Transforms tone-tagged dialogue into styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/9. Exact script follows.

~~~text
{
  "id": "b3008048-2646-4cf9-90a3-1c533cfd3fcc",
  "scriptName": "Measured Dialogue Regex",
  "findRegex": "/<\\s{0,8}(?:color\\s{0,8}:\\s{0,8})?(cyan|pink|teal|orange|gold|violet|salmon|orchid|yellow|plum)[^>]{0,120}\\bmeasured\\b[^>]{0,120}>([“\"][^”\"]{1,2000}?[”\"])(?:\\s{0,8}<\\s{0,8}\\/\\s{0,8}[^<>\\n\\r]{0,40}>|\\s{0,8}<\\s{0,8}\\/\\s{0,8}[a-zA-Z0-9_-]{0,24}:|\\s{0,8}(?:\\1|measured)>)?/gi",
  "replaceString": "<span style=\"color:$1;font-weight:bold;letter-spacing:0.8px;text-shadow:0 0 3px #000, 1px 1px 2px #000;\">$2</span>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR11 · Whisper Dialogue Regex

Transforms tone-tagged dialogue into styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/10. Exact script follows.

~~~text
{
  "id": "fa5a6eaf-d262-4b00-b9d4-4a06280763c1",
  "scriptName": "Whisper Dialogue Regex",
  "findRegex": "/<\\s{0,8}(?:color\\s{0,8}:\\s{0,8})?(cyan|pink|teal|orange|gold|violet|salmon|orchid|yellow|plum)[^>]{0,120}\\bwhisper\\b[^>]{0,120}>([“\"][^”\"]{1,2000}?[”\"])(?:\\s{0,8}<\\s{0,8}\\/\\s{0,8}[^<>\\n\\r]{0,40}>|\\s{0,8}<\\s{0,8}\\/\\s{0,8}[a-zA-Z0-9_-]{0,24}:|\\s{0,8}(?:\\1|whisper)>)?/gi",
  "replaceString": "<span style=\"color:$1;font-size:0.85em;opacity:0.75;font-style:italic;\">$2</span>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR12 · Shout Dialogue Regex

Transforms tone-tagged dialogue into styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/11. Exact script follows.

~~~text
{
  "id": "f526816e-1242-476b-9ffc-466af5563ece",
  "scriptName": "Shout Dialogue Regex",
  "findRegex": "/<\\s{0,8}(?:color\\s{0,8}:\\s{0,8})?(cyan|pink|teal|orange|gold|violet|salmon|orchid|yellow|plum)[^>]{0,120}\\bshout\\b[^>]{0,120}>([“\"][^”\"]{1,2000}?[”\"])(?:\\s{0,8}<\\s{0,8}\\/\\s{0,8}[^<>\\n\\r]{0,40}>|\\s{0,8}<\\s{0,8}\\/\\s{0,8}[a-zA-Z0-9_-]{0,24}:|\\s{0,8}(?:\\1|shout)>)?/gi",
  "replaceString": "<span style=\"color:$1;font-size:1.15em;font-weight:900;text-shadow:0 0 6px $1;\">$2</span>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR13 · FF5 - Universal Dialogue Colorizer

Transforms tone-tagged dialogue into styled spans.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/12. Exact script follows.

~~~text
{
  "id": "dc2817e6-9e08-4f1e-a3a1-e85907310a77",
  "scriptName": "FF5 - Universal Dialogue Colorizer",
  "findRegex": "/<\\s{0,8}(?:color\\s{0,8}:\\s{0,8})?(cyan|pink|teal|orange|gold|violet|salmon|orchid|yellow|plum)\\s{0,8}>([“\"][^”\"]{1,2000}?[”\"])(?:\\s{0,8}<\\s{0,8}\\/\\s{0,8}[^<>\\n\\r]{0,40}>|\\s{0,8}<\\s{0,8}\\/\\s{0,8}[a-zA-Z0-9_-]{0,24}:|\\s{0,8}\\1>)?/gi",
  "replaceString": "<span style=\"color:$1;\">$2</span>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR14 · Hapuppy Delete Thoughts

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2, 1]. Targets — ['prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/13. Exact script follows.

~~~text
{
  "id": "b308bdea-89c1-42aa-93df-db96017ce0b0",
  "scriptName": "Hapuppy Delete Thoughts",
  "findRegex": "/(?:<\\s{0,8}(?:think|thinking|thought|thoughts|reasoning|internal_monologue|internal\\s+monologue)\\b[^>]{0,120}>[\\s\\S]{0,20000}?<\\s{0,8}\\/\\s{0,8}(?:think|thinking|thought|thoughts|reasoning|internal_monologue|internal\\s+monologue)[^>]{0,120}>|###\\s{0,8}(?:Internal Monologue|Reasoning|Thoughts?|Thinking)\\s{0,8}[\\s\\S]{0,20000}?###\\s{0,8}(?:Response|Output|Narrative|Final Answer)\\s{0,8})/gi",
  "replaceString": "",
  "trimStrings": [],
  "placement": [
    2,
    1
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR15 · Hapuppy Hide Thoughts

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/14. Exact script follows.

~~~text
{
  "id": "8dd9a5b1-b175-406c-81b6-dfb003f12304",
  "scriptName": "Hapuppy Hide Thoughts",
  "findRegex": "/(?:<\\s{0,8}(think|thinking|thought|thoughts|reasoning|internal_monologue|internal\\s+monologue)\\b[^>]{0,120}>([\\s\\S]{0,20000}?)<\\s{0,8}\\/\\s{0,8}\\1[^>]{0,120}>|###\\s{0,8}(?:Internal Monologue|Reasoning|Thoughts?|Thinking)\\s{0,8}\\n?([\\s\\S]{0,20000}?)###\\s{0,8}(?:Response|Output|Narrative|Final Answer)\\s{0,8})/gi",
  "replaceString": "<details style=\"background: rgba(147, 51, 234, 0.08); border: 1px solid rgba(147, 51, 234, 0.3); border-left: 4px solid #a855f7; border-radius: 8px; margin: 10px 0; padding: 10px 14px; font-size: 0.92em;\"><summary style=\"cursor: pointer; font-weight: bold; color: #c084fc; user-select: none;\">💭 Thoughts</summary>\n\n$2$3\n</details>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR16 · FF5 UI - Stack Bullets

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/15. Exact script follows.

~~~text
{
  "id": "c4a28d5a-2726-4ee2-b5c3-cadcea2ca0fc",
  "scriptName": "FF5 UI - Stack Bullets",
  "findRegex": "/\\n[ \\t]{0,8}[-•*][ \\t]{0,8}<b>/g",
  "replaceString": "<br>- <b>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR17 · FF5 UI - Menu Master

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/16. Exact script follows.

~~~text
{
  "id": "f2a75741-61c3-426c-921c-aafe3459d59a",
  "scriptName": "FF5 UI - Menu Master",
  "findRegex": "/<details>\\s{0,8}<summary>([^<]{0,200}?)(INTERNAL STATES)([^<]{0,200}?)<\\/summary>/gi",
  "replaceString": "<details style=\"background:rgba(20,20,30,0.4);border-radius:6px;margin:2px 0;\"><summary style=\"background:linear-gradient(90deg, #313244, #1e1e2e);padding:10px 12px;font-weight:bold;color:#cdd6f4;cursor:pointer;text-transform:uppercase;letter-spacing:1px;list-style:none;border-bottom:2px solid #89b4fa;border-radius:6px 6px 0 0;\">$1$2$3</summary>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR18 · FF5 UI - Menu Purple

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/17. Exact script follows.

~~~text
{
  "id": "d37a73e7-cc34-4ad4-a593-4c084b96a1bb",
  "scriptName": "FF5 UI - Menu Purple",
  "findRegex": "/<details>\\s{0,8}<summary>([^<]{0,200}?)(QUESTS|CHEKHOV'S GUN|CHEKHOV SEEDS|INTERNAL THOUGHTS|INV & SKILLS|INVENTORY & STATUS|GM NOTEBOOK|GM'S NOTEBOOK)([^<]{0,200}?)<\\/summary>([\\s\\S]{0,20000}?)<\\/details>/gi",
  "replaceString": "<details style=\"background:rgba(203,166,247,0.05);border:1px solid rgba(203,166,247,0.2);border-left:4px solid #cba6f7;margin:2px 0;border-radius:4px;\"><summary style=\"background:linear-gradient(90deg, rgba(203,166,247,0.25), transparent);padding:8px 12px;font-weight:bold;color:#cba6f7;cursor:pointer;text-transform:uppercase;letter-spacing:0.5px;list-style:none;\">$1$2$3</summary><div style=\"padding:8px 12px;\">$4</div></details>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR19 · FF5 UI - Menu Teal

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/18. Exact script follows.

~~~text
{
  "id": "d3e1e521-51a6-48f4-964a-01046ce28bf1",
  "scriptName": "FF5 UI - Menu Teal",
  "findRegex": "/<details>\\s{0,8}<summary>([^<]{0,200}?)(NPC AGENDAS|NPC LOCATIONS|FACTIONS|BONDS|BOND TRACKER)([^<]{0,200}?)<\\/summary>([\\s\\S]{0,20000}?)<\\/details>/gi",
  "replaceString": "<details style=\"background:rgba(148,226,213,0.05);border:1px solid rgba(148,226,213,0.2);border-left:4px solid #94e2d5;margin:2px 0;border-radius:4px;\"><summary style=\"background:linear-gradient(90deg, rgba(148,226,213,0.25), transparent);padding:8px 12px;font-weight:bold;color:#94e2d5;cursor:pointer;text-transform:uppercase;letter-spacing:0.5px;list-style:none;\">$1$2$3</summary><ul style=\"margin:0;padding-left:15px;\">$4</ul></details>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR20 · FF5 UI - Menu Orange

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/19. Exact script follows.

~~~text
{
  "id": "d773ff79-d8c0-4119-9ada-1d0fe554b5c1",
  "scriptName": "FF5 UI - Menu Orange",
  "findRegex": "/<details>\\s{0,8}<summary>([^<]{0,200}?)(PLOT MOMENTUM|DND TASK SIM|WORLD SIM|PHYSICS, ENGINE & WORLD)([^<]{0,200}?)<\\/summary>([\\s\\S]{0,20000}?)<\\/details>/gi",
  "replaceString": "<details style=\"background:rgba(250,179,135,0.05);border:1px solid rgba(250,179,135,0.2);border-left:4px solid #fab387;margin:2px 0;border-radius:4px;\"><summary style=\"background:linear-gradient(90deg, rgba(250,179,135,0.25), transparent);padding:8px 12px;font-weight:bold;color:#fab387;cursor:pointer;text-transform:uppercase;letter-spacing:0.5px;list-style:none;\">$1$2$3</summary><ul style=\"margin:0;padding-left:15px;\">$4</ul></details>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR21 · FF5 UI - Highlights

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/20. Exact script follows.

~~~text
{
  "id": "76f9f3bc-85f0-45ee-9195-337c781b825d",
  "scriptName": "FF5 UI - Highlights",
  "findRegex": "/-[ \\t]{0,8}<b[^>]{0,120}?>(.{0,400}?)<\\/b>(?![ \\t]{0,8}↔)/g",
  "replaceString": "- <b style=\"color:#f9e2af;font-weight:600;text-shadow:0 0 2px rgba(249,226,175,0.2);\">$1</b>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR22 · FF5 UI - GM Notebook Highlights

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/21. Exact script follows.

~~~text
{
  "id": "0cf259af-0585-4a87-933e-359c487b80a2",
  "scriptName": "FF5 UI - GM Notebook Highlights",
  "findRegex": "/-[ \\t]{0,8}\\[([RTD])\\]/g",
  "replaceString": "- <b style=\"color:#f9e2af;font-weight:600;text-shadow:0 0 2px rgba(249,226,175,0.2);\">[$1]</b>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

### FR23 · FF5 - Relationship Bars (Positive)

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — 0 to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/22. Exact script follows.

~~~text
{
  "id": "009450ae-fbb3-4d13-aa6e-25d031c1990e",
  "scriptName": "FF5 - Relationship Bars (Positive)",
  "findRegex": "/-?[ \\t]{0,8}(?:<b[^>]{0,120}>)?\\s{0,8}([^<|↔\\n]{1,80}?)\\s{0,8}(?:<\\/b>)?\\s{0,8}↔\\s{0,8}(?:<b[^>]{0,120}>)?\\s{0,8}([^<|\\n]{1,80}?)\\s{0,8}(?:<\\/b>)?\\s{0,8}\\|\\s{0,8}BOND:\\s{0,8}(\\+?)(\\d{1,6})\\s{0,8}\\|\\s{0,8}SPARKS?:\\s{0,8}(\\d{1,6})\\s{0,8}\\|\\s{0,8}GRUDGE:\\s{0,8}(\\d{1,6})/gi",
  "replaceString": "<div style=\"background:rgba(24,24,37,0.8);border:1px solid #45475a;border-radius:6px;padding:15px;margin-bottom:12px;box-shadow:0 4px 10px rgba(0,0,0,0.3);\"><div style=\"text-align:center;font-size:1.1em;font-weight:bold;color:#cdd6f4;margin-bottom:12px;text-transform:uppercase;letter-spacing:1px;\">$1 <span style=\"color:#74c7ec;margin:0 8px;\">⟷</span> $2</div><div style=\"display:flex;flex-direction:column;gap:12px;\"><div style=\"display:flex;align-items:center;gap:12px;\"><span style=\"width:80px;font-weight:bold;font-size:0.85em;text-align:right;color:#a6e3a1;text-shadow:1px 1px 2px #000;\">BOND: $3$4</span><div style=\"flex-grow:1;height:14px;background:rgba(0,0,0,0.6);border-radius:7px;box-shadow:inset 0 1px 4px rgba(0,0,0,0.8);border:1px solid #313244;\"><div style=\"height:100%;border-radius:7px;background:linear-gradient(90deg,#94e2d5,#a6e3a1);box-shadow:0 0 8px rgba(166,227,161,0.5);width:min(calc($4% / 0.2), 100%);\"></div></div></div><div style=\"display:flex;align-items:center;gap:12px;\"><span style=\"width:80px;font-weight:bold;font-size:0.85em;text-align:right;color:#f5c2e7;text-shadow:1px 1px 2px #000;\">SPARKS: $5</span><div style=\"flex-grow:1;height:14px;background:rgba(0,0,0,0.6);border-radius:7px;box-shadow:inset 0 1px 4px rgba(0,0,0,0.8);border:1px solid #313244;\"><div style=\"height:100%;border-radius:7px;background:linear-gradient(90deg,#cba6f7,#f5c2e7);box-shadow:0 0 8px rgba(245,194,231,0.5);width:min(calc($5% / 0.15), 100%);\"></div></div></div><div style=\"display:flex;align-items:center;gap:12px;\"><span style=\"width:80px;font-weight:bold;font-size:0.85em;text-align:right;color:#f38ba8;text-shadow:1px 1px 2px #000;\">GRUDGE: $6</span><div style=\"flex-grow:1;height:14px;background:rgba(0,0,0,0.6);border-radius:7px;box-shadow:inset 0 1px 4px rgba(0,0,0,0.8);border:1px solid #313244;\"><div style=\"height:100%;border-radius:7px;background:linear-gradient(90deg,#eba0ac,#f38ba8);box-shadow:0 0 8px rgba(243,139,168,0.5);width:min(calc($6% / 0.1), 100%);\"></div></div></div></div></div>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": 0,
  "maxDepth": null
}
~~~

### FR24 · FF5 - Relationship Bars (Negative)

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['display']. Depth limits — 0 to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/23. Exact script follows.

~~~text
{
  "id": "ff31d12d-259d-4981-a93e-b14532cbc5c3",
  "scriptName": "FF5 - Relationship Bars (Negative)",
  "findRegex": "/-?[ \\t]{0,8}(?:<b[^>]{0,120}>)?\\s{0,8}([^<|↔\\n]{1,80}?)\\s{0,8}(?:<\\/b>)?\\s{0,8}↔\\s{0,8}(?:<b[^>]{0,120}>)?\\s{0,8}([^<|\\n]{1,80}?)\\s{0,8}(?:<\\/b>)?\\s{0,8}\\|\\s{0,8}BOND:\\s{0,8}(-)(\\d{1,6})\\s{0,8}\\|\\s{0,8}SPARKS?:\\s{0,8}(\\d{1,6})\\s{0,8}\\|\\s{0,8}GRUDGE:\\s{0,8}(\\d{1,6})/gi",
  "replaceString": "<div style=\"background:rgba(24,24,37,0.8);border:1px solid #45475a;border-radius:6px;padding:15px;margin-bottom:12px;box-shadow:0 4px 10px rgba(0,0,0,0.3);\"><div style=\"text-align:center;font-size:1.1em;font-weight:bold;color:#cdd6f4;margin-bottom:12px;text-transform:uppercase;letter-spacing:1px;\">$1 <span style=\"color:#74c7ec;margin:0 8px;\">⟷</span> $2</div><div style=\"display:flex;flex-direction:column;gap:12px;\"><div style=\"display:flex;align-items:center;gap:12px;\"><span style=\"width:80px;font-weight:bold;font-size:0.85em;text-align:right;color:#f38ba8;text-shadow:1px 1px 2px #000;\">BOND: $3$4</span><div style=\"flex-grow:1;height:14px;background:rgba(0,0,0,0.6);border-radius:7px;box-shadow:inset 0 1px 4px rgba(0,0,0,0.8);border:1px solid #313244;\"><div style=\"height:100%;border-radius:7px;background:linear-gradient(90deg,#eba0ac,#f38ba8);box-shadow:0 0 8px rgba(243,139,168,0.5);width:min(calc($4% / 0.05), 100%);\"></div></div></div><div style=\"display:flex;align-items:center;gap:12px;\"><span style=\"width:80px;font-weight:bold;font-size:0.85em;text-align:right;color:#f5c2e7;text-shadow:1px 1px 2px #000;\">SPARKS: $5</span><div style=\"flex-grow:1;height:14px;background:rgba(0,0,0,0.6);border-radius:7px;box-shadow:inset 0 1px 4px rgba(0,0,0,0.8);border:1px solid #313244;\"><div style=\"height:100%;border-radius:7px;background:linear-gradient(90deg,#cba6f7,#f5c2e7);box-shadow:0 0 8px rgba(245,194,231,0.5);width:min(calc($5% / 0.15), 100%);\"></div></div></div><div style=\"display:flex;align-items:center;gap:12px;\"><span style=\"width:80px;font-weight:bold;font-size:0.85em;text-align:right;color:#f38ba8;text-shadow:1px 1px 2px #000;\">GRUDGE: $6</span><div style=\"flex-grow:1;height:14px;background:rgba(0,0,0,0.6);border-radius:7px;box-shadow:inset 0 1px 4px rgba(0,0,0,0.8);border:1px solid #313244;\"><div style=\"height:100%;border-radius:7px;background:linear-gradient(90deg,#eba0ac,#f38ba8);box-shadow:0 0 8px rgba(243,139,168,0.5);width:min(calc($6% / 0.1), 100%);\"></div></div></div></div></div>",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": true,
  "promptOnly": false,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": 0,
  "maxDepth": null
}
~~~

### FR25 · FF5 - GFX Stripper

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['prompt']. Depth limits — 0 to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/24. Exact script follows.

~~~text
{
  "id": "7a373578-e244-4c41-8276-3ef8a67621ce",
  "scriptName": "FF5 - GFX Stripper",
  "findRegex": "/<!-- GFX_START -->\\s{0,8}<div[^>]{0,200}?>([\\s\\S]{0,20000}?)<\\/div>\\s{0,8}<!-- GFX_END -->/gi",
  "replaceString": "$1",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": 0,
  "maxDepth": null
}
~~~

### FR26 · FF5 - Image Prompt Stripper

Processes matching output markup according to the pattern and replacement below.

Enabled — True. Placement — [2]. Targets — ['prompt']. Depth limits — None to None. Macro mode — 0. Run on edit — False.

Illustrative processing example — a matching fragment is replaced using captured groups. A nonmatching fragment passes through. Empty replacement removes the matched portion. Macro-bearing replacements can additionally mutate state when substitution is enabled.

Potential failure — malformed tags miss the pattern. Earlier transformations can remove input required by later scripts. Prompt-target deletion can remove continuity data. Display transformations depend on the host renderer.

Preliminary assessment — INVESTIGATE for runtime transaction scripts, OPTIONAL for display styling, SIMPLIFY for overlapping cleanup. The required test is a matching and nonmatching fragment at each applicable history depth.

Source reference — Freaky Frankenstein 5.6 Internal States Argon Edition.json /extensions/regex_scripts/25. Exact script follows.

~~~text
{
  "id": "7212311d-7407-46c0-8f79-fe0cec0e64c7",
  "scriptName": "FF5 - Image Prompt Stripper",
  "findRegex": "/<!--\\s{0,8}IMG_PROMPT:[\\s\\S]{0,4000}?-->/gi",
  "replaceString": "",
  "trimStrings": [],
  "placement": [
    2
  ],
  "disabled": false,
  "markdownOnly": false,
  "promptOnly": true,
  "runOnEdit": false,
  "substituteRegex": 0,
  "minDepth": null,
  "maxDepth": null
}
~~~

## Appendix — source verification

### Atelier 2.1.json

Z:\Workspace\Lumiverse-Fleuriste\base\Atelier 2.1.json

SHA-256 dfd97a3f62faa631f997dfe25420d112e3098bf5104dc717671cee9aacc342dc

### Atelier_v3.3_updated-v9.json

Z:\Workspace\Lumiverse-Fleuriste\base\Atelier_v3.3_updated-v9.json

SHA-256 46cfff5219081ccb3c63def592eb58ad4139e72d977ee9238cf2a7a3acb513ff

### Freaky Frankenstein 5.6 Internal States Argon Edition.json

Z:\Workspace\Lumiverse-Fleuriste\base\Freaky Frankenstein 5.6 Internal States Argon Edition.json

SHA-256 f7a3b680631999a71863434e82f78142454b5eb50681709ddc2852454d38e45a

Supporting local sources were Lumiverse/frontend/src/lib/loom/service.ts, Lumiverse/src/macros/MacroEvaluator.ts, Lumiverse/src/macros/definitions/vars.ts, entropy.ts and runtime.ts, Lumiverse/src/services/regex-scripts.service.ts, Lumiverse/user-docs/docs/presets/execution-order.md, and Lumiverse-Fleuriste/README.md and manifest.json.

The three inventory JSON files contain the complete original prompt records. The block-analysis Markdown and JSON files preserve progress independently of this combined document.
