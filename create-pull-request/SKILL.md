---
name: create-pull-request
description: Create pull requests with an appropriate draft state, concise conventional titles, diff-based summaries, and relevant visual evidence. Use when opening or drafting a PR.
---

# Create pull requests

Inspect the final diff before writing the PR. Describe the code that will be reviewed, not the chat history or the steps taken to produce it.

## Review state

Open the pull request as a draft by default. A one-shot request to implement work and create a PR stays a draft unless the user explicitly asks for a ready PR.

Open the pull request as ready for review when either condition applies:

- The user explicitly asks for a ready or non-draft PR.
- The user directly asks to create the PR after substantive back-and-forth in the same thread. The prior conversation must have given the user reasonable opportunities to review the direction and request changes.

When the evidence is unclear, use a draft. Do not mark a draft PR as ready for review without user confirmation.

## Title

Use this exact shape:

```text
type(scope): Short specific title
```

Use the affected application, package, or system as a short lowercase kebab-case scope, for example `feat(router): Add route masking`. Derive it from the final diff and verified repository context. Omit the scope only when the repository's established convention does so.

Select one type:

- `fix` for a bug fix
- `feat` for a user-facing capability
- `chore` for maintenance, tooling, dependencies, or internal cleanup

Apply the `unslop` skill to the title and PR description before opening the PR.

## Description

Write a few bullet points summarizing the final code changes. Keep each bullet concrete and useful to a reviewer. Do not include a full narrative, implementation history, or context that exists only in the chat thread.

Do not add a `Validation`, `Testing`, or `Test plan` section. When a verification result materially helps the reviewer, include it in a summary bullet or the optional `Notes` section without creating a separate validation heading.

Add a `Notes` section only when it helps the reviewer. Use 1 to 3 sentences to identify a caveat, risky area that deserves careful review, or a reasonable future follow-up. Omit the section most of the time.

When the work has an associated GitHub issue, link it in the description. Use `Closes #123`, `Fixes #123`, or `Resolves #123` only when merging this pull request should close the entire issue; otherwise use a non-closing reference such as `Related to #123`. Never invent an issue number.

When the branch has a preview deployment, include its direct URL on its own line near the issue reference. Prefer the URL reported by the deployment check or bot comment. If it has not reported yet and the repository has an established branch-URL convention, derive it from the exact branch name.

## GitHub issue status

After GitHub confirms creation, verify that the pull request links the intended issue. Preserve existing labels, milestone, assignees, and project fields unless the user or a verified repository workflow requires a change. If the repository uses GitHub Projects, update a status field only when its workflow and target status are established from repository context.

## Visual evidence

Attach visual evidence only when it helps a reviewer assess a visible change. Crop or frame it around the relevant interface so text and controls stay readable after upload. For an interaction, animation, or responsive transition, prefer one short recording or GIF when the available tools produce readable output. Otherwise, prefer one screenshot. Never attach more than three visual artifacts, and do not add them when there is no useful visual result.

Prefer GitHub CLI 2.99.0 or newer for media uploads. Reference each local path in the Markdown body, then pass the same file with the repeatable `--attach` flag to `gh pr create` or `gh pr edit`; GitHub rewrites the local reference to the uploaded asset. For images, `--attach "path#alt text"` supplies alt text. Attach videos without the `#alt text` suffix because the CLI rejects it. Check `gh version` before falling back to browser upload. When `gh` came from Homebrew and is too old, upgrade it with `brew upgrade gh` when the user has authorized software updates.
