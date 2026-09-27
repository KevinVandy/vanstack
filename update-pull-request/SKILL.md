---
name: update-pull-request
description: Update an open pull request after follow-up commits by pushing normal history and refreshing stale PR metadata. Use when asked to update, refresh, or finish an existing PR, not to create one.
---

# Update pull requests

Before starting, load and follow the `create-pull-request` and `unslop` skills. Use their title, description, and screenshot rules for the updated PR unless the user gives different instructions.

## Inspect the current PR

Identify the pull request, its base branch, and its head branch. Inspect the complete diff against the base branch, the follow-up commits, the worktree, and the current PR title and description. Treat the final diff as the source of truth. Preserve unrelated user changes.

## Update the branch

Apply and verify the requested follow-up changes. Commit only when the user authorizes a commit.

Keep published history additive. Push new commits with a normal `git push`. Never force-push, use `--force-with-lease`, amend a published commit, rebase published commits, or reset the remote branch. If the remote rejects a normal push, stop and report the divergence instead of rewriting history.

## Refresh PR metadata

After the final commits are present, compare the PR title and description with the complete diff. Update either field when follow-up commits make it incomplete, inaccurate, or inconsistent with the `create-pull-request` format. Do not add implementation history or describe changes that are absent from the final diff.

When a deployment check reports a branch preview URL, keep that direct URL near the linked GitHub issue in the PR description. Use the deployment check or bot comment as the source of truth; use the repository's established branch-URL convention only while that result is unavailable.

Use PR tooling only for read-only inspection and title or description updates. Leave review confirmation to a person. Do not post comments, reviews, replies, or reactions, and do not resolve or unresolve review conversations.

## Keep the GitHub issue current

Fetch the associated GitHub issue when one is identified. If follow-up work changes the agreed behavior, scope, Gherkin scenarios, risks, edge cases, or acceptance criteria, update the issue description so it remains the current contract. Preserve relevant existing context. Add one concise issue comment that names the requirement change and links the pull request. Do not edit the description or add a comment for implementation-only changes.

Preserve the issue's labels, milestone, assignees, and GitHub Project fields unless the user or a verified repository workflow requires a change. If issue access is unavailable, report which synchronization steps were skipped without blocking the pull request update.

## Finish

Confirm that a normal push succeeded, the PR metadata matches the final diff, and the worktree contains only expected changes. Return the PR link and a concise summary of what changed. Report any verification that was not run or any review action that still needs human confirmation.
