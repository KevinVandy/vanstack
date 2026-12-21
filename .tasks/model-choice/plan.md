# Rename sub-agents to model-choice and make it the only place that names models

## Outcome
Changing a model means editing one file, `model-choice/SKILL.md`. Every other skill names a task or a roster and looks the model up there.

## Approach
Rename `sub-agents` to `model-choice`, and move the council's model roster into it. Keep the start, fallback, brief, and result-check sections in the same skill, because every caller that picks a model starts an agent next.

Each skill keeps what is its own. `council` keeps the review focus per provider and the review loop. `bot-race` keeps the race rules. `model-choice` holds provider, model, and effort.

The skill would have these entries:

| Entry | Model | Effort | Used by |
| --- | --- | --- | --- |
| Multi-model roster | Claude Opus 5.6, Codex GPT-6.3 Astra, Antigravity Gemini Neon 4 | the caller sets it | `council`, `bot-race` |
| Research | Claude Opus 5.6 | fits the size of the research | direct requests, `why` |
| Computer use outside a browser page | Codex GPT-6.1 Terra, fast tier | low | `browser-testing` |
| Rich plan HTML | Claude Sonnet 5.6 or Codex GPT-6.1 Terra. Template fill only: Haiku 5.5 or GPT-6 Luna | low | `plan-code-changes` |
| Any other task | inherits the parent model | inherits | `how`, `blast-radius` |

Rejected options:

- **Keep the name `sub-agents` and only move the roster.** This is the smaller change, but the name hides that the file owns model choice.
- **Split into `model-choice` and `sub-agents`.** Callers would have to load two skills to start one agent.
- **A shared data file outside any skill.** The install loop links skill directories one by one, so a loose file would not reach the hosts.

## Steps
1. Rename the directory with `git mv sub-agents model-choice`. Update the frontmatter name, title, and description so it triggers for picking a model, seating a council or race, and delegating work. Replace the "except code review" exception with the multi-model roster entry. Files: `model-choice/SKILL.md`. Check: the file has all five entries and still covers start, fallbacks, brief, and result check.
2. Point the callers at the new name. Files: `browser-testing/SKILL.md`, `plan-code-changes/references/rich-plan.md`, `bot-race/SKILL.md`, `council/SKILL.md`. Check: no backticked `sub-agents` remains. Plain uses of the word "sub-agent" stay.
3. Drop the Model column from the council table, keep provider and focus, and take the models from the roster at medium effort. Use `<model>` placeholders in the example score table. Files: `council/SKILL.md`, `council/references/report.md`. Check: neither file names a model version.
4. Change the bot-race roster line to read the `model-choice` roster directly instead of through `council`, still at medium or high effort. Files: `bot-race/SKILL.md`. Check: its Roster section names only `model-choice`.
5. Replace the two hardcoded models in `why` with the research entry. Files: `why/SKILL.md`. Check: no model ID remains. This step depends on the open decision below.
6. Rerun the README install loop, which removes the dead `sub-agents` links and adds `model-choice` in all five host folders. Check: each folder has a working `model-choice` link and no `sub-agents` link. Restart open agent sessions afterward.

## Open decisions
- Which models `why` uses. Today it asks for `grok-4.6-fast-xhigh` investigators and a `claude-fable-5-thinking-max` synthesizer, inherited from upstream pstack. Options: (A) use the research entry for both, with low effort for investigators and high for the synthesizer, or (B) keep the cheap Grok investigators as their own entry in `model-choice`. Recommended: A, because it leaves one research rule. The cost is that `why` can start up to seven investigators at once, all on Opus 5.6. Blocking: only for step 5.

## Assumptions
- `how` and `blast-radius` keep inheriting the parent model. They name no models today.
- Provider names in the bot-race chart script and report examples stay. They are sample labels, not model choices.
- The uncommitted model updates in `council` and `sub-agents` carry into this change, including the Codex rich plan default of GPT-6.1 Terra.
- The staged `tanstack-source/SKILL.md` is separate work and stays untouched.

## Verification
- A search for model names and versions across all skills matches only `model-choice/SKILL.md`, apart from the sample labels above.
- A search for the `sub-agents` skill name finds nothing outside this plan.
- Every `model-choice` entry a caller names exists in the file.

## Out of scope
- Changing which models the roster uses.
- Changing the council loop or the race rounds.
