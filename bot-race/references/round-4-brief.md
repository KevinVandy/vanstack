# Round 4 brief: Synthesis and refinement

Send this to each racer's existing thread after adding any Round 3 regression tests. Use neutral labels (`Racer A`, `Racer B`, `Racer C`) for any attribution.

```text
This is the final race round.

New regression tests added from Round 3:
<abs path to <race-dir>/round-3-tests.patch and apply instructions, or "None">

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
- Which ideas you borrowed from other racers (name the racer)
- Updated test and benchmark numbers
- Remaining tradeoffs
```
