---
name: tdd
description: Use for TDD, failing or regression tests, and small implementation chunks or bug fixes with a clear, inexpensive unit test path. Prefer Vitest; avoid E2E TDD for large new features.
---

# Test-driven development

Use TDD for small implementation chunks and bug fixes when a focused unit test can capture the behavior. Prefer Vitest unit tests in projects that use Vitest; otherwise use the existing unit test runner. Respect diagnosis-only requests.

## Choose the test scope

For standalone functions and other isolated logic with a practical unit test path, work one behavior at a time through the workflow below. Apply the same loop to small additions within a larger feature when useful.

For most E2E coverage, outline the intended scenarios before implementation and write the executable tests once the behavior works. Have relevant E2E coverage in place before opening a PR. Avoid E2E TDD for large new features. A focused E2E test can drive a small change, such as a bug fix, when an existing harness reproduces it cheaply and reliably and a unit test would miss the behavior. We still value e2e test coverage after the feature is built for the final PR, but they can be written after.

## Workflow

1. Identify the intended behavior and the smallest case that shows the gap.
2. Choose the narrowest existing test that exercises the real behavior, usually a Vitest unit test. Write one focused test that would catch the problem without copying implementation details.
3. Run it against the original code. Confirm it fails for the intended reason. If it passes or fails for another reason, correct the test or reproduction first.
4. Make the smallest in-scope code change that passes the test. Run the focused test again, then any nearby checks needed to catch a regression. Run the type check too: unit runners such as Vitest strip types without checking them, so a type error in a test file passes the test run.

In a test that calls a function thousands of times, count calls with a plain counter, not `vi.fn()`. A mock keeps every call's arguments until the test ends, and the heap growth makes large loops time out on CI.

If a useful automated test would require extensive setup, brittle mocks, slow infrastructure, unavailable production state, or unrelated fixture changes, use the closest executable check instead. State what it checks and why a lasting test was impractical. A script, command, browser reproduction, or focused integration check can provide the before-and-after signal.

Keep existing valid assertions intact. For flaky behavior, make the check deterministic where possible and record what signal it captures. Report the failing-before result, passing-after result, and any limits to the verification. If you could not observe a failing-before result, say so plainly.

Adapted from [pstack's TDD skill](https://github.com/cursor/plugins/blob/main/pstack/skills/tdd/SKILL.md). See [LICENSE](LICENSE).
