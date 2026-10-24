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

3. Write the spec using the template below. Follow the conventions of the `create-github-issue` skill at [../create-github-issue/SKILL.md](../create-github-issue/SKILL.md) for the duplicate preflight, `type(scope): Short specific title` format, `unslop` pass, and metadata rules. The template replaces that skill's body formats.

4. Publish it with `gh issue create` and read the saved issue back to verify it. Apply a label that marks the issue ready for implementation only when the repository already has one with that meaning; do not create labels. If the repository or GitHub access is unavailable, return a copyable Markdown draft and say it was not published. Return the issue number, title, and URL.

<spec-template>

## Problem Statement

The problem that the user is facing, from the user's perspective.

## Solution

The solution to the problem, from the user's perspective.

## User Stories

A LONG, numbered list of user stories. Each user story should be in the format of:

1. As an <actor>, I want a <feature>, so that <benefit>

<user-story-example>
1. As a mobile bank customer, I want to see balance on my accounts, so that I can make better informed decisions about my spending
</user-story-example>

This list of user stories should be extremely extensive and cover all aspects of the feature.

## Implementation Decisions

A list of implementation decisions that were made. This can include:

- The modules that will be built/modified
- The interfaces of those modules that will be modified
- Technical clarifications from the developer
- Architectural decisions
- Schema changes
- API contracts
- Specific interactions

Do NOT include specific file paths or code snippets. They may end up being outdated very quickly.

Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it within the relevant decision and note briefly that it came from a prototype. Trim to the decision-rich parts, not a working demo, just the important bits.

## Testing Decisions

A list of testing decisions that were made. Include:

- A description of what makes a good test (only test external behavior, not implementation details)
- Which modules will be tested
- Prior art for the tests (i.e. similar types of tests in the codebase)

## Out of Scope

A description of the things that are out of scope for this spec.

## Further Notes

Any further notes about the feature.

</spec-template>

Adapted from [Matt Pocock's to-spec skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md). See [LICENSE](LICENSE).
