---
name: upgrade-packages
description: Upgrade npm dependencies safely in a repository, or investigate why a package is held back.
---

# Upgrade packages

Upgrade the requested dependencies as far as is safe without major refactors. Follow the target repository's instructions, preserve unrelated work, and honor its pins and holds. If asked only about a hold, investigate and answer without starting an upgrade.

## 1. Set up
Read the repository's AGENTS.md, CONTRIBUTING and dependency guidance first. Inspect the working tree, package manifests, lockfile, workspace configuration, packageManager field, and relevant scripts. Use the repository's required package manager and version; do not assume a particular pnpm version or setup.

Follow the repository's branch or worktree policy and the make-code-changes skill when applicable. Do not overwrite unrelated work, copy secrets or environment files automatically, or delete an existing branch.

## 2. Take stock
Inventory outdated dependencies and advisories using the repository's tooling. For pnpm workspaces, use the repo's documented commands or appropriate recursive outdated and audit checks. Record failures or unavailable registry data instead of guessing.

Find holds, pins and upgrade notes in the repository's documented sources, manifests and workspace configuration. Re-check their reasons and unblock conditions, including exact pins that an outdated report may miss. Respect release-age policy, peer ranges, supported runtimes and the requested package scope. Report out-of-scope advisories rather than silently broadening the upgrade. Lift a hold only when its documented unblock conditions are met, repository policy permits it, and the upgrade is in scope; otherwise retain and report it.

## 3. Sort and apply
Patch and minor updates are candidates, not automatic approvals. Read changelogs across the full version range for majors and 0.x minors; inspect affected API usage and peer requirements. Upgrade only when the needed fixes are small and local. Hold changes requiring a major refactor or conflicting peer range and explain why.

Choose versions according to the repository's policy. Check stable dist-tags as well as semver rather than assuming the highest published version is the intended latest. Respect release-age restrictions and record versions refused by policy. Move related package families together where compatible.

Update only the intended packages with the repository's package manager, preserving its exact-pin or range conventions and updating the lockfile. Do not run a blanket latest update that moves held or unrelated packages. Do not add packages merely because they are available.

Follow the repository's rules for overrides, including overrides in workspace configuration. Do not add, remove or change an override without understanding the reason, constraints and advisory; document any justified change. Prefer fixing a vulnerability through the direct dependency or its parent when appropriate.

## 4. Validate and fix
Run the repository's required checks on the final code using its documented scripts: relevant lint, typecheck, build, unit and integration tests. Run the appropriate end-to-end and browser checks when required or relevant, using the repository's own instructions. Do not assume a particular port, sign-in flow or credential source.

Fix regressions caused by the upgrades. Investigate failures against a suitable baseline without disturbing unrelated work; distinguish pre-existing failures, flaky tests and blockers. If a fix grows beyond a small local change, revert that upgrade and record a hold. Report checks that could not run and why.

## 5. Update notes and report
If the repository maintains a hold or pin reference, update it according to its conventions with confirmed changes, reasons and future unblock conditions. Do not assume a specific reference file exists or invent repository policy.

Report each package changed with from/to versions and changelog links for majors and 0.x minors; code changes and why; holds lifted, added or retained; advisories fixed and remaining; versions blocked by release-age policy; check results, warnings and open questions. If nothing changes, say so and include the checks performed.

An unattended run should make conservative decisions within the requested scope and report unresolved questions, not bypass repository rules. Commit or open a pull request only when requested and follow the repository's workflow.

## 6. Keep run history
On every run, save a dated Markdown report under `.tasks/upgrade-packages/reports/` in the repository's primary checkout. When running in a linked or temporary worktree, use `git worktree list --porcelain` to identify the primary checkout and write there, not in the disposable worktree. Create the directory if needed; use a unique timestamped filename and never overwrite prior reports. If no primary checkout is available or writable, report the failure and intended path rather than silently losing the report.

At the start of each run, read the latest report for context and re-check its holds, blockers and findings against current repository guidance, manifests and registry data. Treat old reports as history, not authority. Include the run time, repository and scope, changes and decisions, unresolved holds, validation results and next steps in the file, even if nothing changed. Do not include secrets. Mention the saved path in the final response. Do not automatically delete old reports; leave cleanup to the user. If no earlier report exists, continue without one. Do not stage or commit reports, even if `.tasks` is not ignored.
