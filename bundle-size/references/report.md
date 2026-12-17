# Bundle size report

Add this section to the PR description. Report bytes, name the compression the tool uses, and keep the sign on every change.

```markdown
## Bundle size

Brotli, from `size-limit`. Base is `main` at `abc1234`.

| Entry | Base | PR | Change |
| --- | --- | --- | --- |
| `@scope/core` | 7,842 B | 7,868 B | +26 B (+0.3%) |
| `@scope/react` | 8,771 B | 8,771 B | 0 B |
```

When every entry is unchanged, replace the table with one line, such as "No bundle size change across all 12 `size-limit` entries."
