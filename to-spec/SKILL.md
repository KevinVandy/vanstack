---
name: to-spec
description: "Turn the current conversation into a spec and publish it as a GitHub issue: no interview, just synthesis of what you've already discussed."
disable-model-invocation: true
---

# Turn the conversation into a spec

Synthesize a spec from the current conversation and your understanding of the codebase. Do not interview the user; use what you already know.

## Process

1. Explore the repository to understand the current state of the code, if you haven't already. Use the project's existing vocabulary from docs, types, and public APIs, and respect any documented design decisions in the area you're touching.

2. Sketch the seams at which the feature will be tested. Prefer existing seams to new ones, and use the highest seam possible. If new seams are needed, propose them at the highest point you can. The fewer seams across the codebase, the better; the ideal number is one. Confirm with the user in one message that these seams match their expectations. This is the only question to ask.

3. Write the spec from [references/spec-template.md](references/spec-template.md). Follow the conventions of the `create-github-issue` skill at [../create-github-issue/SKILL.md](../create-github-issue/SKILL.md) for the duplicate preflight, `type(scope): Short specific title` format, `unslop` pass, and metadata rules. The template replaces that skill's body formats.

4. Publish it with `gh issue create` and read the saved issue back to verify it. Apply a label that marks the issue ready for implementation only when the repository already has one with that meaning; do not create labels. If the repository or GitHub access is unavailable, return a copyable Markdown draft and say it was not published. Return the issue number, title, and URL.
