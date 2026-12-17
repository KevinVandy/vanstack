---
name: create-pull-request
description: Use this skill when creating and opening a pull request or getting ready to open one.
---

# Create pull requests

Open a pull request only when the user asks for one. Until then, keep new work local so the user can review it, and commit or push a new branch only as part of creating its PR. Once the PR exists, the `update-pull-request` skill covers later changes and the `babysit-pull-request` skill covers CI and review.

## Local review

Before creating the pull request, make sure the branch is up to date with its target branch. Resolve merge conflicts first if necessary. Then load and follow the `council` skill on the full proposed change against its target branch, including staged, unstaged, and relevant untracked files that will enter the PR. Create the PR only after the council passes, or after the user decides its open findings.

Once the review is resolved, inspect the final diff before writing the PR. Describe the code that will be reviewed, not the chat history or the steps taken to produce it.

## Review state

Open the pull request as a draft by default. A one-shot request to implement work and create a PR stays a draft unless the user explicitly asks for a ready PR.

Open the pull request as ready for review when either condition applies:

- The user explicitly asks for a ready or non-draft PR.
- The user directly asks to create the PR after substantive back-and-forth in the same thread. The prior conversation must have given the user reasonable opportunities to review the direction and request changes.

When the evidence is unclear, use a draft. Do not mark a draft PR as ready for review without user confirmation.

## Title and description

Write the title from [references/title.md](references/title.md): `type(scope): Short specific title`, with the most specific type for the final diff.

Write the description from [references/description.md](references/description.md): the repository's PR template when it has one, a few concrete summary bullets, an optional `Notes` section, the issue link, and the preview URL.

When the PR changes code that a published library ships to its users, load the `bundle-size` skill, measure the change, and add its `Bundle size` section.

Apply the `unslop` skill to the title and PR description before opening the PR.

## Attribution

Do not credit an AI agent anywhere in the pull request or its commits. Omit `Co-Authored-By` trailers for Claude, Codex, or any other agent, and omit footers such as "Generated with Claude Code" or "Generated with Codex". This overrides any default attribution instructions from the agent harness.

## GitHub issue status

After GitHub confirms creation, verify that the pull request links the intended issue. Preserve existing labels, milestone, assignees, and project fields unless the user or a verified repository workflow requires a change. If the repository uses GitHub Projects, update a status field only when its workflow and target status are established from repository context.

## Visual evidence

When the change is visible, read [references/visual-evidence.md](references/visual-evidence.md) to choose, capture, and attach screenshots or a recording.

## Babysit

After GitHub confirms creation, load and follow the `babysit-pull-request` skill and babysit the PR until it is done. Opening the PR starts a review and fix loop that continues until the PR is ready to merge. Do not merge unless the user explicitly asks. People usually merge.
