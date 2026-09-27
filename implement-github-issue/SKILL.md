---
name: implement-github-issue
description: Execute a confirmed implementation plan tied to an existing GitHub issue.
---

# Implement a GitHub issue

Fetch the issue before changing code. Treat its current description, acceptance criteria, linked context, and explicit user follow-ups as the implementation contract.

When implementation begins, preserve the issue's current labels, milestone, assignees, and project fields unless the user or verified repository workflow requires a change. Drafting, refining, or confirming a plan does not trigger a metadata change. If the repository uses a GitHub Project status workflow, move the item to its established in-progress status only when that convention is verified and the required access is available.

Keep the issue number attached to related branches, pull requests, and handoff notes. Use a closing keyword such as `Closes #123` in the pull request body only when merging the pull request should close the issue. If the requested implementation changes the issue requirements, update the description and leave a concise issue comment that records the change before treating the revised contract as complete.
