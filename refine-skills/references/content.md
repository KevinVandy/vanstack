# Choosing where guidance lives

Read the entry point as a developer skimming for a specific decision. They should find the common path immediately and recognize which link covers their exception.

| Location | What earns space there |
| --- | --- |
| Description | The requests and contexts that should load the skill. |
| API discovery | Verified paths and a task-based inventory of public symbols. |
| Entry point after discovery | The usual choice, a consequential exception, a compact example or a reason to follow a link. |
| Bundled reference | A conditional workflow, multi-step example, decision table, troubleshooting or uncommon interaction between features. |
| Public declaration and JSDoc | A particular API's contract, defaults, accepted inputs, return values and when an override is justified. |

Use public guides and implementation tests to verify behavior. Point consumer skills to bundled skill references for deeper guidance. Keep external documentation URLs and source checkout paths out of the navigation. Preserve repository-required source metadata separately.

## Write the sentence before the link

Give the section a heading a developer would search for. Include the concrete term or syntax that exposes an otherwise hidden distinction. Name the exceptional cases beside the link. For example, a fictional cache skill might say:

```md
## Refreshing cached results

`invalidate(key)` marks matching results stale. `remove(key)` discards them. For partial keys, active subscribers and updates after a failed save, read [Cache invalidation](references/cache-invalidation.md).
```

That sentence answers the common question and gives three reasons to open the reference. A bare list of filenames makes the reader guess. A complete tutorial here makes the reference redundant.

Keep routine guidance near its decision. Keep critical constraints visible when missing them would cause harm or a broken implementation. Put the detailed recovery steps in the reference. Link directly from the entry point to each important branch.

## Choose examples that teach a decision

- Show one idiomatic path through the public API. When one value drives behavior and presentation, declare it once with the public type and reuse it. Use descriptive variable names and the framework's own helpers.
- When agents miss supported forms, add a short list of distinct call shapes. Start with the simplest, then show structured input, overrides or alternatives where supported. Put the bulk API last. Keep only forms that solve different problems.
- Show the default before a justified override. Pair each override with the specific requirement that makes it necessary. Prefer the user's intended outcome over a brittle workaround. Identify the rare requirement that warrants the fallback.
- Keep experimental or partially supported features out of the ordinary path. Describe support limits and fallback behavior in a reference when relevant.
- Preserve required accessibility and native behavior. Flag unmet requirements clearly. Suggest optional product features separately so an implementation stays within the requested scope.

## Share guidance across packages

Keep shared semantics in one core reference. Use a relative Markdown link inside the same skill. Across packages, name the owning skill and its exact reference path using the host's supported lookup mechanism. Verify it from the installed consumer.

Keep integration details local to each adapter, such as lifecycle, ownership, cleanup, reactive state and native APIs. Compare adapters by topic. Preserve genuine differences and skip advice that has no equivalent. Review related APIs as a group when improving JSDoc. Propose out-of-scope source edits separately.
