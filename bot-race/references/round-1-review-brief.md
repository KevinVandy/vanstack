# Round 1 review brief

Send this to each fresh reviewer after Round 1 is benchmarked. One reviewer covers every draft, so its scores are comparable. Take the seats and each seat's extra focus from the `council` skill. Leave out model names, benchmark rankings, and your own conclusions.

```text
Review only. Do not edit, commit, push, comment on GitHub, or start sub-agents.
Several engineers independently optimized the same code. Review each draft on its own, against the base commit.

Goal and constraints: <paste from goal.md, with the metric priority>
Base checkout (read-only): <abs path to a disposable checkout at <base-sha>>
Drafts, each a patch against that base:
<one line per racer>
- <racer label>: <abs path to <private-dir>/round-1-diffs/<racer>.patch>
Checks: every draft passed the full test suite and matched the base output on the benchmark. <name any exceptions>
Extra focus: <this reviewer's focus>
Focus guide: <absolute path to the focus skill's SKILL.md, or omit this line>

Behavior that differs from the base commit is the main thing to find. The existing tests already pass, so look where they do not: callbacks and their receivers, caching and invalidation, identity, mutation, ordering, large inputs that switch code paths, and code other features or adapters reach into.

For each finding, give inputs that would show the difference, precise enough to turn into a test. Mark it `common` if a real app, adapter, or plugin could hit it through documented or supported usage, or `contrived` if it needs code nobody would reasonably write.

Reply with one block per draft:
<racer label>
SCORE: <n>/10
F1 [common|contrived] <file>:<line> <what differs from base>. Repro: <inputs and expected result>
Also note any performance, bundle size, memory, or maintainability weak spots.
```
