---
name: sub-agents
description: Choose the provider, model, and reasoning effort for a sub-agent. Use before delegating code review, computer use outside a browser page, or HTML, CSS, and JavaScript for a rich plan.
---

# Sub-agents

This file is the single source for model choices. Other skills name the task and point here.

## Choose the model

### Local code review before a PR

We call this "the council". Run 3 reviewers in parallel, each at medium effort:

- Claude Fable 5.2 - give a an additional focus to correctness
- Codex GPT-6.3 Astra - give a an additional focus to code quality
- Antigravity Gemini Neon 4 - give a an additional focus to performance and bundle size

After all sub-agents have completed their initial review, have each sub-agent see each others results and let them comment and reflect on them compared to their own findings. But only you, the main agent, can analyze for the final decisions based on sub-agent findings and reflections.

### Research Tasks

Use Claude sub-agents for research tasks at what seems like appropriate effort. For large multi-step research, use Fable 5.2. For shorter lived research, use Opus 5.5.

### Computer use outside a browser page

Use Codex GPT-6.1 Terra on the fast service tier at low effort, from any host.

### Rich plan HTML, CSS, and JavaScript

Use low effort on the provider you run on. Pick the lighter model when the work only fills the template.

| Provider | Default     | Template fill only |
| -------- | ----------- | ------------------ |
| Claude   | Sonnet 5.5  | Haiku 5.5          |
| Codex    | GPT-6.2 Sol | GPT-6 Luna         |

### Any other task

The sub-agent inherits the parent model.

## Start the sub-agent

Use the host's own sub-agent tool when the model comes from your provider. Use the host's cross-provider delegate tool for any other provider. In T3 Code that tool is `delegate_task`, and the fast service tier is `serviceTier: priority`.

### Fallbacks

- **Model unavailable**, such as on a lower plan: use the closest model that provider offers, and name the substitute in your report.
- **Provider unreachable**: say so, and do the work yourself if you can.
- **Computer use**: report it as blocked. It has no fallback.

## Write the brief

The sub-agent sees only the brief. Include these items:

- the goal and what done looks like
- the absolute paths of the files to read and the file to write
- the checkout to work in, when it differs from the default
- what to return, such as a file path, a screenshot path, or a list of findings

Give a reviewer the diff and the request, and leave out your own conclusion.

## Check the result

Treat the result as a claim. Open the file it wrote or the screenshot it took, and compare it with the source before you rely on it or show it to the user.
