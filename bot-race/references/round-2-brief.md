# Round 2 brief: Blind iteration

Send this to each racer's existing thread so it keeps its Round 1 context. Use the neutral racer labels. The benchmark table is the main input. Add the new regression tests and this racer's own areas of concern, and leave out code, implementation details from other racers, and any mention of a review or its scores.

Phrase each area of concern as an open question about the racer's own code, at the level of "Are you confident about how row values are cached when a feature replaces `getValue`?". Give the area only. Leave out the failure, the fix, and any hint that another racer handles it differently.

```text
Round 1 benchmarks are complete. Here are the results across all competitors (baseline vs. each racer):

<paste Round 1 benchmark results table, with each racer's count of failed new common and contrived tests; no code or implementation details>

You are Racer <A|B|C>.

New regression tests:
- Common, required: <abs path to <race-dir>/round-1-tests.patch and apply instructions, or "None">
- Contrived, for information: <abs path to <race-dir>/round-1-contrived.patch, or "None">
Every test passes on the base commit. Real apps could hit the common ones, so apply them, pass them, and commit them unchanged. The contrived ones need code nobody would reasonably write. Fix one only if it costs nothing on the other metrics, and do not commit those tests.

Areas to double-check in your own solution:
<one to three questions, or "None">

The numbers show what is possible, not how the others got there. Work out what you might be missing. Iterate on your own solution to improve the metrics where you trail the competition. You aim to beat the field, and you do not need to win every metric to submit Draft 2. Find real, measurable improvements without breaking correctness, gaming the benchmark, or bloating bundle size or memory for tiny gains.

Rules:
- Read and edit only this worktree and its own branch. Do not inspect sibling worktrees or other branches (for example via `git log --all`).
- Do not spawn sub-agents or council reviewers.
- Do not weaken existing tests, the new regression tests, or bundle-size limits.
- Return only after all tests pass. Re-run tests and benchmarks before replying.
- Stage all intended new and modified files and add a new commit with subject `round-2` (do not amend or rebase `round-1`). If you cannot find a worthwhile improvement, keep your Draft 1 code, still commit the common tests and any fix they need, and report what you tried.

Return:
- Commit SHA (`round-2`, or `round-1` if you had nothing to commit) and what changed from Draft 1
- Updated test and benchmark numbers
- Your answer to each area to double-check, with the evidence
- Contrived tests you still fail
- Tradeoffs kept or rejected
```
