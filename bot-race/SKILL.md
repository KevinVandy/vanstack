---
name: bot-race
description: Run a blind multi-model optimization race across isolated worktrees with shared benchmarks, cross-review, visual charts, and a fresh council review.
disable-model-invocation: true
---

# Bot race

Run isolated sub-agents from different models against the same optimization goal, score them on a shared benchmark across four structured rounds, pick the winner, and verify it with a fresh `council` review.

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

- **Worktree flow and preflight.** Before committing baseline tests, verify the host supports isolated worktrees and persistent follow-up threads (for example, `delegate_task` with `isolation: "worktree"` and `t3_thread_send` in T3 Code); if unavailable, report the missing capability and stop. Start each racer from `<base-sha>` and keep each racer's thread alive across rounds 1 to 4.
- **Race directory.** Keep temporary race artifacts (benchmark script, per-round JSON results, exported patches, chart generator, HTML charts) in a dedicated directory outside tracked repo files, such as `/tmp/bot-race-<id>/`. Never commit race artifacts to the repository.
- **Git hygiene.** Commit baseline tests on the base branch as `<base-sha>` before Round 1. Racers add new commits per round (subjects `round-1`, `round-2`, `round-4`) and never amend or rebase. Before measuring any round, verify `git -C <worktree> status --short` is empty and `HEAD` equals the reported SHA (otherwise send it back or mark `FAIL`), then tag the verified SHA (`bot-race/<id>/<racer>/round-<n>`) and record it in `round-<n>.json`. Export Round 3 diffs with `git diff --binary <base-sha>..<racer-head>`.
- **Depth limit.** Stay strictly 1 sub-agent deep for the entire race. Racers never spawn sub-agents or council reviewers, including during Round 3 code reviews.
- **Blind until Round 3, neutral labels until the end.** Share only benchmark numbers after Round 1, and share code only in Round 3. Use the neutral labels from the roster (`Racer A`, `Racer B`, and so on) in Round 1 to 4 tables, charts, and briefs so cross-reviews are not biased by model identity. Reveal the model mapping in the final report.
- **No benchmark gaming.** Record protected paths (existing tests, size-limit configs) in `goal.md`. Before measuring each round, verify `git diff --stat <base-sha>..<sha> -- <protected paths>` is empty and confirm the benchmark script checksum is unchanged.
- **Consistent visuals.** After each benchmark (Round 1, Round 2, Round 4, and final if council changes metrics), render a visual chart in the thread using [references/reports.md](references/reports.md) with consistent layout and series colors across rounds.

## Roster

The roster sets the number of racers. Take it from the first source that applies:

1. **The user's instructions.** They can name the models, the count, or both. For a count alone, take models from the top of the `model-choice` multi-model roster, and start again from the top when the count is larger than the roster. Racers on the same model still get their own worktree, thread, and label.
2. **The `model-choice` multi-model roster**, one racer per row, at its `bot-race` effort.

Before Round 1, give each racer the next letter (`Racer A`, `Racer B`, and so on) and record the label, provider, model, and effort in `<race-dir>/roster.md`. Labels stay fixed for the whole race. Keep this file's path and contents out of racer briefs.

Use the `model-choice` skill's fallbacks if a provider or model is unavailable, and note any substitutes in the report.

Keep every healthy racer in all rounds. If a provider errors out or becomes unreachable mid-race, retain that racer's last verified commit SHA, continue with the remaining active roster, and report the incomplete round. If only 1 active racer remains, skip Round 3 cross-review; if 0 remain, stop and report the outage.

## Prepare

