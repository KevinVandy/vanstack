---
name: code-review
description: Review a branch, pull request, commit range, or working-tree changes against project standards and the originating request or spec. Report actionable findings with evidence.
---

# Code review

Review the change on two separate axes:

- **Standards:** Does it follow documented project rules? Are there maintainability problems the diff introduces?
- **Spec:** Does it meet the originating request or spec without missing behavior or unrelated scope?

## Establish the review scope

Use the base ref or range the user supplied. For a branch or pull request without a specified base, use its target branch when known; otherwise use the repository's default branch and its merge base. For a working-tree review, include staged and unstaged changes. Inspect untracked files that belong to the change. Verify the chosen ref resolves and state what was reviewed. If the scope remains ambiguous, ask for the missing fixed point.

Read the diff, relevant surrounding code, and commit messages. Find the originating request in the user's message, linked issue, pull request description, or project spec. Search project instructions such as `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, and relevant coding standards. Use available issue-tracker tools when an issue is referenced; no particular tracker or setup file is required.

## Review each axis

For Standards, cite the exact project rule behind a violation. Use [code-smell prompts](references/code-smells.md) for maintainability concerns that project rules do not cover. Treat each smell as a judgment call, and defer to explicit project conventions. Skip style issues that existing tooling already reports. Follow a suspicious change into its callers or tests when the diff alone cannot establish an impact.

For Spec, compare each requirement with the changed behavior. Look for missing or partial behavior, incorrect implementations, and scope added without a reason in the request. Cite the requirement when available. If there is no written spec, review against the user's stated intent and say what evidence is missing rather than inventing requirements.

Independent reviewers can examine the two axes in parallel when the agent host provides delegation and the task warrants it. The same review can run sequentially in one agent. Give each reviewer the scope and only the evidence needed for its axis, then check their claims against the code before reporting them.

## Report

Report actionable findings under `Standards` and `Spec`. For each finding, give a code location when one exists, the rule or requirement, the concrete failure, and its impact. Mark maintainability concerns as suggestions. If an axis has no findings, say so. Note missing spec or standards sources, and state any checks you could not perform. Keep the axes separate so a pass on one does not hide a failure on the other.

Adapted from [Matt Pocock's code-review skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md). See [LICENSE](LICENSE).
