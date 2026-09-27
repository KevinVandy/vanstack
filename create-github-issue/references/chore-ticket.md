# Chore and spike tickets

Gherkin is unnecessary for these tickets.

## Chore

After the opening summary, list the work as short, concrete bullets.

```markdown
## Work

- First concrete task
- Second concrete task
```

## Spike

Use a spike to answer a specific question or reduce a named uncertainty, not as a placeholder for implementation. The opening summary states the unknown and why resolving it matters. Follow it with the investigation boundaries:

```markdown
## Investigation

- Question or hypothesis to test
- Evidence, prototype, or comparison needed
- Constraints or approaches that are in scope
```

State the expected output as a decision, recommendation, documented finding, or follow-up ticket. A spike may be timeboxed when the user or planning context supplies a limit. Do not invent a timebox or promise production implementation as part of the spike.

Add technical details only when they explain a constraint or non-obvious decision. Leave out file lists, code line numbers, implementation histories, and exhaustive change inventories.

Put `## Acceptance criteria` at the bottom when checkboxes clarify completion. For a spike, the checks confirm that the question was answered and the evidence or recommendation was recorded, not that a feature was shipped.

```markdown
## Acceptance criteria

- [ ] Observable completion condition
- [ ] Relevant verification condition
```

Omit acceptance criteria when the work bullets already define completion without ambiguity.
