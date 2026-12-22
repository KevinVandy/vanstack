# Round 5 brief: Review the borrowing, then repair

Both messages go to each racer's existing thread. Use the neutral racer labels.

## Review message

```text
Round 4 benchmarks are complete:

<paste Round 4 benchmark results table, with each racer's failed common and contrived tests>

Every racer borrowed ideas or reworked its code after the last review, and nobody has reviewed that new code yet. Review what the others changed since Round 2:
<one line per other racer>
- <racer label>: <abs path to <race-dir>/round-4-diffs/<racer>.patch>

Rules:
- Review only in this message. Do not edit code yet.
- Do not spawn sub-agents, delegates, or council reviewers.

For each other racer, report:
1. Borrowed ideas that lost something in the move: a guard, an invalidation step, or an assumption that held only in the original design. If an idea came from you, check it closely.
2. Feedback that was answered incorrectly or only in part.
3. Any other behavior that differs from the base commit, with file:line and a concrete reproduction. Mark it `common` if a real app, adapter, or plugin could hit it through documented or supported usage, or `contrived` if it needs code nobody would reasonably write.
4. Special cases or compatibility code that cost more than they are worth.
5. Ideas worth borrowing into your own draft, and why.

Then name the weakest part of your own Round 4 draft.
```

## Repair message

Send this after the regression gate on those reviews.

```text
This is the final race round. Repair, simplify, and refine your draft. Optimizations are welcome when you borrow them from another racer or they follow naturally from a fix. Keep your current approach: this is not the round to pivot to an unrelated optimization, because no other racer will review it.

New regression tests:
- Common, required: <abs paths to <race-dir>/round-4-tests.patch and round-5-tests.patch with apply instructions, or "None">
- Contrived, for information: <abs paths to the matching contrived patches, or "None">
Apply, pass, and commit the common tests unchanged. Fix a contrived one only if it costs nothing on the other metrics, and do not commit those tests.

Reviews of your Round 4 draft:
<paste the other racers' Round 5 findings about this racer>

1. Fix every confirmed common regression.
2. Take any borrowed idea or follow-on optimization that measurably improves your results without breaking a test.
3. Remove special cases that do not pay for themselves. List each one you considered with the bytes it costs and the time it saves.

Rules:
- Do not spawn sub-agents or council reviewers.
- Do not weaken existing tests, regression tests, or bundle-size limits.
- Return only after all tests pass. Run the full test suite and benchmark command before replying.
- Stage all intended files and add a new commit with subject `round-5` (do not amend or rebase). If you have nothing to change, keep your `round-4` commit and say so.

Return:
- Commit SHA (`round-5`, or `round-4` if unchanged)
- Which findings you accepted or rejected, and why
- Optimizations you added, and the racer or fix each one came from
- The special cases you kept or removed, with their cost and gain
- Updated test and benchmark numbers, and contrived tests you still fail
```
