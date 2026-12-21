# Reviewer briefs

Fill in the placeholders. Each brief goes to a fresh task, so it must stand alone. Give the reviewer the diff and the request, and leave out your own conclusions.

## Round 1

```text
Review only. Do not edit, commit, push, comment on GitHub, or start sub-agents.
Repo: <absolute path>
Base: <sha>. Diff with `git diff <base>`, plus untracked files from `git status --short`.
Intent: <the request or spec, 1-3 sentences, with the issue link if any>
Out of scope: <what this change deliberately leaves alone>
Checks: <results; name any that were missing or already failing>
Extra focus: <this reviewer's focus>
Focus guide: <absolute path to the focus skill's SKILL.md; read it and apply it to this review. Omit this line when the focus names no skill.>

Review on two axes. Standards: the project's documented rules (AGENTS.md, CLAUDE.md, CONTRIBUTING.md, standards docs) and maintainability problems the diff adds. Spec: whether the change does what the intent asks, without missing behavior or unrelated scope.
Read surrounding code and callers. Find real bugs, broken callers, and mismatches with intent. Skip style that tooling already reports.
Favor the smallest change. Flag unneeded code, guards, and low-value or redundant tests, and say whether to delete, trim, or fold them.
Ask for a test only when you name the realistic regression and why existing checks miss it. Do not deduct for a missing permanent test on a narrow fix or UI polish when the change is otherwise proven.

Severity: blocker (the intent is broken), should (a real bug callers will hit), nit (everything else).
Reply in this format:
VERDICT: APPROVE or CHANGES
SCORE: <n>/10
F1 [blocker|should|nit] [standards|spec] <file>:<line> <issue>. Fix: <suggestion>
```

## Reflection

Send the round 1 brief, then append:

```text
<n> reviewers reviewed this change. Their findings follow, labeled by reviewer.

<reviewer A findings>
<reviewer B findings>
<reviewer C findings>
<one block per remaining reviewer>

For each finding from the other reviewers, reply CONFIRM, DISPUTE, or REFINE with the code that supports your answer. Then list any new findings their work led you to, in the round 1 format. Finish with your VERDICT and SCORE, revised if your view changed.
```

## Later rounds

Send the round 1 brief with `Base` set to the commit the previous round reviewed, then append:

```text
This is round <n>. Since the last review:
Fixed: <finding ID, the fix, and the proof>
Disputed: <finding ID and the evidence>
Declined: <finding ID and the one-line reason>

Review only the changed code and the findings still open. Mark each earlier finding `resolved` or `still open: <reason>`. Number any new findings after the last ID. Finish with VERDICT and SCORE.
```
