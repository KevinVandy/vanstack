# Rich plan

A rich plan is `plan.html`, one self-contained page built from `plan.md`. You decide what the page shows. A sub-agent on a cheaper model writes the HTML, CSS, and JavaScript.

## Page rules

- Start from [`../assets/plan-template.html`](../assets/plan-template.html). Keep its `<style>` block and class names. Fill, repeat, or delete its sections.
- One file. Inline all CSS, JavaScript, and SVG. The page makes no network request and needs no build step.
- Every fact comes from `plan.md`. The page adds no step, decision, or file that the source lacks.
- Keep the section order of `plan.md`, with visuals placed beside the text they explain.
- Keep the stamp in the header: the date, the branch, and the short commit the plan was written against.
- JavaScript is optional. Use it only for a small interaction that helps review, such as switching a mockup between before and after.

## Components in the template

Each line gives the component, its class, and its use.

- Decision callout, `.decision`: each open decision. Add `.blocking` when the answer blocks the work.
- Option cards, `.options` > `.option`: two to four options. Add `.recommended` to one.
- Step list, `ol.steps`: the implementation steps with their files and checks.
- Flow, `.flow` > `.node`: a linear flow of up to six stages across services or screens.
- Mockup frame, `.mock`: a before and after pair of UI sketches built from plain HTML and the `.mock-*` helpers.
- Figure, `figure.diagram`: an inline SVG for a branching flow, an entity diagram, or a phase map.
- File table, `table.files`: touched files grouped by area, with the change to each.
- Phase list, `.phases` > `.phase`: phased work, one card for each pull request.

Prefer the HTML components. They stay legible in both themes without extra work. Use an inline SVG figure only when the content branches or has relationships that a row of boxes cannot show. In an SVG, use `currentColor` and the CSS variables from the template so the figure follows the theme.

A mockup is a sketch of layout and wording. Show only the part of the screen that changes, and label anything that is a placeholder.

## Write the visual brief

Save the brief as `.tasks/<id>/visual-brief.md`. The sub-agent cannot see the conversation or the code, so the brief carries every detail of each visual:

```markdown
# Visual brief

## Visuals
1. Component: flow. Place after: Approach.
   Content: column filter input -> table state -> getFilteredRowModel -> rendered rows. Mark getFilteredRowModel as the changed stage.
   Caption: Where the new fuzzy filter runs.
2. Component: mockup, before and after. Place after: step 3.
   Before: a table header with the columns Name, Status, Age.
   After: the same header with a sort indicator after Age. Indicator values: asc, desc, none.

## Notes
- Mark option B as recommended.
```

Name real labels, field names, and values. A visual the brief leaves vague comes back generic.

## Delegate the page

Load the `model-choice` skill and use its entry for rich plan HTML. Give the sub-agent this brief, with the absolute paths filled in:

```text
Build a rich plan page.

Read:
- <abs>/.tasks/<id>/plan.md (the source of every fact)
- <abs>/.tasks/<id>/visual-brief.md (the visuals to build and where they go)
- <abs skill dir>/assets/plan-template.html (the template)
- <abs skill dir>/references/rich-plan.md (the page rules and components)

Write: <abs>/.tasks/<id>/plan.html

Copy the template, keep its style block and class names, and fill it from plan.md.
Build each visual in the brief with the named component. Delete template sections
that plan.md has no content for. Add nothing that plan.md does not state.
Stamp: <date>, <branch>, <short commit>.
Return the path of the file you wrote and a list of anything in the brief you could not build.
```

## Check the page

Open `plan.html` and compare it with `plan.md`:

- Every step, decision, and file in the source appears on the page, with the same wording for names and values.
- The page states nothing the source lacks.
- Each visual in the brief is present and shows the labels the brief named.
- No template placeholder text remains.

View the page once in a browser, in light and dark themes, to confirm the layout holds. Fix small defects yourself. Send larger ones back to the sub-agent with the specific defect.

## Show the page

Use the host's HTML preview tool. In T3 Code, pass the file path to `html_preview`, then call `html_render`. On a host with no preview tool, give the absolute path so the user can open it.
