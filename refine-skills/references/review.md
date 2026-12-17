# Review and measurement

## Audit the entire shipped skill

Inventory descriptions, entry points, references and shared dependencies. Trace each common consumer task from description to heading to the exact file that answers it. Check for dead links, duplicate explanations, obsolete version claims and references that no entry point reaches.

Compare the revision against a frozen baseline. Report entry points and references separately, then their combined size. Count shared files once. Include frontmatter and use the same units on both sides. A smaller entry point can still ship more text or require more reads.

## Check the consumer experience

Run the repository's maintainer checks. Inspect the packed or installed files, resolve every link and type-check examples against public exports. Verify JSDoc survived the declaration build. Confirm the registration, setup and cleanup shown in examples work in the target environment.

Read the entry point without its references. Can an agent solve an ordinary ticket, spot a risky exception and identify the right file for a deeper question? Then read that file alone with the task in mind. Remove background it can inherit from the entry point and add any missing steps needed to finish the task.

## Use evidence to choose the next edit

For a requested benchmark, use the `create-evals` skill. Keep the package version fixed and compare outcomes on the same tasks. Isolate description changes from content changes when attribution matters.

| Evidence | Next check |
| --- | --- |
| The agent misses the library entirely | Inspect the visible skill index and delivery mechanism. |
| The skill opens but the needed reference stays closed | Add the missing task term or concrete contrast beside the link. |
| The agent reads a declaration and guesses an option's behavior | Check the emitted JSDoc and document the default and exception there. |
| The result works but repeatedly bypasses a useful feature | Try one short example of that feature and measure API choice separately. |
| Several reasonable solutions fail | Revisit the ticket and grader before adding another instruction. |
| More guidance hurts one model | Inspect its actual failures and tool reads. Test a smaller change before generalizing across effort levels. |

Report what changed, what stayed and why. Separate verified findings from hypotheses. Retain guidance that protects users from rare, costly mistakes even when a small benchmark cannot measure its value.
