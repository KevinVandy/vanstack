# Pull request description

When the repository has a pull request template, such as `.github/pull_request_template.md`, fill in its sections in order and check only the checklist items that are true. The rules below apply to the summary section.

Write a few bullet points summarizing the final code changes. Keep each bullet concrete and useful to a reviewer. Do not include a full narrative, implementation history, or context that exists only in the chat thread.

Do not add a `Validation`, `Testing`, or `Test plan` section. When a verification result materially helps the reviewer, include it in a summary bullet or the optional `Notes` section without creating a separate validation heading.

Add a `Notes` section only when it helps the reviewer. Use 1 to 3 sentences to identify a caveat, risky area that deserves careful review, or a reasonable future follow-up. Omit the section most of the time.

When the work has an associated GitHub issue, link it in the description. Use `Closes #123`, `Fixes #123`, or `Resolves #123` only when merging this pull request should close the entire issue; otherwise use a non-closing reference such as `Related to #123`. Never invent an issue number.

When the branch has a preview deployment, include its direct URL on its own line near the issue reference. Prefer the URL reported by the deployment check or bot comment. If it has not reported yet and the repository has an established branch-URL convention, derive it from the exact branch name.
