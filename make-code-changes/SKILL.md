---
name: make-code-changes
description: Use this skill when either starting to work on code changes or continuing work on a branch.
---

# Make code changes

Follow explicit user instructions first, including a request to plan only or to wait before implementing.

## Workspace and branch

When the request continues work on the current branch, stay on that branch and worktree.

When the request starts new work:

1. Start from the freshly pulled default branch unless the user names another base.
2. Use the main worktree when it has no pending changes. Otherwise, create a new worktree.
3. Create a branch off the default branch with a short kebab-case name that describes the change. When the work has a GitHub issue, include its number, for example `fix/123-sorting-reset`.
4. Announce the worktree and the branch name in chat as soon as the branch is checked out.

Follow the repository's own instructions (`AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`) and its package manager, lint, type-check, and test scripts.

Keep the work local. Commit, push, or open a pull request only when the user asks.

## Plan

Load the `plan-code-changes` skill when the change spans several files or services, has an open design decision, or the user asks for a plan. A small change with one obvious approach needs no plan file.

## Implement

Before changing application code, load and follow the `tdd` skill at [../tdd/SKILL.md](../tdd/SKILL.md) for test scope and the test-first loop.

When the task is a bug or a regression, load the `diagnosing-bugs` skill and build its feedback loop before you edit.

## Verify

Run the repository's lint, type-check, and test scripts that cover the files you changed. Run them again after your last edit, so the results describe the final code.

When the change is visible in the UI, load and follow the `browser-testing` skill at [../browser-testing/SKILL.md](../browser-testing/SKILL.md).

The work is verified when the checks pass on the final code and you have seen each visible change on screen.

## Report

Once the implementation works, post these items:

- the full local URL to test, including the correct port and a relevant route, such as an example or docs page
- the test data used during development
- short steps to verify the behavior
- what changed and which checks ran
- any plan step that changed during the work

If the implementation does not work, post a concise description of the problem and the relevant error messages.
