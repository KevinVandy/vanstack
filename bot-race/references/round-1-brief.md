# Round 1 brief: Blind solve

Start each racer in a fresh isolated worktree from `<base-sha>` and fill in the placeholders.

```text
You are competing in a blind multi-model optimization race as Racer <A|B|C>. Other smarter engineers around the world are solving this same problem in parallel. Do your best work, verify everything, and stay ready for next instructions when you finish.

First step: run `git rev-parse HEAD` and confirm it equals `<base-sha>`. If it does not, stop immediately and report the mismatch without editing any files.

Rules:
- Read and edit only this worktree and its own branch. Do not inspect sibling worktrees or other branches (for example via `git log --all`).
- Do not spawn sub-agents, delegates, or council reviewers.
- Install dependencies inside this worktree. Do not symlink or copy `node_modules` from another checkout.
- Do not push, open PRs, or touch unrelated files.
- Do not game or overfit to the benchmark inputs, and do not weaken or skip existing tests or bundle-size limits.
- Return only after all tests pass. If you hit a genuine blocker you cannot solve, report the failure honestly instead of weakening tests.

Goal: <clear statement of the problem, target files, and constraints>
Public API: <preserve existing public API with no breaking changes, or state allowed API changes>
Base commit: <sha>
Race directory (read-only reference): <abs path, e.g. /tmp/bot-race-<id>>
Benchmark command: <exact command that targets this worktree>
Test command: <exact command>

Baseline benchmark results (already measured on base commit; use these as your reference instead of re-running the baseline):
<paste baseline benchmark numbers and pass status>

Metric priority (from goal.md; highest first, correctness always #1):
<paste effective metric priority from goal.md>

All five metrics matter. Slightly denser code is acceptable when it buys clear wins on metrics 1 to 4, while avoiding unreadable code golf. Reject lopsided trades (for example, doubling bundle size for a 2% speed gain).

Before reporting back:
1. Run the full test command and confirm all tests pass.
2. Run the benchmark command and record your numbers.
3. Check `git status --short`, remove any stray temporary files, stage all intended new and modified files, and add a new commit with subject `round-1` (do not amend or rebase).

Return:
- Commit SHA for `round-1`, summary of your approach, and changed/added files
- Your local test and benchmark numbers
- Key tradeoffs you made
```
