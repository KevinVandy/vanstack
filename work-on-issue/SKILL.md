---
name: work-on-issue
description: Start work on an existing GitHub issue, write a local plan, and proceed with implementation by default. Use when the user says to work on, pick up, or fix an issue number or URL.
---

# Work on a GitHub issue

Read the issue with `gh issue view <number> --comments`, plus linked issues, pull requests, discussions, and nearby code, to establish the requested outcome. Check for an open pull request that already addresses it. Follow explicit user instructions, including requests to plan only or wait before implementation.

For implementation requests, assign the issue to the authenticated GitHub user (`gh issue edit <number> --add-assignee @me`) when they have permission and it is unassigned. Preserve labels, milestone, other assignees, and project fields. If a GitHub update fails, report it and continue local work.

Create or update a concise plan in the repository's `.tasks` directory, following existing naming conventions or using `.tasks/<issue-number>.md`. Include the issue link, intended outcome, implementation steps, assumptions, and relevant verification. Keep the plan current as work progresses. Do not commit the plan unless the repository already tracks `.tasks`.

Immediately begin implementation after writing the plan by loading and following the `implement-plan` skill at [../implement-plan/SKILL.md](../implement-plan/SKILL.md). A request to work on an issue authorizes an initial implementation without separate plan approval. Resolve ordinary gaps using the issue, repository conventions, and reasonable assumptions recorded in the plan.

Ask a blocking question only when missing information prevents a useful implementation, or when plausible interpretations would produce materially different behavior that the available context cannot resolve. State the specific decision needed and why it blocks progress. Continue any independent work while waiting. Optional questions and minor uncertainty should not delay the initial implementation.
