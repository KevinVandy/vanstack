---
name: writing-documentation
description: "Write or edit a library's user documentation: guides, API reference comments, READMEs, and changelog entries. Use when documenting a new feature, updating docs after a behavior change, or reviewing docs for accuracy and relevance."
---

# Writing documentation

Before starting, load and follow the `technical-writing` skill. It covers sentence style, and this skill covers what belongs in the docs, where it goes, and how to check it.

Documentation serves the **reader**: a developer using the library who has never seen the conversation, the pull request, or the code review that produced the feature. Every line answers what the reader can do, how to call it, what it returns, the rules it follows, or where to go next.

## Steps

1. **Find every page the change touches.** Search the docs for the changed API names, option names, status values, field names, and the behavior they describe. Include the feature's own guide, other guides that define or list the changed behavior, the docs navigation config, reference comments in the source, agent skills that ship with the package, and changelog entries. Done when you have a list of files and the section in each.
2. **Place each piece of content.** Put how to use an API in the guide for that API, with complete examples. Put why and when to use it in the guide for the concept, such as an accessibility or performance guide. Link the two instead of repeating either. Done when each fact has one home.
3. **Write or edit each page** by the rules below. When a doc set has a version per framework or platform, make the same change in every version, with that version's real API names and syntax. Done when every file on the list from step 1 is updated.
4. **Verify.** Done when every check passes:
   - Every behavior claim matches the source code. Read the implementation, not your memory of it.
   - Every claim about an outside spec, tool, or product is sourced, or worded only as strongly as you can support.
   - Every example uses real exports, includes its imports, and would run.
   - Every link resolves, including its `#anchor`. Link checkers often skip anchors, so check them against the target page's headings.
   - Reference docs generated from source comments are regenerated from a fresh build. A stale build can drop pages without an error.
5. **Read the final diff as the reader.** Remove anything from the rules below that slipped in. Done when no line needs the conversation to make sense.

## Rules

### Keep the page about the reader's task

Content that belongs to the maintainers, not the reader, is a **leak**. Remove these:

- Design history and rejected alternatives: "instead of a per-hotkey option", "we chose".
- References to the branch, the pull request, the review, or "earlier".
- Implementation details the reader can't act on, such as bundle size or internal helper names. Mention internals only when the reader must know them to use the API correctly.
- Justifications aimed at maintainers, such as why a refactor was safe.

Keep the reasons a reader needs to choose between options. "Use `target` for shortcuts that belong to one widget" is guidance; "we added `target` because scopes were too coarse" is history.

### Write lists that stay true

Introduce a list, table, or set of options with "these" or "the following", never with its length. "Takes these options:" survives a new option; "takes two options:" goes stale. The same holds for counts of examples, frameworks, or supported values: "every adapter", not "all 10 adapters".

Numbers that are facts about behavior stay, such as a default timeout or a key name like `F12`.

### State facts at the strength you can prove

Write behavior as plain fact once you have verified it in the source. For behavior outside the library, such as browsers, screen readers, or specs, cite the source or use "may". Overstating an outside claim is an accuracy bug, not a style choice.

### Keep reference comments as the source

API reference generated from source comments is edited in the source. Change the comment, rebuild, and regenerate. Hand edits to generated files are lost on the next run.

Reference comments describe the API as it is: what it does, its parameters, what it returns, and its edge cases, with a short example. Leave tutorials and rationale to the guides.

### Keep parallel docs parallel

Versions of a page for different frameworks, platforms, or languages share structure, headings, and wording. They differ only where the APIs differ. When one version needs a fix, check the others for the same problem.

### Write changelog entries for upgraders

A changelog entry says what changed for someone upgrading: the new API or behavior, how to use it, and what they must change if anything breaks. Leave out how it was built.
