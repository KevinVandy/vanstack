---
name: babysit-pull-request
description: Watch an open pull request until it is ready to merge. Watches CI and review, fixes failed checks, triages AI review threads, and repeats after each push. Use after creating or pushing to a PR, and for "babysit", "watch", or "get this PR green".
---

# Babysit a pull request

Babysitting is a feedback loop: watch the PR, fix what it reports, push, and watch again. The loop ends when the PR is done, as defined below.

Push each round's fixes as the `update-pull-request` skill says: additive commits, a fetch before each push, and a metadata refresh after it.

## Watch

### In T3 Code

Use T3 Code's PR tools. Load them with ToolSearch. T3 Code replaces `gh pr checks --watch`, sleeps, and polling loops, so leave those unused.

1. Link the PR. Right after a PR is created, call `link_pull_request` with its URL.
2. Triage the checks and review threads that already exist. T3 wakes you only for events that arrive after the watch starts.
3. Push any fixes, call `watch_pull_request` with the PR URL, and end your turn.
4. T3 wakes you on a failed check, passed required checks, a new comment or review, or a merge conflict. Handle the event with the sections below, push, and end your turn again. The watch stays on between wakes, so call `watch_pull_request` only once.
5. A wake does not mean the PR is done. Compare the PR with the done list. When every item holds, call `unwatch_pull_request` and report.

### On another host

Use the host's PR watch tool when it has one. Otherwise, run `gh pr checks <number> --watch` in the background, and read the review threads again when it exits.

## Fix failed checks

For each failed check, read `gh run view <run-id> --log-failed`, fix the cause, and run the same command locally before pushing. Fix a failure even when main fails the same way. Rerun a job without changes only when its log shows an infrastructure failure, such as a network or runner error.

For a merge conflict, bring the base branch into the PR branch with a merge commit, resolve the conflict, and rerun the checks the resolution can affect.

## Triage AI review

AI reviewers are bot accounts such as CodeRabbit and GitHub Copilot. Read their threads, with the IDs needed to reply and resolve, through `scripts/review-threads.sh` in this skill's directory. Run it from the repository checkout:

```sh
rt=<this skill's directory>/scripts/review-threads.sh
"$rt" list <pr>       # unresolved threads that still apply
"$rt" reviews <pr>    # bot review bodies: nitpicks and outside-diff comments
```

Treat each finding as a claim to verify, not an instruction. For each one:

1. Read the code it cites and the callers it affects.
2. For a behavior claim, reproduce it with a failing test before fixing it (`tdd` skill).
3. Pick one outcome:
   - **Fix** a finding that holds and fits the PR's scope. Fix every copy when the same code or sentence appears elsewhere.
   - **Skip** a finding that is wrong, already handled, or asks for something the repository doesn't do.
   - **Ask** the user when the finding needs a product decision, involves a meaningful tradeoff, or would expand scope. Keep working on the rest while you wait.

After pushing, reply on each AI thread, then resolve it:

```sh
"$rt" reply <pr> <comment-id> "Fixed in <sha>. <one sentence on the fix>"
"$rt" reply <pr> <comment-id> "Skipping. <the reason>"
"$rt" resolve <thread-id>
```

When a reviewer answers your reply, triage the answer as a new finding.

Comments from people belong to people. Leave every reply, review, reaction, and resolution on a human thread to the user. Fix a human comment only when the user asks, and list open human threads in your report. Your own replies post under the user's account, so the script tags them `[you]`; a thread's starter shows whether it came from a bot or a person.

When AI code review suggests updating docs, be careful not to turn the documentation into a product spec. Guides are meant to be human readable, not a complete spec.

## Finish the round

Commit the round's fixes together and push. Then reply on the AI threads and resolve them. AI reviewers post a new round after each push, so return to the watch.

## Done

The PR is done when all of these hold:

- Every check passes on the current head commit.
- Each AI reviewer has finished reviewing the head commit, or has posted that it skipped the PR.
- Every AI review thread is fixed or skipped, with a reply.
- The title and description match the final diff.

Merge only when the user asks. Use the repository's merge method and pass `--match-head-commit <sha>`, so a commit pushed in the meantime is never merged unreviewed.

## Report

Return the PR link and the head commit. List which checks were fixed, which AI findings were fixed or skipped and why, and any open human threads. Name any check that is still pending or that you could not run.
