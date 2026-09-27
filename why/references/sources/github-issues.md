# GitHub Issues

## What this source contains

- Issues describing features, bugs, and their motivation
- Project docs attached to issues (often PRDs or specs)
- Parent/sub-issue relationships when the repository uses them
- Comments on issues (clarifications, scope changes, "why we're doing this" rationale)
- Labels (e.g., `compliance`, `customer-request`, `perf`) that signal the type of motivation
- Status updates that explain scope changes
- Attachments and linked GitHub PRs

GitHub Issues often hold the product or maintainer context behind a change: the problem report, requested outcome, constraints, and discussion that led to implementation.

## How to search it

Use `gh issue` and the GitHub API. Confirm the repository before querying, and include comments and timeline events when they may contain decisions.

1. **Start with linked issues.** If seed commits or pull requests reference issue numbers, fetch those first. Read the description, comments, and relevant timeline events.
2. **Search related issues.** Search open and closed issues for the feature name, key symbol, error text, or business term. Try multiple phrasings.
3. **Follow relationships.** Read linked issues, tracked-by references, duplicate targets, and parent or sub-issues when present. Broader issues often carry the "why."
4. **Inspect project context.** When an issue belongs to a GitHub Project or milestone, inspect the available description and related items for broader context.
5. **Check labels and milestones.** They can reveal motivation such as user requests, incident follow-up, compatibility work, or release deadlines.

## What good evidence looks like here

- An issue description stating the business problem: "Customer Acme needs X because of their SOC2 audit"
- A comment recording a decision: "We decided to go with approach B because approach A would require touching the billing service"
- A parent issue titled like an initiative: "Q3 Enterprise Readiness" or "Reduce Payment Failures"
- An attached PRD or spec
- Labels like `customer:acme`, `incident-followup`, `compliance`, `perf-regression`

## Common pitfalls

- **Scope drift.** The issue a pull request references may have been closed and reopened with a different scope. Read the whole history.
- **Mechanical templates.** Some teams require "Why" sections but fill them with boilerplate. Generic text ("improve user experience") is probably not a real answer.
- **Stale issues.** Old issues often reflect a version of the plan that changed. Check dates and cross-reference with the code's ship date.
- **Closed-as-duplicate chains.** Follow duplicate references back to the canonical issue.
- **Private workspace content.** If you can't access an issue, note that as a gap rather than guessing.

## What to return

For each relevant issue:
- Repository, issue number, and title
- The problem/motivation quoted from the description or comments (not paraphrased; the synthesizer needs the exact text to cite)
- Labels, parent issue, project
- Author, created date, closed date
- Link to the issue
