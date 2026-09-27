# fw-ui integration

Read the current files before editing; these paths are navigation aids, not a frozen implementation contract.

- `src/lib/monitoring/monitoring.ts`: SDK initialization, identity synchronization, flag subscription, and refresh.
- `src/lib/globals/featureFlags/FeatureFlagsContext.tsx`: provider, generic flag hook, and table compatibility hook.
- `src/lib/globals/featureFlags/featureFlagStore.ts`: remote snapshots, navigation timing, per-user development overrides, and persistence.
- `src/lib/globals/featureFlags/featureFlags.ts`: `FEATURE_FLAG_VALUES`, derived value types, persisted-value validation, and table fallback parser.
- `src/lib/globals/featureFlags/FeatureFlagsDevTool.tsx`: discovery, local editing, and PostHog links.
- `src/env/schema.ts` and `.env.example`: validated public settings, including the PostHog project page used for links.
- `e2e/monitoring.spec.ts` and `e2e/fixtures/monitoring.tsx`: real SDK with intercepted evaluation responses.

The initial Unified UI project is [Fast-Weigh Unified UI, 611038](https://us.posthog.com/project/611038/home). Confirm it against the current app configuration before creating a flag. Its initial table flag is `table-implementation`, with `ag-grid` and `tanstack-table` variants. This flag is an example, not a template for every future flag.

## Reading flags

`useFeatureFlag(key)` reads the route-applied PostHog value plus the current user's local development override. It returns a boolean, a variant string, or `undefined`. A consumer owns validation and its safe fallback. For example, a boolean feature that is safe to disable can use `useFeatureFlag("example-key") === true`; choose a fallback from the actual feature requirements.

Use this app hook when the dev panel must control the consumer. Direct SDK reads and PostHog React hooks bypass the app's separate override store and navigation timing. Preserve the table compatibility hook for existing consumers unless that migration is part of the request.

## Discovery and overrides

The panel discovers browser-evaluated keys from the SDK, including false evaluations. Add each app-integrated flag to `FEATURE_FLAG_VALUES` in `featureFlags.ts` so its supported values appear as predefined local override choices. Keep these choices synchronized with PostHog and derive the consumer type from the same tuple. Discovery still displays uncataloged flags. Refresh picks up newly returned flags; remote values apply on navigation, and local overrides apply immediately. Verify these behaviors in the current branch before relying on them.

Globally inactive or browser-excluded flags are not a project-wide catalog. Cataloged flags use their predefined choices. Uncataloged flags retain generic boolean overrides and typed-in variant keys because evaluations do not contain all configured variants. App consumers still validate variant values.

Flag IDs from evaluation metadata support direct detail links. Older responses without IDs use a project-scoped search link. The project URL is public configuration; a personal PostHog API key is never needed in the browser.

Identity uses tenant and user together. Preserve that isolation, stale-response rejection, production override exclusion, and safe behavior when browser storage is unavailable. The table defaults to AG Grid; that is table-specific behavior, not a global rule for new flags.
