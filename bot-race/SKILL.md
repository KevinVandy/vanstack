---
name: bot-race
description: Run a blind multi-model optimization race across isolated worktrees with shared benchmarks, cross-review, visual charts, and a fresh council review.
disable-model-invocation: true
---

# Bot race

Run isolated sub-agents from different models against the same optimization goal, score them on a shared benchmark across four or five structured rounds, add regression tests after every round, pick the winner, and verify it with a fresh `council` review.

Before starting, load `model-choice` for picking and launching cross-provider racers, `tdd` for baseline and regression tests, and `bundle-size` when the target is published library code.

## Default metric priority

Rank tradeoffs in this order unless the user overrides it:

1. **Correctness.** Zero regressions. All existing and added tests pass.
2. **Performance / Speed.** Faster on target workloads without creating slow fallback paths.
3. **Bundle Size.** Smallest shipped footprint on affected entries.
4. **Memory Usage.** Comparable or lower retained heap and allocation pressure.
5. **Maintainable Code.** Clear structure without unreadable code golf.

All five matter. Code can be slightly harder to read when it buys real wins on metrics 1 to 4. Reject lopsided trades, such as doubling bundle size for a 2% speed gain.

## Hard rules

- **Worktree flow and preflight.** Before committing baseline tests, verify the host supports isolated worktrees and persistent follow-up threads (for example, `delegate_task` with `isolation: "worktree"` and `t3_thread_send` in T3 Code); if unavailable, report the missing capability and stop. Start each racer from `<base-sha>` and keep each racer's thread alive until the winner is picked.
- **Race directory.** Keep temporary race artifacts (benchmark script, per-round JSON results, exported patches, chart generator, HTML charts) in a dedicated directory outside tracked repo files, such as `/tmp/bot-race-<id>/`. Never commit race artifacts to the repository.
- **Private directory.** Racers can read the race directory, so keep what they must not see in a second one, `<private-dir>`, such as `/tmp/bot-race-<id>-private/`. It holds the roster, the Round 1 diffs and reviews, and the test ledger. Keep its path and contents out of racer briefs.
- **Isolated checkouts.** Every checkout (racer worktrees and the parent's disposable ones) gets its own dependency install. Before the first install or build in a checkout, confirm its `node_modules` is missing or a real directory. A symlink lets the package manager rewrite the source repository's dependencies.
- **Git hygiene.** Commit baseline tests on the base branch as `<base-sha>` before Round 1. Racers add new commits per round (subjects `round-1`, `round-2`, `round-4`, and `round-5` when it runs) and never amend or rebase. Before measuring any round, verify `git -C <worktree> status --short` is empty and `HEAD` equals the reported SHA (otherwise send it back or mark `FAIL`), then tag the verified SHA (`bot-race/<id>/<racer>/round-<n>`) and record it in `round-<n>.json`. Export Round 3 diffs with `git diff --binary <base-sha>..<racer-head>`.
- **Depth limit.** Stay strictly 1 sub-agent deep for the entire race. The parent starts the Round 1 reviewers itself. Racers never spawn sub-agents or council reviewers, including during code reviews.
- **Blind until Round 3, neutral labels until the end.** After Round 1, share benchmark numbers, test results, the new regression tests, and each racer's own areas of concern. The Round 1 reviews and scores stay between the parent and the user until the race ends. Share code only from Round 3. Use the neutral labels from the roster (`Racer A`, `Racer B`, and so on) in every round's tables, charts, and briefs so cross-reviews are not biased by model identity. Reveal the model mapping in the final report.
- **No benchmark gaming.** Record protected paths (existing tests, size-limit configs) in `goal.md`. Before measuring each round, verify `git diff --stat <base-sha>..<sha> -- <protected paths>` is empty, verify every regression test file you sent still matches your copy, and confirm the benchmark script checksum is unchanged.
- **Consistent visuals.** After each benchmark (Rounds 1, 2, 4, 5 when it runs, and final if council changes metrics), render a visual chart in the thread using [references/reports.md](references/reports.md) with consistent layout and series colors across rounds.

## Roster

The roster sets the number of racers. Take it from the first source that applies:

1. **The user's instructions.** They can name the models, the count, or both. For a count alone, take models from the top of the `model-choice` multi-model roster, and start again from the top when the count is larger than the roster. Racers on the same model still get their own worktree, thread, and label.
2. **The `model-choice` multi-model roster**, one racer per row, at its `bot-race` effort.

Before Round 1, give each racer the next letter (`Racer A`, `Racer B`, and so on) and record the label, provider, model, and effort in `<private-dir>/roster.md`. Labels stay fixed for the whole race.

Use the `model-choice` skill's fallbacks if a provider or model is unavailable, and note any substitutes in the report.

Keep every healthy racer in all rounds. If a provider errors out or becomes unreachable mid-race, retain that racer's last verified commit SHA, continue with the remaining active roster, and report the incomplete round. If only 1 active racer remains, skip the Round 3 and Round 5 cross-reviews; if 0 remain, stop and report the outage.

## Prepare

1. **Define the goal.** Write `<race-dir>/goal.md` with the exact target, in-scope files, protected paths (existing tests and size-limit configs), constraints, and effective metric priority (keeping correctness #1). For a published library that cannot take a breaking change, state explicitly that the public API must stay backward-compatible.
2. **Protect correctness first.** Inspect `git status --short` (both working tree and index) before making changes. Preserve unrelated work and resolve any overlapping edits with the user. Record pre-race `HEAD` as `<start-sha>` on the working branch. Inspect the target area for missing coverage and edge cases, add TDD regression tests for existing behavior, stage only the approved baseline files, and commit them on the working branch as `<base-sha>` so every racer worktree starts from the same safety net. Keep the working branch at `<base-sha>` until winner integration.
3. **Build the benchmark.** Write a reproducible benchmark in `<race-dir>/` that runs via its absolute path against any worktree directory (without copying files into worktrees) and verifies it loads that worktree's freshly built output rather than a stale shared build. Measure the primary goal metric plus performance/speed, bundle size (when shipping library code), and memory usage (when applicable) if those three are not already part of the goal. Include warmups, repeated samples aggregated by median, consistent build and runtime settings, an observed noise floor (treat differences within noise as ties), and mixed/adversarial workloads (plus differential checks against baseline behavior when feasible).
4. **Set up the chart script and record the baseline.** Copy [scripts/render-chart.mjs](scripts/render-chart.mjs) into `<race-dir>/render-chart.mjs` and adapt it to the benchmark's metrics. Run the full test suite and benchmark on `<base-sha>` and save baseline numbers to `<race-dir>/baseline.json`. The baseline test suite must pass before Round 1 (or record any pre-existing unrelated failures explicitly under a fixed eligibility rule).

Prepare is done when `<base-sha>` has the committed baseline tests passing, the benchmark runs cleanly from any worktree via one command, and baseline numbers are saved.

## Regression gate

Run this gate after every round. A draft can pass the full suite and the benchmark and still break behavior nobody has tested yet, and later rounds build on whatever it broke.

1. **Collect candidates.** Take the behavior changes reported by that round's reviews, plus any you find by probing the drafts. After each coding round, also **cross-run** the racers' own tests: run every racer's new and changed test files against `<base-sha>`, keep the tests that pass there, and run those against every other draft.
2. **Write the tests.** Cover each confirmed difference from `<base-sha>` that has no test yet. Use new test files so they do not conflict with files the racers edited. Every test must pass on `<base-sha>`.
3. **Label each test.**
   - `common`: a real app, adapter, or plugin could hit it through documented or supported usage. Look in the docs, examples, adapters, existing tests, and past issues.
   - `contrived`: it needs code nobody would reasonably write, such as swapping an internal object in the middle of a pass. Use this label only after that search finds no realistic use. When you are unsure, label it `common`.
4. **Save them.** Put common tests in `<race-dir>/round-<n>-tests.patch` and contrived tests in `<race-dir>/round-<n>-contrived.patch`. Record each test in `<private-dir>/tests.md` with its label, the reason for the label, and where it came from. Name no racer or reviewer in the patches.
5. **Score every draft.** Run all tests collected so far against each draft in a disposable checkout, never in a live racer worktree. Record the results by label in `round-<n>.json`, and show the user the new tests and their labels, so they can change a label before racers build around it. Continue without waiting for an answer.

Common tests are requirements. Racers commit them, and a draft that fails one is marked `FAIL` and cannot win until a later draft passes it. Contrived tests are information. They stay in the race directory, a racer fixes one only when the fix costs nothing on the other metrics, and the final report lists the ones the winner fails.

The gate is done when every confirmed difference has a labeled test, and every draft has a result for every test.

## Round 1: Blind solve

1. Launch all racers in parallel in isolated worktrees using [references/round-1-brief.md](references/round-1-brief.md) and verify each worktree starts at `<base-sha>`. Include the effective metric priority from `goal.md` and the recorded baseline benchmark results so racers do not re-run the baseline before starting, tell each racer that other smarter engineers around the world are working on the same problem, and tell them to stay ready for next instructions.
2. Racers only return once all tests pass and their draft is committed (`round-1`) with all new and modified files staged. If a racer hits a genuine blocker, it reports the failure honestly rather than weakening tests.
3. Wait for every active racer to report back. Run the clean-worktree, SHA, and no-gaming checks, tag each verified SHA, run the test and benchmark suites on the same machine (with no competing heavy test runs during timing), and mark any failing draft `FAIL` (ineligible to win).
4. Save Round 1 measurements to `<race-dir>/round-1.json`. Finish timing before the review starts, so reviewers do not disturb it.
5. **One council review of the drafts.** Export each draft to `<private-dir>/round-1-diffs/<racer>.patch`. Seat fresh reviewers as the `council` skill describes and send each one [references/round-1-review-brief.md](references/round-1-review-brief.md), covering every draft. Run a single pass, without that skill's reflection, fixes, or later rounds. Save the replies in `<private-dir>/round-1-reviews.md`.
6. Verify each finding against the code, then run the [regression gate](#regression-gate). From the same findings, note one to three areas of concern per racer for the Round 2 brief.
7. Render the Round 1 chart in the thread ([references/reports.md](references/reports.md)) with a table of each draft's review scores.

Round 1 is done when every draft has a score from every active reviewer and the gate is done.

## Round 2: Blind iteration

1. Send each active racer thread [references/round-2-brief.md](references/round-2-brief.md) with:
   - **the Round 1 benchmark results**, which are the main input. Racers guess what the others did to get those numbers, and that guessing produces different ideas.
   - the new regression tests and how many of them each draft fails, so nobody chases a number that came from a broken draft
   - that racer's own areas of concern, each phrased as a question about whether it is confident there. Name the area and stop. The racer works out what is wrong, and learns nothing about another racer's approach or about the review.
2. Each racer iterates on its own solution to close gaps on metrics where it trails, passes all tests including the new common ones, and commits its draft (`round-2`). A racer does not need to win every metric to submit Draft 2; it needs measurable improvements or a brief note explaining why it kept Draft 1.
3. Wait for all active racers to report back.
4. Run the clean-worktree, SHA, and no-gaming checks, tag each verified SHA, rerun tests and benchmarks on every racer, and save `<race-dir>/round-2.json`.
5. Run the [regression gate](#regression-gate) with the cross-run and your own probing. Round 3 is the code review for these drafts, so start no reviewers here. Hold any new tests for the Round 4 brief.
6. Render the Round 2 chart using the same script, and record the racers' ranking: drafts that pass every common test first, then by the effective metric priority.

## Round 3: Cross-review and regression gate

1. Export each racer's committed diff against `<base-sha>` into `<race-dir>/round-2-diffs/<racer>.patch` using `git diff --binary <base-sha>..<racer-head>` so every new and modified file is included.
2. Send each active racer thread [references/round-3-brief.md](references/round-3-brief.md) pointing to all other racers' patches alongside its own worktree. Each racer reviews the other implementations, flags bugs or regressions, and notes ideas worth borrowing or avoiding. Remind each racer not to spawn sub-agents or council reviewers.
3. Wait for all active reviews to return and save them in `<race-dir>/round-3-reviews.md`.
4. Run the [regression gate](#regression-gate) on the Round 2 drafts with the findings from these reviews.
5. **Early exit check.** If every Round 2 draft passes every common test and no racer identifies an idea worth borrowing, skip Rounds 4 and 5 and pick the winner.

Round 3 is done when every active racer has submitted its cross-review and the gate is done.

## Round 4: Synthesis

1. Send each active racer thread [references/round-4-brief.md](references/round-4-brief.md) with:
   - the effective metric priority from `goal.md`,
   - the new regression tests from the Round 2 and Round 3 gates, with their labels,
   - the Round 3 reviews written about its own solution, and
   - a prompt to revisit its own Round 3 notes for strong ideas from other racers.
2. Racers keep feedback and borrowed ideas only when they make sense, pass all existing and newly added tests, and measurably improve results under the effective metric priority without bloating bundle size or memory for tiny gains. Each racer commits its draft (`round-4`).
3. Wait for all active racers to report back.
4. Run the clean-worktree, SHA, and no-gaming checks, tag each verified SHA, rerun the full test and benchmark suites on every racer, and save `<race-dir>/round-4.json`.
5. Run the [regression gate](#regression-gate) with the cross-run and your own probing, record the ranking the same way as in Round 2, and render the Round 4 chart.
6. **Decide on Round 5.** Borrowed ideas and large corrections are new code that no one has reviewed. A **contender** is a draft you would shortlist as the winner. Run Round 5 when any of these is true:
   - The leader changed since Round 2, or any racer moved two or more places.
   - A contender replaced its main mechanism, with its own redesign or a borrowed one.
   - A contender's primary metric moved by more than 10% of its Round 2 value, in either direction.
   - A contender fails a common test.

   Otherwise go straight to picking the winner, where the full council reviews only that draft. Tell the user which way you went and which condition decided it.

## Round 5: Review the borrowing (conditional)

1. Export each racer's Round 2 to Round 4 changes with `git diff --binary <round-2-sha>..<round-4-sha>` into `<race-dir>/round-4-diffs/<racer>.patch`. A racer that kept an earlier draft uses that draft's SHA.
2. Send each active racer thread the review message in [references/round-5-brief.md](references/round-5-brief.md). Racers check how the others borrowed ideas and answered feedback. Save the replies in `<race-dir>/round-5-reviews.md`.
3. Run the [regression gate](#regression-gate) on the Round 4 drafts with those findings. If the reviews and the gate turn up nothing a contender should fix or borrow, stop here and pick the winner.
4. Send each racer the repair message from the same file, with the new tests and the reviews of its own draft. This round repairs, simplifies, and refines. Optimizations are welcome when a racer borrows them or they follow from a fix. Racers keep their current approach, because a new one would reach the council with no cross-review. Each racer commits `round-5`, or keeps `round-4` when it has nothing to change.
5. Run the clean-worktree, SHA, and no-gaming checks, tag each verified SHA, rerun the full test and benchmark suites, save `<race-dir>/round-5.json`, run the gate once more with the cross-run (saving any new tests as `round-5-final-tests.patch`), and render the Round 5 chart.

Round 5 is the last round. Anything still open goes to winner selection and the council.

## Pick the winner

Compare all passing candidates across rounds, including earlier commits if a racer's later draft regressed on bundle size, memory, or complexity for a minor gain. Every shortlisted SHA must pass the full final test suite and every common test from every gate. If the best draft fails only a common test found after its last round, and the fix is small, integrate it and fix it yourself in a separate commit before locking metrics. The council then reviews that fix. If no candidate can pass, keep `<base-sha>` and report the failures.

- **Clear winner:** confirm the working branch is still at `<base-sha>`, integrate the complete `<base-sha>..<winning-sha>` change (via squash merge or `git diff --binary <base-sha>..<winning-sha>` applied cleanly), verify the resulting tree matches `<winning-sha>`, apply any `<race-dir>/round-<n>-tests.patch` the winning tree does not already contain, commit the integrated winner on the working branch, rerun all tests and benchmarks locally, and record the **locked-in metrics** in `<race-dir>/winner.md`.
- **Close call:** if two or more meaningfully different passing solutions trade off key metrics (for example, one is faster on edge cases while another is much smaller in bundle size), pause and ask the user to choose with a short comparison brief before integrating, locking metrics, and starting council.

## Final fresh council review

1. Load and follow the `council` skill to run a fresh, independent code review on the integrated winning solution. Start fresh reviewers. Do not reuse racer threads or the Round 1 reviewers, and leave the Round 1 findings out of the briefs. Pass `<start-sha>` as the review base (so council reviews both the baseline tests and the winning optimization) and the original goal from `goal.md`.
2. Evaluate every council finding against the locked-in metrics:
   - Preserve locked-in metrics whenever possible.
   - Never code golf unrelated or existing code to buy bundle-size headroom.
   - If fixing a genuine correctness or maintainability issue requires sacrificing a locked-in metric, apply the clean fix and document the exact metric change and why it was required.
3. After any code change from council, rerun the full test suite and benchmark suite. If any metric changed, render an updated final chart. If council reaches its round cap with open findings, report both sides to the user.

## Final report and cleanup

Write the full report to `<race-dir>/report.md` and deliver it in the thread following [references/reports.md](references/reports.md): benchmark progression across all rounds, final locked-in metrics, how the winning solution works, tradeoffs kept and rejected, contrived tests the winner fails, which racer/model and round each adopted idea came from, and any metric delta from the final council review.

Export any remaining round patches to `<race-dir>/` before cleanup, then clean up temporary race worktrees. Ask the user before deleting racer branches or tags so referenced SHAs stay reachable until they are done with them.

## Optional retro

If the parent agent or any racer hit recurring friction that looks easy to fix for future runs (for example, missing test or benchmark scripts, unclear repo instructions, flaky setup, or gaps in `bot-race` itself), load and follow the `retro` skill. Present concrete environment or skill fixes with evidence from the race, and wait for the user to choose which ones to apply.

## Lifecycle

```mermaid
flowchart TD
    P["Prepare (preflight, commit baseline TDD tests, benchmark, chart script)"] --> R1["Round 1: Blind solve (isolated worktrees)"]
    R1 --> C1["Benchmark, then one council review (scores for the parent and user only)"]
    C1 --> G1["Regression gate (common and contrived tests)"]
    G1 --> R2["Round 2: Blind iteration (benchmarks, new tests, areas of concern)"]
    R2 --> G2["Benchmark + regression gate (cross-run, no reviewers)"]
    G2 --> R3["Round 3: Racers review each other's code"]
    R3 --> G3["Regression gate"]
    G3 --> E{"Failing common tests or ideas worth borrowing?"}
    E -->|No| W
    E -->|Yes| R4["Round 4: Synthesize feedback + borrow ideas"]
    R4 --> G4["Benchmark + regression gate (cross-run)"]
    G4 --> D5{"Ranking shifted, or a contender changed heavily or fails a common test?"}
    D5 -->|No| W{"Clear winner across rounds?"}
    D5 -->|Yes| R5["Round 5: Review the borrowing, gate, then repair"]
    R5 --> W
    W -->|Yes| L["Integrate full diff + lock metrics"]
    W -->|Close call| U["Ask user to pick with tradeoff brief"]
    U --> L
    L --> C["Fresh full council on the winner only (preserve metrics, no code golf)"]
    C --> F["Final chart + full report + worktree cleanup"]
    F --> RF{"Fixable friction?"}
    RF -->|Yes| RT["Optional retro (propose fixes for approval)"]
    RF -->|No| D["Done"]
    RT --> D
```
