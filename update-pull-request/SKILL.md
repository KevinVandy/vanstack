---
name: update-pull-request
description: Use this skill anytime a pull request is getting updated with new commits or a description/data change. It inspects the current PR, applies requested changes, pushes them, and updates the PR metadata and GitHub issue as needed.
---

# Update pull requests

Before starting, load the `unslop` skill. For the title, description, and visual evidence, follow the `create-pull-request` references unless the user gives different instructions: [title.md](../create-pull-request/references/title.md), [description.md](../create-pull-request/references/description.md), and [visual-evidence.md](../create-pull-request/references/visual-evidence.md).

## Inspect the current PR

Identify the pull request, its base branch, and its head branch. Inspect the complete diff against the base branch, the follow-up commits, the worktree, and the current PR title and description. Treat the final diff as the source of truth. Preserve unrelated user changes.

## Push every change

Once a PR exists for a branch, keep the remote current. Commit and push each change you make on that branch right away, including CI fixes, review fixes, and follow-up work the user asks for. Keep changes local only when the user says they are experimenting or want to review first.

When the PR has already merged, put new fixes in a small follow-up PR on a new branch off the default branch. The default branch takes changes only through PRs.

Keep published history additive. Push new commits with a normal `git push`. Never force-push, use `--force-with-lease`, amend a published commit, rebase published commits, or reset the remote branch.

Before each push, fetch the PR branch. Bots such as autofix-ci push formatting and generated-file commits to it. When the remote has commits you lack, rebase only your unpushed commits onto it, then rerun the checks its change can affect. If a normal push is still rejected, stop and report the divergence.

## Babysit after each push

After every push to the PR branch, load and follow the `babysit-pull-request` skill at [../babysit-pull-request/SKILL.md](../babysit-pull-request/SKILL.md). It owns the watch, the check fixes, the AI review triage, and the definition of done.

## Refresh PR metadata

After each push, compare the PR title and description with the complete diff. Update either field when follow-up commits make it incomplete, inaccurate, or inconsistent with those references. Do not add implementation history or describe changes that are absent from the final diff.

When a deployment check reports a branch preview URL after the PR was created, add it as [description.md](../create-pull-request/references/description.md) says.

When a push changes shipped library code, measure again with the `bundle-size` skill and update the `Bundle size` section.

## Keep the GitHub issue current

Fetch the associated GitHub issue when one is identified. If follow-up work changes the agreed behavior, scope, Gherkin scenarios, risks, edge cases, or acceptance criteria, update the issue description so it remains the current contract. Preserve relevant existing context. Add one concise issue comment that names the requirement change and links the pull request. Do not edit the description or add a comment for implementation-only changes.

Preserve the issue's labels, milestone, assignees, and GitHub Project fields unless the user or a verified repository workflow requires a change. If issue access is unavailable, report which synchronization steps were skipped without blocking the pull request update.

## Report

Return the PR link and the head commit. Summarize what changed, and add the items the `babysit-pull-request` report lists.
