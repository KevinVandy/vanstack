---
name: babysit-pull-request
description: Watch an open pull request until it is ready to merge. Watches CI and review, fixes failed checks, triages AI review threads, and repeats after each push. Use after creating or pushing to a PR, and for "babysit", "watch", or "get this PR green".
---

# Babysit a pull request

Babysitting is a feedback loop: watch the PR, fix what it reports, push, and watch again. The loop ends when the PR is done, as defined below.

Push each round's fixes as the `update-pull-request` skill says: additive commits, a fetch before each push, and a metadata refresh after it.

## Watch

Keep one watcher per PR and let it wake you. Use the first option the host supports. Never write your own `sleep` or polling loop.

### In T3 Code

Use T3 Code's PR tools. Load them with ToolSearch.

1. Link the PR. Right after a PR is created, call `link_pull_request` with its URL.
2. Triage the checks and review threads that already exist. T3 wakes you only for events that arrive after the watch starts.
3. Push any fixes, call `watch_pull_request` with the PR URL, and end your turn.
4. T3 wakes you on a failed check, passed required checks, a new comment or review, or a merge conflict. Handle the event with the sections below, push, and end your turn again. The watch stays on between wakes, so call `watch_pull_request` only once.
5. A wake does not mean the PR is done. Compare the PR with the done list.

Call `unwatch_pull_request` whenever you stop: the PR is done, you hand off, you are blocked, or you ask the user a question. A watch left on keeps waking the thread.

T3 alerts on merge conflicts but not on a `BEHIND` branch, so check the base branch yourself before calling the PR done (see Base branch).

### On another host

Use the host's own PR watch tool when it has one. Otherwise run `scripts/pr-wait` from this skill's directory:

```sh
<this skill's directory>/scripts/pr-wait <pr-number-or-url> [--repo owner/name] [--until ready|green|any-change]
```

It prints one line per new event: a failed check, finished checks, a new comment, review, or thread reply, an AI reviewer finishing, a base-branch move that touches the PR's files, a `BEHIND` or `DIRTY` merge state, or a merge or close. The default `--until ready` means checks are green, every AI reviewer seen on the PR finished on the head commit, and no AI thread is unresolved. Exit 0 means the condition holds or the PR merged. Exit 1 means it needs action. Exit 2 means bad input or another `pr-wait` already watches the PR.

In Claude Code, run it with the Monitor tool so each line wakes you. Elsewhere, run it in the background and read its output when it exits. Handle each event with the sections below, push, and start it again. Its state file means a restart reports only what arrived since the last run.

Fall back to raw `gh` only when neither works, for example when `python3` is missing: run `gh pr checks <number> --watch` in the background, then read the review threads and base branch again when it exits.

If watching fails on GitHub rate limits, check `gh api rate_limit --jq .resources.graphql`. While GraphQL is low, use REST endpoints such as `gh api repos/<owner>/<repo>/pulls/<n>` and `.../commits/<sha>/check-runs`.

### Quiet wakes

When a wake needs no action, end your turn without a message. Act only on checks and comments that are newer than the latest push.

## Fix failed checks

For each failed check, read `gh run view <run-id> --log-failed`, fix the cause, and run the same command locally before pushing. Fix a failure even when main fails the same way. Rerun a job without changes only when its log shows an infrastructure failure, such as a network or runner error.

## Base branch

Run `git fetch` and check the PR's merge state before calling it done. Merge the base branch into the PR branch when the state is `DIRTY` or `BEHIND`, or when new base commits touch this PR's files. Use a merge commit, since published history stays additive. Resolve any conflict, and rerun the checks the merge can affect.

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

Resolve a thread only after its reply posts. When a reviewer answers your reply, triage the answer as a new finding.

Keep the PR small. Prefer deleting or narrowing code over adding helpers or options. After each round, compare `git diff --shortstat <base>` with where the PR started. When review fixes have grown the PR meaningfully, stop and check with the user before fixing more.

Comments from people belong to people. Leave every reply, review, reaction, and resolution on a human thread to the user. Fix a human comment only when the user asks, and list open human threads in your report. Your own replies post under the user's account, so the script tags them `[you]`; a thread's starter shows whether it came from a bot or a person.

When AI code review suggests updating docs, be careful not to turn the documentation into a product spec. Guides are meant to be human readable, not a complete spec.

## Finish the round

Commit the round's fixes together and push. Then reply on the AI threads and resolve them. AI reviewers post a new round after each push, so return to the watch.

## Done

The PR is done when all of these hold:

- Every check passes on the current head commit.
- The branch is up to date with its base and has no conflicts.
- Each AI reviewer has finished reviewing the head commit, or has posted that it skipped the PR.
- Every AI review thread is fixed or skipped, with a reply.
- The title and description match the final diff.

When another PR or a base-branch change makes this one obsolete, stop watching and report it. Close it only when the user says to.

Merge only when the user asks. Use the repository's merge method and pass `--match-head-commit <sha>`, so a commit pushed in the meantime is never merged unreviewed.

## Report

Return the PR link and the head commit. List which checks were fixed, which AI findings were fixed or skipped and why, and any open human threads. Name any check that is still pending or that you could not run.
