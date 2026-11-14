---
name: plan-code-changes
description: Plan a code change before building it. Writes `.tasks/<id>/plan.md` and, when diagrams, mockups, or an option comparison help, a rich `plan.html` view of it. Use for a plan request, a plan-only issue, or a change that spans several files or services.
---

# Plan code changes

A plan has one source and one optional view:

- `plan.md` is the source. Agents read it and update it during the work.
- `plan.html` is a rich view of `plan.md` for a person to review. It holds no fact that `plan.md` lacks.

Both live in the task folder, `.tasks/<id>/`. Use the GitHub issue number as `<id>` when the work has one. Otherwise, use a short kebab-case name for the change. Follow the repository's existing `.tasks` naming when it differs.

## Steps

### 1. Establish the contract

Read the request, the GitHub issue when there is one, and the code the change touches. Load `how` when the runtime path or ownership is unclear, `why` when the reason behind the current design matters, and `blast-radius` when the change could break a distant caller.

This step is complete when you can state the outcome in one or two sentences and name every file or service the change touches.

### 2. Write `plan.md`

Use these sections in this order. Omit a section that would be empty.

```markdown
# <Title>

Issue: <link>

## Outcome
What is true for the user when the work is done.

## Approach
The chosen design in a few sentences. Name each rejected option and the reason.

## Steps
1. <Action>. Files: `path/a.ts`, `path/b.ts`. Check: <the test or observation that shows this step works>.

## Open decisions
- <Decision>. Options: <A>, <B>. Recommended: <A>, because <reason>. Blocking: yes or no.

## Assumptions
- <A gap you filled, and the source you filled it from.>

## Verification
The tests, checks, and browser paths that show the outcome holds.

## Out of scope
- <Adjacent work this change leaves alone.>
```

Order the steps so that each one leaves the code working. Every step names its files and its check.

Resolve ordinary gaps from the issue, the repository's conventions, and reasonable assumptions, and record each one under `Assumptions`. Mark a decision as blocking only when the missing answer prevents a useful implementation, or when the plausible answers produce materially different behavior. Ask the user about each blocking decision, state why it blocks, and continue any work that does not depend on the answer.

### 3. Choose plain or rich

Write `plan.html` when the plan has content that a picture or a table explains better than a paragraph. Each line names the plan content, then what the rich view shows for it:

- A visible UI change: a before and after mockup
- A data model or schema change: an entity diagram
- A flow across services, apps, or devices: a flow diagram
- Two or more options the user must choose between: a comparison table with the recommendation marked
- Phased work across several pull requests: a phase map with dependencies
- A long list of touched files: a file table grouped by area

Also write it when the user asks for a rich plan or an HTML report. A plan with none of these stays plain. Most small fixes and chores stay plain.

### 4. Build the rich view

Read [references/rich-plan.md](references/rich-plan.md) and follow it. A sub-agent builds the page from `plan.md`, a visual brief that you write, and the template in `assets/`.

### 5. Show the plan

For a plain plan, show the content of `plan.md` in chat. For a rich plan, show `plan.html` with the host's HTML preview tool and give its absolute path. List each blocking decision in chat as well, so the user can answer without opening the page.

When the user asked for a plan only, stop here. Otherwise, continue as the calling skill or the request directs.

## Keep the plan current

Update `plan.md` when a step proves wrong or the user changes the direction, and mention the change in the final report.

Rebuild `plan.html` after each change while the user is still reviewing the plan. Once implementation starts, the page is a snapshot of the reviewed plan. Rebuild it after that point only when the user asks.
