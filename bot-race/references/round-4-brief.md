# Round 4 brief: Synthesis and refinement

Send this to each racer's existing thread after the Round 3 regression gate. Use the neutral racer labels for any attribution.

```text
Code reviews are complete. This may be the final race round, so submit a draft you would ship.

New regression tests since your last draft:
- Common, required: <abs paths to <race-dir>/round-2-tests.patch and round-3-tests.patch with apply instructions, or "None">
- Contrived, for information: <abs paths to the matching contrived patches, or "None">
Apply, pass, and commit the common tests unchanged. Fix a contrived one only if it costs nothing on the other metrics, and do not commit those tests.

Reviews written about your Round 2 solution:
<paste the other racers' Round 3 critiques of this racer>

Now review both:
1. The feedback above on your own solution.
2. Your own Round 3 review notes on what worked well in other racers' implementations.

Implement improvements and borrowed ideas only when they make sense, pass every existing and newly added test, and measurably improve your results. Keep the effective metric priority from goal.md in mind (correctness always #1):
<paste effective metric priority from goal.md>

Do not combine ideas blindly. Reject any addition whose bundle size, memory, or complexity cost outweighs its gain (for example, a 2% speed win that doubles bundle size).

Rules:
- Do not spawn sub-agents or council reviewers.
- Do not weaken existing tests, new regression tests, or bundle-size limits.
- Return only after all tests pass. Run the full test suite and benchmark command before replying.
- Stage all intended new and modified files and add a new commit with subject `round-4` (do not amend or rebase earlier round commits).

Return:
- Commit SHA for `round-4`
- Which feedback items you accepted or rejected (and why)
- Which ideas you borrowed from other racers (name the racer), and whether any of them replaced your main mechanism
- Contrived tests you still fail
- Updated test and benchmark numbers
- Remaining tradeoffs
```
