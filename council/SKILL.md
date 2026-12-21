---
name: council
description: Run a multi-model code review loop on a change, fix what holds up, and repeat until the reviewers approve. Use before opening a PR, for "council" or "council N", and when another skill calls for the council.
---

# Council

The council is a panel of read-only reviewers on different providers. You run them, verify their findings, fix what holds, and run them again. Only you decide what changes.

Each reviewer reviews the way the `code-review` skill describes: a Standards axis and a Spec axis. Load `code-review` before starting so you know what to ask for and how to judge the answers.

## Prepare

1. Fix what you already know about: open PR comments, failing checks, and known issues. Skip fixes to code the change is about to replace.
2. Run the repository's relevant checks and note any that failed before your change.
3. Fix the scope. Check `git status --short` and leave unrelated changes out; stop and ask if they overlap the change. Fetch, then record the base commit with `git merge-base HEAD origin/<base-branch>`. Use `HEAD` when only uncommitted work is under review.
4. Record the starting size with `git diff --shortstat <base>`.
5. When the change touches code a published library ships, measure it with the `bundle-size` skill. Put the table in the briefs' `Checks` line.

## Seat the council

Load the `model-choice` skill and take each reviewer's model and effort from its multi-model roster. Run the reviewers in parallel, each with its extra focus:

| Reviewer    | Extra focus                                                |
| ----------- | ---------------------------------------------------------- |
| Claude      | correctness                                                |
| Codex       | code quality                                               |
| Antigravity | performance and bundle size, using the `bundle-size` skill |
| Grok Build  | broken callers and regressions outside the diff            |

For a reviewer whose focus names a skill, put that skill's absolute `SKILL.md` path on the brief's `Focus guide` line. A reviewer on another provider may not have the skill installed.

The `model-choice` skill also covers how to start each one and what to do when a model or provider is unavailable. Run the council with the reviewers that remain and name the gaps in your report.

## Brief

Each reviewer sees only its brief. Build every brief from [references/reviewer-briefs.md](references/reviewer-briefs.md): the round 1 brief, the reflection brief, and the later-round brief. Each asks for a verdict, a score, and findings graded blocker, should, or nit.

## Reflect

After every reviewer finishes round 1, start a fresh task for each reviewer with the reflection brief and every reviewer's findings. Each reviewer confirms, disputes, or refines the others' findings. Reflection runs once, in round 1.

## Decide

You make the final call on every finding. Verify each one against the code before you accept it, and set its severity yourself. A rare edge case, a different code path, or a bare "add a test" is a nit, whatever the reviewer labeled it. Edit nothing until every reviewer has finished the round.

Pick one outcome per finding:

- **Fix** a finding that holds and fits the scope. Make the smallest fix, preferring to delete or narrow code over adding helpers, caches, or options. Prove the fix works. Keep a permanent test only when it clears the repository's testing bar (`tdd` skill). Fix every copy when the same problem appears elsewhere.
- **Dispute** a finding that is wrong, with evidence: a `file:line`, a test, or command output.
- **Decline** a nit or out-of-scope ask in one line, and list it as a possible follow-up.
- **Ask** the user when a finding needs a product decision, involves a meaningful tradeoff, or would expand scope. Show the finding, its impact, and the choices, and wait for an answer.

After the fixes, rerun the checks and `git diff --shortstat <base>`. When review fixes have grown the change meaningfully past its starting size, stop and check with the user before fixing more.

## Next round

Run another round when a blocker or `should` is still open, when behavior code changed after the last review, or when a reviewer is below the target score.

Start a fresh task for each reviewer with the later-round brief, not a follow-up message. The reviewer checks only the changed code and the open findings, and marks each earlier finding `resolved` or `still open`.

The council has passed when every reviewer returns `APPROVE` with no open blocker or `should`. For `council N`, every reviewer must also score at least `N/10`. Write `no score` when a reviewer omits one; never invent a score.

Stop at 3 rounds, or 5 when the change touches security, auth, permissions, data loss, or concurrency, or when the user asks for more. Stop early when a round raises only nits, or when your last edits were only docs, comments, formatting, or deleted tests. Running out of rounds is not a pass. Summarize both sides of each open disagreement in 2-3 lines and let the user decide.

## Report

Report in the thread using [references/report.md](references/report.md): reviewers and gaps, a score table, what you fixed, disputed, and declined, the diff size before and after, and checks you could not run.
