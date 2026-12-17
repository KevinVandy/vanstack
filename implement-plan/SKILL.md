---
name: implement-plan
description: 'Use this skill when starting or continuing code changes for a GitHub issue or an agreed plan, such as "work on #123", "implement this issue", or "build the plan". It fetches the issue, writes a local plan, keeps the issue current, and hands the code work to the standard change procedure.'
---

# Implement a plan or GitHub issue

Treat the agreed plan, any linked GitHub issue, and explicit user follow-ups as the implementation contract. Follow explicit user instructions, including requests to plan only or wait before implementation.

When the work has a GitHub issue, fetch it with `gh issue view <number> --comments` before changing code. Read its description, acceptance criteria, relevant comments, and linked issues, pull requests, and discussions. Check for an open pull request that already addresses it. Read the nearby code to establish the requested outcome.

## Plan

Load and follow the `plan-code-changes` skill at [../plan-code-changes/SKILL.md](../plan-code-changes/SKILL.md). Use the issue number as the task folder name when there is one, so the plan is `.tasks/<issue-number>/plan.md`, and put the issue link in the plan. When the agreed plan exists only in chat, write it to `plan.md` first. Do not commit the plan unless the repository already tracks `.tasks`.

Begin implementation immediately after writing the plan. A request to work on an issue or implement a plan authorizes an initial implementation without separate plan approval. A request to plan only stops at the plan.

## GitHub issue

When implementation begins, assign the issue to the authenticated GitHub user with `gh issue edit <number> --add-assignee @me` when they have permission and it is unassigned. Drafting, refining, or confirming a plan does not trigger the assignment. Preserve labels, milestone, other assignees, and GitHub Project fields. If a GitHub update fails, continue the local work and report the skipped update.

If the implementation changes the issue requirements, update the issue description and leave one concise comment that records the change before treating the revised contract as complete.

## Implement

Load and follow the `make-code-changes` skill at [../make-code-changes/SKILL.md](../make-code-changes/SKILL.md) for the workspace, branch, tests, checks, browser verification, and final report.

Branch in the main worktree when it is on the default branch and its only pending changes are inconsequential or temporary, such as a `.gitignore` edit, ignored notes, or a scratch file the work won't touch. Those changes ride along uncommitted on the new branch and stay out of every commit. Create a separate worktree only when the main worktree is on another branch or holds in-progress work that the new work could disturb.

Keep the issue number attached to the branch name, related pull requests, and handoff notes.

## Retro

After the final report, look back over the work. Run a retro when any of these happened:

- Something took much longer than it should have, such as a long search for a file, a slow or flaky check, or missing access to information.
- Work had to be redone, such as an approach abandoned partway, a fix the review or CI sent back, or a correction from the user.
- You learned something about the repository or the workflow that would make the next task go faster.

When none of these happened, skip this section. Otherwise read and follow the `retro` skill at [../retro/SKILL.md](../retro/SKILL.md) on the current session. Propose changes to skills, repository instructions, checks, or docs that would prevent the same trouble next time, and apply only the ones the user picks.
