---
name: create-github-issue
description: Draft or create concise GitHub issues from the current request and relevant repository context. Use when the user asks to write, draft, or create a GitHub issue.
---

# Create GitHub issues

Before drafting the ticket, load and follow the `technical-writing` skill. Treat it as a required dependency of this skill.

Before classifying or drafting, run a duplicate preflight when the target GitHub repository is known and accessible. Search open and closed issues for the requested outcome, affected behavior, and distinctive terms. Inspect the strongest candidates closely enough to compare their scope and intended outcome. A similar title or related area alone is not a duplicate.

If an existing issue already covers the requested work, stop. Return its identifier, title, status, and URL with a short explanation of the match. Do not draft or create another issue unless the user explicitly asks for a separate follow-up despite the match. Related issues with different outcomes are context and do not trigger the early exit.

When the repository is unknown or GitHub access is unavailable, continue with a draft and state that the duplicate preflight could not run.

Classify the work as `feat`, `bug`, `hotfix`, `chore`, or `spike`:

- `feat`: new user-facing functionality
- `bug`: a defect in existing behavior
- `hotfix`: an urgent production fix that needs an expedited release
- `chore`: maintenance, refactoring, tooling, dependencies, or internal work that users should not notice
- `spike`: a focused investigation that reduces uncertainty before implementation is planned

Use the exact title shape `type(scope): Short specific title`. The scope is the affected application, package, or system. Derive a short lowercase kebab-case scope from verified request or repository context. Use sentence case after the colon and omit a trailing period. Issues use `bug` where pull requests and commits use `fix`; do not title an issue `fix(...)`.

Start the description with a direct one- or two-sentence summary of the problem and requested outcome. Then follow exactly one format branch:

- For `feat`, `bug`, or `hotfix`, read [references/behavior-ticket.md](references/behavior-ticket.md).
- For `chore` or `spike`, read [references/chore-ticket.md](references/chore-ticket.md).

Add an optional `## Out of scope` section when naming excluded adjacent work prevents a likely misunderstanding or scope expansion. Use short bullets. Place it after the format-specific content and before acceptance criteria. Omit it when the ticket boundary is already clear.

Base the issue on the requested work and verified repository context. Do not turn the full chat history into the issue. Use related issues found during the preflight only when they add relevant context.

Keep the description brief enough to scan during planning. Include only the behavior, business rules, verified root cause, technical constraints, and acceptance criteria needed to implement and review the issue. Apply the `unslop` skill to the title and description before returning or creating the issue.

Do not invent a milestone, project, assignee, labels, dates, or technical constraints. Use values supplied by the user or established by repository context. Reuse existing repository labels only when their meaning clearly matches. Ask for a missing value only when GitHub requires it and it cannot be inferred safely.

Create the issue when the user asks to create it and the target repository and GitHub access are available. Use GitHub CLI or the available GitHub integration, then read the saved issue back to verify its title, body, and metadata. Do not add it to a project, milestone, or assignee unless the user or verified repository convention selects one. Otherwise, return a copyable Markdown draft and state that the issue was not created.

After creation, return the issue identifier, title, and URL.
