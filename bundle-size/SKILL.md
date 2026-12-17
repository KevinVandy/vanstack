---
name: bundle-size
description: Measure, report, and review the shipped size of published library code. Use when a change touches code a library ships, for a PR's Bundle size section, for "bundle size" questions, and for a size-focused review.
---

# Bundle size

Bundle size matters because users download what a library ships. Readable, maintainable code matters more. Shrink the bundle by removing real waste with good structure, never by code golf.

## When it applies

A published library is a package released to a registry such as npm. Its shipped code is whatever its `exports`, `main`, or `module` entries reach. A change to tests, docs, examples, CI, or dev-only tooling ships nothing, so it needs no measurement.

## Measure

1. Use the repository's own size tooling, such as the `size-limit` entries in `package.json`, so the numbers match what CI enforces. Measure every entry the change can affect.
2. When the repository has no size tooling, bundle each changed package's main entry with esbuild (`--bundle --minify --format=esm`, framework peers external) and gzip the output.
3. Measure the base from the target branch in a separate temporary worktree, built the same way, so the working checkout stays untouched. Remove the worktree afterward.

Measuring is done when every affected entry has a base and a PR number from the same tool and compression.

## Report

For a PR description, write the `Bundle size` section from [references/report.md](references/report.md). Report bytes, name the compression, and keep the sign on every change.

## Reduce

Look for waste a reader would also call waste. Good targets:

- **Duplicated logic.** The same behavior implemented in several adapters, entry points, or helpers. Move it into one shared place that each caller uses. That is DRY for maintainability first; the bytes follow.
- **Dead code.** Unused exports, unreachable branches, options nothing passes, and compatibility shims for versions the package no longer supports.
- **Tree-shaking blockers.** Top-level side effects, a missing or wrong `sideEffects` field, barrel files that pull in a whole module graph, and classes or objects that bundle many features that could be separate functions.
- **Dev-only code in production.** Warnings, long error messages, and validation that belong behind the repository's existing development guard, such as `process.env.NODE_ENV !== 'production'`.
- **Dependencies.** A heavy dependency used for one small function, two dependencies that do the same job, or a polyfill for a runtime the package no longer supports.

Measure each reduction before and after. Keep it when it saves real bytes and the code reads at least as well as before. Gzip and Brotli compress repeated code well, so removing duplication can save fewer compressed bytes than you'd expect. Justify a DRY refactor by maintainability, and treat the size win as a bonus.

## No code golf

Leave the code readable at the cost of a few bytes. These changes save little after minification and compression, and they make the code harder to maintain:

- shortening names, which the minifier already does
- cramming logic into dense one-liners, nested ternaries, or clever operator tricks
- deleting comments or types, which never ship
- removing input validation or useful error messages from production paths without a development guard
- inlining a well-named helper only to save a function call
- merging unrelated functions because they share a few lines

If a size win needs any of these, it isn't worth it. Say so in the review or report, and leave the code as it is.

## Review

When you review a change for size, measure it first. Report a finding only with a measured or clearly estimated byte impact and a fix that keeps the code readable. A finding that trades readability for bytes is at most a nit. A regression with no clear reason, such as a new heavy dependency or a tree-shaking blocker, is a `should`.
