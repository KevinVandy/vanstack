# Pull request title

Use this exact shape:

```text
type(scope): Short specific title
```

Use the affected application, package, or system as a short lowercase kebab-case scope, for example `feat(router): Add route masking`. Derive it from the final diff and verified repository context. Omit the scope only when the repository's established convention does so.

Select the most specific type that describes the final diff:

- `feat` for a new user-facing capability, API, adapter, or newly supported framework or dependency version
- `fix` for a bug fix, including compatibility fixes
- `docs` for changes only to documentation, guides, examples prose, or doc config
- `perf` for a change whose main purpose is performance
- `refactor` for a code restructure with no behavior change
- `test` for adding or changing tests only
- `ci` for CI workflows and pipeline configuration
- `build` for build tooling, bundling, package exports, or dependency changes that do not add a capability
- `chore` only when no other type fits, such as repo housekeeping or release bookkeeping

Do not default to `chore`. If the diff spans types, pick the one a reviewer or changelog reader cares about most: `feat` or `fix` over `docs`, `test`, or `build`. If the repository's recent merged PR titles use a different convention, follow it.
