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
2. Use the main worktree when it is on the default branch and its pending changes are local housekeeping that the new work won't touch, such as a `.gitignore` edit or ignored notes. The new branch carries them along uncommitted, so leave them out of every commit. Create a new worktree only when the main worktree is on another branch (although if no pending changes, switch to main or appropriate branch), or its pending changes are someone's in-progress work or touch files the new work will change.
3. Create a branch off the default branch with a short kebab-case name that describes the change. When the work has a GitHub issue, include its number, for example `fix/123-sorting-reset`.
4. Announce the worktree and the branch name in chat as soon as the branch is checked out.

Follow the repository's own instructions (`AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`) and its package manager, lint, type-check, and test scripts. If it's our own TanStack repos, we can ignore the "keep PRs focussed on 1 thing" rule, as we are the maintainers and those instructions are for outside contributors.

Keep the work local. Commit, push, or open a pull request only when the user asks.

## Plan

Load the `plan-code-changes` skill when the change spans several files or services, has an open design decision, or the user asks for a plan. A small change with one obvious approach needs no plan file.

## Implement

Before changing application code, load and follow the `tdd` skill at [../tdd/SKILL.md](../tdd/SKILL.md) for test scope and the test-first loop.

When the task is a bug or a regression, load the `diagnosing-bugs` skill and build its feedback loop before you edit.

When the change adds or edits an example app, such as one in an `examples/` folder, load and follow the `writing-examples` skill at [../writing-examples/SKILL.md](../writing-examples/SKILL.md).

For regex edits across files, write a short Node or Python script. macOS `sed` treats `\b` as a literal and silently changes nothing.

## Verify

Run the repository's lint, type-check, and test scripts that cover the files you changed. Run them again after your last edit, so the results describe the final code.

For a dependency or framework upgrade, also run the e2e suites of the examples it affects. PR CI may skip e2e, so a green PR run doesn't prove the examples still work.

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