1. **Define the goal.** Write `<race-dir>/goal.md` with the exact target, in-scope files, protected paths (existing tests and size-limit configs), constraints, and effective metric priority (keeping correctness #1). For a published library that cannot take a breaking change, state explicitly that the public API must stay backward-compatible.
2. **Protect correctness first.** Inspect `git status --short` (both working tree and index) before making changes. Preserve unrelated work and resolve any overlapping edits with the user. Record pre-race `HEAD` as `<start-sha>` on the working branch. Inspect the target area for missing coverage and edge cases, add TDD regression tests for existing behavior, stage only the approved baseline files, and commit them on the working branch as `<base-sha>` so every racer worktree starts from the same safety net. Keep the working branch at `<base-sha>` until winner integration.
3. **Build the benchmark.** Write a reproducible benchmark in `<race-dir>/` that runs via its absolute path against any worktree directory (without copying files into worktrees) and verifies it loads that worktree's freshly built output rather than a stale shared build. Measure the primary goal metric plus performance/speed, bundle size (when shipping library code), and memory usage (when applicable) if those three are not already part of the goal. Include warmups, repeated samples aggregated by median, consistent build and runtime settings, an observed noise floor (treat differences within noise as ties), and mixed/adversarial workloads (plus differential checks against baseline behavior when feasible).
4. **Set up the chart script and record the baseline.** Copy [scripts/render-chart.mjs](scripts/render-chart.mjs) into `<race-dir>/render-chart.mjs` and adapt it to the benchmark's metrics. Run the full test suite and benchmark on `<base-sha>` and save baseline numbers to `<race-dir>/baseline.json`. The baseline test suite must pass before Round 1 (or record any pre-existing unrelated failures explicitly under a fixed eligibility rule).

Prepare is done when `<base-sha>` has the committed baseline tests passing, the benchmark runs cleanly from any worktree via one command, and baseline numbers are saved.

## Round 1: Blind solve

1. Launch all racers in parallel in isolated worktrees using [references/round-1-brief.md](references/round-1-brief.md) and verify each worktree starts at `<base-sha>`. Include the effective metric priority from `goal.md` and the recorded baseline benchmark results so racers do not re-run the baseline before starting, tell each racer that other smarter engineers around the world are working on the same problem, and tell them to stay ready for next instructions.
2. Racers only return once all tests pass and their draft is committed (`round-1`) with all new and modified files staged. If a racer hits a genuine blocker, it reports the failure honestly rather than weakening tests.
3. Wait for every active racer to report back. Run the clean-worktree, SHA, and no-gaming checks, tag each verified SHA, run the test and benchmark suites on the same machine (with no competing heavy test runs during timing), and mark any failing draft `FAIL` (ineligible to win).
4. Save Round 1 measurements to `<race-dir>/round-1.json` and render the Round 1 chart in the thread ([references/reports.md](references/reports.md)).

## Round 2: Blind iteration

1. Send each active racer thread [references/round-2-brief.md](references/round-2-brief.md) with **only the Round 1 benchmark results** (no code, diffs, or implementation notes from other racers).
2. Each racer iterates on its own solution to close gaps on metrics where it trails, passes all tests, and commits its draft (`round-2`). A racer does not need to win every metric to submit Draft 2; it needs measurable improvements or a brief note explaining why it kept Draft 1.
3. Wait for all active racers to report back.
4. Run the clean-worktree, SHA, and no-gaming checks, tag each verified SHA, rerun tests and benchmarks on every racer, save `<race-dir>/round-2.json`, and render the Round 2 chart using the same script.

## Round 3: Cross-review and regression gate

1. Export each racer's committed diff against `<base-sha>` into `<race-dir>/round-2-diffs/<racer>.patch` using `git diff --binary <base-sha>..<racer-head>` so every new and modified file is included.
2. Send each active racer thread [references/round-3-brief.md](references/round-3-brief.md) pointing to all other racers' patches alongside its own worktree. Each racer reviews the other implementations, flags bugs or regressions, and notes ideas worth borrowing or avoiding. Remind each racer not to spawn sub-agents or council reviewers.
3. Wait for all active reviews to return and save them in `<race-dir>/round-3-reviews.md`.
4. **Regression test gate.** Read every reported bug or edge case. For any real regression that lacks a test, write the regression test in a new test file (so it will not conflict with racers that edited existing test files) and save it as `<race-dir>/round-3-tests.patch`. Verify the patch passes on `<base-sha>` first, then test each Round 2 commit against it in a disposable temporary checkout (never dirtying the live racer worktrees) to record which Round 2 drafts fail it.
5. **Early exit check.** If Round 3 finds zero untested regressions and no racer identifies an idea worth borrowing, skip Round 4 and proceed directly to winner selection.

Round 3 is done when every active racer has submitted its cross-review and every confirmed untested regression has a concrete test.

## Round 4: Synthesis and winner selection

1. Send each active racer thread [references/round-4-brief.md](references/round-4-brief.md) with:
   - the effective metric priority from `goal.md`,
   - any new regression tests from Round 3 (path to `<race-dir>/round-3-tests.patch` to apply and pass),
   - the Round 3 reviews written about its own solution, and
   - a prompt to revisit its own Round 3 notes for strong ideas from other racers.
2. Racers keep feedback and borrowed ideas only when they make sense, pass all existing and newly added tests, and measurably improve results under the effective metric priority without bloating bundle size or memory for tiny gains. Each racer commits its final draft (`round-4`).
3. Wait for all active racers to report back.
4. Run the clean-worktree, SHA, and no-gaming checks, tag each verified SHA, rerun the full test and benchmark suites on every racer, save `<race-dir>/round-4.json`, and render the Round 4 chart.
5. **Pick the winner and lock metrics.** Compare all passing candidates across rounds, including earlier round commits (`round-1` or `round-2`) if a racer's Round 4 regressed on bundle size, memory, or complexity for a minor gain. Every shortlisted candidate SHA (including earlier round commits) must pass the full final test suite, including any Round 3 regression tests, before selection. If no candidate passes, keep `<base-sha>` and report the failures.
   - **Clear winner:** confirm the working branch is still at `<base-sha>`, integrate the complete `<base-sha>..<winning-sha>` change (via squash merge or `git diff --binary <base-sha>..<winning-sha>` applied cleanly), verify the resulting tree matches `<winning-sha>`, apply `<race-dir>/round-3-tests.patch` only if the winning tree does not already contain it, commit the integrated winner on the working branch, rerun all tests and benchmarks locally, and record the **locked-in metrics** in `<race-dir>/winner.md`.
   - **Close call:** if two or more meaningfully different passing solutions trade off key metrics (for example, one is faster on edge cases while another is much smaller in bundle size), pause and ask the user to choose with a short comparison brief before integrating, locking metrics, and starting council.

## Final fresh council review

1. Load and follow the `council` skill to run a fresh, independent code review on the integrated winning solution. Do not reuse racer threads for this review. Pass `<start-sha>` as the review base (so council reviews both the baseline tests and the winning optimization) and the original goal from `goal.md`.
2. Evaluate every council finding against the locked-in metrics:
   - Preserve locked-in metrics whenever possible.
   - Never code golf unrelated or existing code to buy bundle-size headroom.
   - If fixing a genuine correctness or maintainability issue requires sacrificing a locked-in metric, apply the clean fix and document the exact metric change and why it was required.
3. After any code change from council, rerun the full test suite and benchmark suite. If any metric changed, render an updated final chart. If council reaches its round cap with open findings, report both sides to the user.

## Final report and cleanup

Write the full report to `<race-dir>/report.md` and deliver it in the thread following [references/reports.md](references/reports.md): benchmark progression across all rounds, final locked-in metrics, how the winning solution works, tradeoffs kept and rejected, which racer/model and round each adopted idea came from, and any metric delta from the final council review.

Export any remaining round patches to `<race-dir>/` before cleanup, then clean up temporary race worktrees. Ask the user before deleting racer branches or tags so referenced SHAs stay reachable until they are done with them.

## Optional retro

If the parent agent or any racer hit recurring friction that looks easy to fix for future runs (for example, missing test or benchmark scripts, unclear repo instructions, flaky setup, or gaps in `bot-race` itself), load and follow the `retro` skill. Present concrete environment or skill fixes with evidence from the race, and wait for the user to choose which ones to apply.

## Lifecycle

```mermaid
flowchart TD
    P["Prepare (preflight, commit baseline TDD tests, benchmark, chart script)"] --> R1["Round 1: Blind solve (isolated worktrees, 1 sub-agent deep)"]
    R1 --> B1["Verify + Benchmark + Chart (Round 1)"]
    B1 --> S1["Share results only (no code)"]
    S1 --> R2["Round 2: Blind iteration on lagging metrics"]
    R2 --> B2["Verify + Benchmark + Chart (Round 2)"]
    B2 --> R3["Round 3: Cross-review committed diffs (no nested sub-agents)"]
    R3 --> G{"Untested regressions found?"}
    G -->|Yes| T["Parent writes + verifies regression tests"]
    G -->|No| E{"Ideas worth borrowing?"}
    E -->|No| W
    E -->|Yes| R4
    T --> R4["Round 4: Synthesize feedback + borrow ideas"]
    R4 --> B4["Verify + Benchmark + Chart (Round 4)"]
    B4 --> W{"Clear winner across rounds?"}
    W -->|Yes| L["Integrate full diff + lock metrics"]
    W -->|Close call| U["Ask user to pick with tradeoff brief"]
    U --> L
    L --> C["Fresh council review (scoped to base-sha, preserve metrics, no code golf)"]
    C --> F["Final chart + full report + worktree cleanup"]
    F --> RF{"Fixable friction?"}
    RF -->|Yes| RT["Optional retro (propose fixes for approval)"]
    RF -->|No| D["Done"]
    RT --> D
```
