# Feature and bug tickets

Use this format for `feat`, `bug`, and `hotfix` tickets.

After the opening summary, add Gherkin when user-visible behavior or a business rule is clearer as an executable scenario. Skip Gherkin when it would only restate low-level technical implementation. Gherkin describes the core functionality, not an exhaustive test plan.

Most tickets use one or two scenarios. Add more only when each scenario covers a distinct core path, common path, or important edge case with a meaningfully different outcome. Use no more than five scenarios. If the ticket needs more than five, narrow or split it.

```markdown
### Scenario: Primary behavior name

**Given** the page, actor, permissions, data, and starting state

**When** the actor performs the action or the event occurs

**Then** the system produces the observable outcome
```

Label later scenarios `### Scenario: Additional behavior name` and use the same `Given`, `When`, `Then` order. Add `And` lines only when the same clause needs another condition or outcome. Keep each clause observable and specific.

Use a short watch list for other plausible concerns that do not need full Gherkin:

```markdown
## Risks and edge cases to watch

- Invalid or incomplete input
- Permission or role differences
- Existing data created before this change
```

Include only risks and edge cases relevant to this ticket. Promote an item to an additional scenario when its expected behavior must be explicit. Promote it to acceptance criteria only when it is a user-facing behavior that must be verified for the ticket to be done.

Add a `## Technical details` section only when verified technical facts change implementation or review. Use short bullets. Useful details include a confirmed root cause, library limitation, business-rule edge case, data migration constraint, or external API behavior. Leave out speculative causes, implementation prescriptions, file lists, code line numbers, and exhaustive change inventories.

For `bug` and `hotfix`, include the root cause when verified. State an unknown root cause as an investigation need only when finding it is part of the ticket.

Put `## Acceptance criteria` at the bottom only when checkboxes add user-facing, testable completion checks. Write for a non-technical QA tester, product manager, or stakeholder. Each checkbox must make sense without access to the code or knowledge of the implementation.

```markdown
## Acceptance criteria

- [ ] The user can observe the expected result after the action
- [ ] The user receives the expected result for the relevant edge case
```

Acceptance criteria may repeat important `Then` outcomes. Each check states the user action, visible condition, or business result in plain product language. Use technical terms only when users see those terms in the product or public interface. Exclude implementation details, file changes, library versions, code coverage, internal tests, migrations, logging, monitoring, deployment, and release tasks. Put relevant internal facts in technical details or track the work separately. If a non-technical reviewer cannot understand how to verify a checkbox, rewrite it. Omit acceptance criteria when the scenarios already define the user-facing outcome without ambiguity.
