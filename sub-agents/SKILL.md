---
name: sub-agents
description: Choose the provider, model, and reasoning effort for a sub-agent. Use before delegating code review, computer use outside a browser page, or HTML, CSS, and JavaScript for a rich plan.
---

# Sub-agents

This list is the single source for model choices. Other skills name the task and point here.

- Local code review before a PR: run two reviewers in parallel, one on Claude Fable 5.2 and one on Codex GPT-6.1 Sol. Use each model's medium effort.
- Computer use outside a browser page: Codex GPT-6.1 Terra on the fast service tier, low effort. Use it from any host.
- Rich plan HTML, CSS, and JavaScript: low effort, on the provider you run on.
  - Claude: Sonnet 5.5, or Haiku 5.5 when the work only fills the template.
  - Codex: GPT-6.1 Terra, or GPT-6 Luna when the work only fills the template.

Any other delegated task inherits the parent model.

## Start the sub-agent

Use the host's own sub-agent tool when the entry names a model from your provider. Use the host's cross-provider delegate tool when it names the other provider. In T3 Code that tool is `delegate_task`, and the fast service tier is `serviceTier: priority`.

When the named model is unavailable, such as on a lower plan, use the closest model that provider offers and name the substitute in your report. When the whole provider is unreachable, say so and do the work yourself if you can. Report computer use as blocked, because it has no fallback.

## Write the brief

The sub-agent sees only the brief. Include these items:

- the goal and what done looks like
- the absolute paths of the files to read and the file to write
- the checkout to work in, when it differs from the default
- what to return, such as a file path, a screenshot path, or a list of findings

Give a reviewer the diff and the request, and leave out your own conclusion.

## Check the result

Treat the result as a claim. Open the file it wrote or the screenshot it took, and compare it with the source before you rely on it or show it to the user.
