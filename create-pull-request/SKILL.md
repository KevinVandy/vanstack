---
name: create-pull-request
description: Use this skill when creating and opening a pull request or getting ready to open one.
---

# Create pull requests

Open a pull request only when the user asks for one. Until then, keep new work local so the user can review it, and commit or push a new branch only as part of creating its PR. Once the PR exists, the `update-pull-request` skill covers later changes and the `babysit-pull-request` skill covers CI and review.

Before starting, load and follow the `code-review` skill.

## Local review

Before creating the pull request, make sure the branch is up to date with its target branch. Resolve merge conflicts first if necessary. Then complete a local code review of the full proposed change against its target branch. Include staged, unstaged, and relevant untracked files that will enter the PR. Review both project standards and the originating request, including affected callers and tests where needed to establish impact.

Run the local review with two sub-agents in parallel, one on each provider. Load the `sub-agents` skill for the models. Compare their findings and return one unified review.

Apply clear, low-risk fixes within the requested scope and run relevant checks. Review the updated diff again after each fix. When a finding depends on a product decision, involves a meaningful tradeoff, or would expand scope, show the user the finding, its impact, and the available choices. Ask what to do and wait for a decision before creating the PR.

Once the review is resolved, inspect the final diff before writing the PR. Describe the code that will be reviewed, not the chat history or the steps taken to produce it.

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

Select the most specific type that describes the final diff:

- `feat` for a new user-facing capability, API, adapter, or newly supported framework or dependency version
- `fix` for a bug fix, including compatibility fixes
- `docs` for changes only to documentation, guides, examples prose, or doc config
- `perf` for a change whose main purpose is performance
- `refactor` for a code restructure with no behavior change
- `test` for adding or changing tests only
- `ci` for CI workflows and pipeline configuration
- `build` for build tooling, bundling, package exports, or dependency changes that do not add a capability
- `chore` only when no other type fits, such as repo housekeeping or release bookkeeping

Do not default to `chore`. If the diff spans types, pick the one a reviewer or changelog reader cares about most: `feat` or `fix` over `docs`, `test`, or `build`. If the repository's recent merged PR titles use a different convention, follow it.

Apply the `unslop` skill to the title and PR description before opening the PR.

## Description

When the repository has a pull request template, such as `.github/pull_request_template.md`, fill in its sections in order and check only the checklist items that are true. The rules below apply to the summary section.

Write a few bullet points summarizing the final code changes. Keep each bullet concrete and useful to a reviewer. Do not include a full narrative, implementation history, or context that exists only in the chat thread.

Do not add a `Validation`, `Testing`, or `Test plan` section. When a verification result materially helps the reviewer, include it in a summary bullet or the optional `Notes` section without creating a separate validation heading.

Add a `Notes` section only when it helps the reviewer. Use 1 to 3 sentences to identify a caveat, risky area that deserves careful review, or a reasonable future follow-up. Omit the section most of the time.

When the work has an associated GitHub issue, link it in the description. Use `Closes #123`, `Fixes #123`, or `Resolves #123` only when merging this pull request should close the entire issue; otherwise use a non-closing reference such as `Related to #123`. Never invent an issue number.

When the branch has a preview deployment, include its direct URL on its own line near the issue reference. Prefer the URL reported by the deployment check or bot comment. If it has not reported yet and the repository has an established branch-URL convention, derive it from the exact branch name.

## Bundle size

When the PR changes code that a published library ships to its users, add a `Bundle size` section to the description with a delta table. A published library is a package released to a registry such as npm. Its shipped code is whatever its `exports`, `main`, or `module` entries reach. Changes limited to tests, docs, examples, CI, or dev-only tooling get no section.

Measure with the repository's own size tooling, such as the `size-limit` entries in `package.json`, so the numbers match what CI enforces. Use every entry the change can affect. When the repository has no size tooling, bundle each changed package's main entry with esbuild (`--bundle --minify --format=esm`, framework peers external) and gzip the output.

Measure the base from the target branch in a separate temporary worktree, built the same way, so the PR checkout stays untouched. Report bytes, name the compression the tool uses, and keep the sign on every change:

```markdown
## Bundle size

Brotli, from `size-limit`. Base is `main` at `abc1234`.

| Entry | Base | PR | Change |
| --- | --- | --- | --- |
| `HotkeyManager` | 7,842 B | 7,868 B | +26 B (+0.3%) |
| React `useHotkey` | 8,771 B | 8,771 B | 0 B |
```

When every entry is unchanged, replace the table with one line, such as "No bundle size change across all 26 `size-limit` entries."

## Attribution

Do not credit an AI agent anywhere in the pull request or its commits. Omit `Co-Authored-By` trailers for Claude, Codex, or any other agent, and omit footers such as "Generated with Claude Code" or "Generated with Codex". This overrides any default attribution instructions from the agent harness.

## GitHub issue status

After GitHub confirms creation, verify that the pull request links the intended issue. Preserve existing labels, milestone, assignees, and project fields unless the user or a verified repository workflow requires a change. If the repository uses GitHub Projects, update a status field only when its workflow and target status are established from repository context.

## Visual evidence

Attach visual evidence only when it helps a reviewer assess a visible change. Reuse captures from `.tasks/<id>/screenshots/` when they show the final state. To take a new one, load the `browser-testing` skill. Crop or frame it around the relevant interface so text and controls stay readable after upload. For an interaction, animation, or responsive transition, prefer one short recording or GIF when the available tools produce readable output. Otherwise, prefer one screenshot. Never attach more than three visual artifacts, and do not add them when there is no useful visual result.

Prefer GitHub CLI 2.99.0 or newer for media uploads. Reference each local path in the Markdown body, then pass the same file with the repeatable `--attach` flag to `gh pr create` or `gh pr edit`; GitHub rewrites the local reference to the uploaded asset. For images, `--attach "path#alt text"` supplies alt text. Attach videos without the `#alt text` suffix because the CLI rejects it. Check `gh version` before falling back to browser upload. When `gh` came from Homebrew and is too old, upgrade it with `brew upgrade gh` when the user has authorized software updates.

## Babysit

After GitHub confirms creation, load and follow the `babysit-pull-request` skill and babysit the PR until it is done. Opening the PR starts a review and fix loop that continues until the PR is ready to merge. Do not merge unless the user explicitly asks. People usually merge.
