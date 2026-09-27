---
name: create-feature-flag
description: Create or connect a PostHog feature flag and implement its application hook, fallback, local developer controls, and verification. Use when adding a flag or putting existing behavior behind one.
---

# Create a feature flag

Complete both the PostHog configuration and the application integration. If the user requests only a plan or one side of the work, respect that scope and identify the remaining work.

## Define the contract

Inspect the target app's flag provider, consumer hooks, dev panel, and tests. Establish the flag key, boolean or multivariate type, variant keys, behavior for each value, safe fallback, and intended rollout audience. Infer these from the request and existing code; ask only for missing choices that affect behavior or audience.

Resolve the PostHog organization and project from the app's configuration and live connector before making changes. Search for the key first. Reuse a matching flag; if its behavior differs, resolve the conflict before changing it. For fw-ui, read [references/fw-ui.md](references/fw-ui.md).

Use current [PostHog documentation](https://posthog.com/docs/feature-flags/adding-feature-flag-code) and installed SDK types for APIs. Prefer the connected PostHog tools for project and flag operations. If access is unavailable, complete the code that does not depend on it and report the exact PostHog action still needed.

The contract is ready when each remote value, a missing evaluation, and a failed evaluation has a defined app behavior.

## Configure PostHog

Create or update the flag with the agreed key, description, variants, audience, and evaluation runtime. Include the purpose and associated issue in the description when available. Browser discovery requires an active flag eligible for browser evaluation; globally inactive or server-only flags may not appear in browser responses.

Keep initial exposure within the user's authorization. When no wider rollout is requested, target designated test identities or use a control-only rollout. Do not broaden an existing audience while adding code or testing the panel. Read the saved configuration back and retain the flag ID and direct project URL.

The PostHog setup is complete when the saved variants and targeting match the contract. Record any missing capability instead of silently replacing it with a broader rollout.

## Integrate the application

Use the app's existing flag hook and override store. Add a typed consumer hook or parser that recognizes the intended values and returns the safe fallback for unavailable or unsupported values. Keep rollout rules in PostHog; keep application behavior and fallback validation in code. Preserve the app's timing policy for remote changes, especially where a live switch could discard unsaved input.

Add the flag's supported values to the app's local value catalog and use that catalog for the override menu. Keep the keys and types synchronized with PostHog, and derive consumer types or validation from the catalog where practical. Automatic discovery can still show uncataloged flags, but it does not replace predefined choices for flags integrated into the app. Browser evaluations expose the selected value, not every possible variant. Treat changes to a flag's variants as a change to both PostHog and this catalog.

Local overrides must affect the same read path used by the new consumer. Preserve development-only, browser-local, user-scoped behavior and reset semantics. A local override must not change PostHog targeting. Keep personal API credentials outside browser code and public environment variables.

Include a link from the panel to the flag's PostHog detail page when the panel supports links. Verify the actual destination, not just the icon.

Integration is complete when the behavior is wired to the hook, the developer control affects that behavior, and the fallback is defined in code.

## Verify and report

Exercise the relevant cases:

- Each supported boolean or variant value selects the intended app behavior.
- Missing, failed, and unexpected evaluations produce the safe fallback.
- The flag appears in the panel through refresh or its required metadata entry.
- A local override changes the consumer; resetting it restores the remote value.
- Overrides survive a reload as intended, stay isolated across users, and do not apply in production.
- The PostHog link opens the correct project and flag.

Use existing unit and browser tests where practical. Test targeting with a designated identity; do not change a general rollout solely to prove the integration. Distinguish mocked SDK verification from live PostHog verification.

Report the flag key and URL, initial audience, hook usage, fallback behavior, code changes, and verification results. Identify incomplete remote setup or rollout explicitly. Follow the user's existing commit and PR instructions; creating a flag does not by itself authorize a production rollout or a merge.
