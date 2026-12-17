---
name: create-evals
description: Create or refine coding-agent evals, compare skills or API guidance, and investigate benchmark results across models and effort levels.
---

# Create evals

Start with the decision the results should change. Record the competing explanations and what evidence would distinguish them. Keep a planning request at the design stage. Building a runner and spending model quota are separate decisions.

## Choose the comparison

Read the repository's contributor instructions, existing evals, tests, public guides and installed package declarations. Reuse its test commands and fixture conventions. Mine real consumer bugs, review threads and migrations for cases where a reasonable implementation can go wrong.

For a library skill, install the same pinned package in every consumer project. Start with **no guidance vs the released skills** to measure the value of current guidance. When evaluating a revision, keep those baselines and add **API discovery only** and **candidate skills**. Discovery gets an inventory and paths to installed types, with no behavioral advice. Freeze the released descriptions, bodies and linked references together. Keep intermediate drafts out of the final comparison.

Hold public comments and types fixed across skill variants. To test improved API comments, compare the old and new declarations under the same discovery guidance. Verify the declarations match after stripping comments.

## Write tickets

Write what a developer would ask after reading a product ticket. Include observable outcomes, ownership boundaries and behavior to preserve. Keep API names, implementation hints and grading criteria out of the request unless the user would supply them.

- **Correct use.** Most tickets explicitly name the library. Require meaningful use and working behavior. Leave API selection open.
- **Adoption.** Repeat a representative subset with only the library request removed. Include both a fresh feature and existing code to change. Count working alternatives as functional successes. Report library use and working library use separately.
- **Restraint.** Include near misses where native behavior or a different tool fits. Check the requested outcome and unnecessary adoption independently.

Include an easy case to catch harm, cases where defaults suffice, cases that require exceptions and cases that combine features. Reserve fresh tickets to check whether revisions generalize.

## Test the grader

Keep prompts, starters, reference solutions and hidden checks separate. Derive expectations from the versioned public contract. When a guide, a type and runtime behavior disagree, reproduce the discrepancy before blaming the model.

Type-check and execute the result. Test both required effects and what must stay unchanged. Use a real browser or integration environment when simulation misses the behavior. Isolate generated code from credentials, network access and the working checkout.

Verify each grader accepts a known solution and a materially different valid implementation. Reject the unchanged starter and a plausible broken solution. Replay saved answers after grader changes. Report regrades separately from new generations. If two readings of a ticket are reasonable, clarify it and start a new comparison.

Score required behavior separately from preferred API choices, redundant options, manual implementations and unsolicited UI. Treat imports and text matches as evidence to inspect. An optional accessibility suggestion, a required accessibility behavior and a new settings feature deserve different judgments.

## Run and interpret

For calibration, full runs, recovery or reporting, follow [Run a paired comparison](references/paired-runs.md).

Use failures to decide where to intervene. Missed skill loads point to discovery or descriptions. Repeated mistakes after reading guidance call for inspecting the example, types, defaults and grader. Put facts specific to an option beside its declaration. Keep the common decision in the skill and move occasional detail to a clearly named reference.

Change one suspected cause at a time. Measure shipped bytes including references and what agents actually read. Let results decide how much to cut. Keep guidance that prevents consequential failures even when aggregate gains are small.
