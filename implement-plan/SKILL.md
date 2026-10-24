---
name: implement-plan
description: Execute a confirmed implementation plan from chat, a plan file, or a GitHub issue. Use when the user says to implement, build, or start coding an agreed plan.
---

# Implement a plan

Treat the confirmed plan, any linked GitHub issue, and explicit user follow-ups as the implementation contract. When the plan references an issue, fetch it with `gh issue view` before changing code, including its comments and linked context.

## Workspace and branch

Start from the repository's freshly pulled default branch unless instructed otherwise. Use the current checkout when it has no pending changes; otherwise create a new worktree. Announce which worktree is in use.

Create a branch with a short kebab-case name that describes the change. When an issue is linked, include its number, for example `fix/123-sorting-reset`. Announce the branch name in chat as soon as it is checked out. Keep the issue number attached to related branches, pull requests, and handoff notes.

## Implement

Before changing application code, load and follow the `tdd` skill at [../tdd/SKILL.md](../tdd/SKILL.md) for test scope, test-first implementation, and E2E coverage guidance.

Follow the repository's own instructions (`AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`) and its package manager, lint, type-check, and test scripts. If a plan step proves wrong, adjust it, record the change in the plan file when one exists, and mention it in the final report.

If local sign-in credentials are needed, look in `.env.local`. They are safe to use, but never echo their values in chat.

If the implementation changes the requirements in a linked issue, update the issue description and leave one concise comment that records the change before treating the revised contract as complete.

## Report

Once the implementation works, post the full local URL to test, including the correct port and relevant route, such as an example or docs page. Share any test data used during development and short steps to verify the behavior. Report the checks run and their results.

If the implementation does not work, post a concise description of the problem and the relevant error messages.
