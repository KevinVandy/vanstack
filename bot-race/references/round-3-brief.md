# Round 3 brief: Cross-review

Send this to each racer's existing thread after exporting every racer's committed diff with `git diff --binary <base-sha>..<racer-head>`. Use neutral labels (`Racer A`, `Racer B`, `Racer C`) so reviews are not biased by model names.

```text
Round 2 benchmarks are complete:

<paste Round 2 benchmark results table>

Code visibility is now open. Review all other racers' implementations compared to your own.

Diffs against base commit <sha>:
- Racer A: <abs path to <race-dir>/round-2-diffs/racer-a.patch>
- Racer B: <abs path to <race-dir>/round-2-diffs/racer-b.patch>
- Racer C: <abs path to <race-dir>/round-2-diffs/racer-c.patch>

Rules:
- Review only in this round. Do not edit code yet.
- Do not spawn sub-agents, delegates, or council reviewers. Do the full review yourself.

For each other racer, report:
1. Correctness issues or regressions (include exact file:line and a concrete reproduction scenario).
2. Benchmark-specific shortcuts, weakened checks, or performance, bundle size, and memory weak spots.
3. Ideas worth borrowing or avoiding, and why.

Also note any weaknesses this comparison revealed in your own Round 2 solution.
```
