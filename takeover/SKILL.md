---
name: takeover
description: Take over and finish someone else's pull request, branch, or agent thread while keeping their credit. Use when the user asks to take over, pick up, or finish existing work.
---

# Takeover

Take responsibility for finishing the original goal. Keep the original contributors' credit. Judge the existing implementation on its merits, whoever built it.

## Read the source

Read the source PR, branch, or thread in full: the goal, the diff, review findings, and any corrections the user made along the way. For a T3 Code thread, read it with `t3_thread_read`. Resolve the handoff to the actual code at the current head, and account for uncommitted work. Treat the handoff as context, not proof that anything works.

## Set up the continuation

By default, open a replacement PR. Create a new branch off the default branch, bring the original commits over with `git cherry-pick` so each keeps its author, and add your fixes as separate commits. When the user asks to continue in place or to stack on the original, do that instead. Leave the original PR and any unrelated work untouched unless the user authorizes changes to them.

## Bring it up to date

Merge the current base branch in, then check for drift in the base since the work started:

- Was the problem already solved or replaced?
- Did the APIs, types, schemas, or ownership boundaries it relies on change?
- Was the code it touches deleted, moved, or simplified on purpose?
- Would landing it restore old behavior or leave two ways to do the same thing?

When drift means the goal no longer holds, stop and report the evidence. When the goal holds but the design no longer fits, describe the smallest rework and get the user's agreement before rewriting.

## Finish the work

Load and follow the `make-code-changes` skill for the remaining work. Finish the original goal, not new features. Simplify where you can without dropping behavior the original intended. Before filing, check the source PR again, because it may have changed while you worked.

Verify the original failure and the realistic workflows yourself. Green mocked tests do not prove the user experience works. Note what you could not verify.

## Credit

Keep Git authorship and existing `Co-authored-by` trailers on the imported commits. In the PR description, credit the original contributors by GitHub handle and link the original PR. If the PR will be squashed, add a `Co-authored-by` trailer for each human contributor to the squash commit, using an identity you verified from their commits. Never guess an email.

## File and follow up

When the user wants a PR, follow the `create-pull-request` skill, then `babysit-pull-request`. Merge or close the original PR only when the user says to.

## Report

Report what you inherited, what you changed, how you verified it, how credit is preserved, and any decision left for the user.
