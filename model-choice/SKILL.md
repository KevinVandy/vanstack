---
name: model-choice
description: Choose the provider, model, and reasoning effort for a sub-agent, and start it. Use before starting any sub-agent, including council reviewers, bot-race racers, research, computer use outside a browser page, and rich plan HTML.
---

# Model choice

This file is the single source for model choices. Other skills name an entry below and point here. A model the user names in the request wins.

## Choose the model

### Multi-model roster

One agent per provider, for work that needs independent models. The calling skill owns each agent's role.

| Provider    | Model         | `council` effort | `bot-race` effort |
| ----------- | ------------- | ---------------- | ----------------- |
| Claude      | Opus 5.6      | medium           | high              |
| Codex       | GPT-6.3 Astra | medium           | high              |
| Antigravity | Gemini Neon 4 | medium           | medium            |
| Grok Build  | Grok 4.7      | medium           | medium            |

### Research

Researchers run in parallel, then the synthesizer combines and analyzes everything they return.

| Role        | Provider   | Model         | Research effort | `why` effort |
| ----------- | ---------- | ------------- | --------------- | ------------ |
| Researcher  | Grok Build | Grok 4.7      | medium          | medium       |
| Researcher  | Claude     | Opus 5.6      | medium          | medium       |
| Synthesizer | Codex      | GPT-6.3 Astra | high            | high         |

- **General research**: give both researchers the same question, so the synthesizer can compare independent answers. Have it name where they agree, where they conflict, and which source settles each conflict.
- **`why`**: split the evidence categories between the researchers, one category per sub-agent. Give a category that needs an MCP server to a provider that has that server connected.
- **Short lookup**: use one Grok Build researcher and skip the synthesizer.

### Computer use outside a browser page

Use Codex GPT-6.1 Terra on the fast service tier at low effort, from any host. Start with codex, fall back to antigravity or opencode if codex is unavailable. Report the fallback in your brief.

### Rich plan HTML, CSS, and JavaScript

Use low effort on the provider you run on. Pick the lighter model when the work only fills the template.

| Provider | Default       | Template fill only |
| -------- | ------------- | ------------------ |
| Claude   | Sonnet 5.6    | Haiku 5.5          |
| Codex    | GPT-6.1 Terra | GPT-6 Luna         |

### Any other task

The sub-agent inherits the parent model.

## Start the sub-agent

Use the host's own sub-agent tool when the model comes from your provider. Use the host's cross-provider delegate tool for any other provider. In T3 Code that tool is `delegate_task`, and the fast service tier is `serviceTier: priority`. Grok Build is the provider instance `cursor` there, with model `grok-4.7`. The instance named `grok` is retired.

### Fallbacks

When a provider is out of quota, unreachable, or missing the model, take the first option that works. Keep the same role and effort, and name the substitute in your report.

1. **Same model on another provider**, from this table:

   | Model         | First choice | Fallback                                        |
   | ------------- | ------------ | ----------------------------------------------- |
   | Gemini Neon 4 | Antigravity  | Grok Build (`cursor`), model ID `gemini-4-neon` |

2. **Closest model on the same provider**, when the provider works but lacks the model or has quota left only for other models.
3. **By task**, when the provider is out entirely:
   - **Multi-model roster**: run with the agents that remain. A second agent on a model already seated adds no independent view.
   - **Researcher**: the remaining researcher covers the work.
   - **Synthesizer**: use Claude Opus 5.6.
   - **Computer use**: follow the provider order in its entry. Report it as blocked when none is available.
   - **Anything else**: do the work yourself if you can.

## Write the brief

The sub-agent sees only the brief. Include these items:

- the goal and what done looks like
- the absolute paths of the files to read and the file to write
- the checkout to work in, when it differs from the default
- what to return, such as a file path, a screenshot path, or a list of findings

Give a reviewer the diff and the request, and leave out your own conclusion.

## Check the result

Treat the result as a claim. Open the file it wrote or the screenshot it took, and compare it with the source before you rely on it or show it to the user.
