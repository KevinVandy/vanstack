# Round 2 brief: Blind iteration

Send this to each racer's existing thread so it keeps its Round 1 context. Use neutral labels (`Racer A`, `Racer B`, `Racer C`) and share only benchmark numbers and pass/fail status, never code or implementation details from other racers.

```text
Round 1 benchmarks are complete. Here are the results across all competitors (baseline vs. each racer):

<paste Round 1 benchmark results table and pass/fail status only; no code or implementation details>

You are Racer <A|B|C>.

Iterate on your own solution to improve the metrics where you trail the competition. You aim to beat the field, and you do not need to win every metric to submit Draft 2. Find real, measurable improvements without breaking correctness, gaming the benchmark, or bloating bundle size or memory for tiny gains.

Rules:
- Read and edit only this worktree and its own branch. Do not inspect sibling worktrees or other branches (for example via `git log --all`).
- Do not spawn sub-agents or council reviewers.
- Do not weaken existing tests or bundle-size limits.
- Return only after all tests pass. Re-run tests and benchmarks before replying.
- Stage all intended new and modified files and add a new commit with subject `round-2` (do not amend or rebase `round-1`). If you cannot find a worthwhile improvement, keep your `round-1` commit and report what you tried.

Return:
- Commit SHA (`round-2`, or `round-1` if unchanged) and what changed from Draft 1
- Updated test and benchmark numbers
- Tradeoffs kept or rejected
```
