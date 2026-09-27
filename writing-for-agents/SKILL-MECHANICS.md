# Skill mechanics

The skill-specific branch of [`writing-for-agents`](SKILL.md): frontmatter, discovery, dependencies, and router skills. Keep the main instruction in `SKILL.md` portable across agent hosts.

## Structure

A skill lives in a directory named for the skill. Its required entry point is `SKILL.md` with YAML frontmatter containing a lowercase hyphenated `name` and a concise `description`. Put conditional detail in `references/`, repeated deterministic work in `scripts/`, and output assets in `assets/` only when those resources earn their maintenance cost.

Codex may support optional product metadata in `agents/openai.yaml`. Claude and other hosts may ignore that file. Keep required behavior in `SKILL.md`, not in host-specific metadata.

## Discovery

The `description` is the skill's discovery pointer. State what the skill does and the distinct request branches that should load it. Keep the description short because the host may place it in context on every turn.

Automatic and explicit-only invocation controls are host-specific. In Codex and Claude Code, automatic discovery is the default. An explicit-only skill sets both controls so each host behaves the same: `policy.allow_implicit_invocation: false` in `agents/openai.yaml` for Codex, and `disable-model-invocation: true` in `SKILL.md` frontmatter for Claude Code. Each host ignores the other's control. Do not use other host-only frontmatter such as `argument-hint` in a portable skill.

## Skill dependencies

There is no portable skill-to-skill dependency field. State a required dependency as an instruction near the top of `SKILL.md`: "Before starting, load and follow the `<skill-name>` skill." Keep the dependency available in the same environment, and avoid copying its rules into the caller.

Tool dependencies are separate from skill dependencies. Declare them through host metadata only when the host supports that schema. Keep a fallback path in `SKILL.md` when the tool may be unavailable.

## Splitting by invocation

Split a skill when a branch has a distinct trigger and substantial instructions that most invocations do not need. Keep shared steps in the main skill and point to the branch from the exact condition that requires it.

## Router skills

Use a router skill when several related skills become hard to discover. The router names each child and the condition for loading it. It should not duplicate the child instructions or assume one host's invocation syntax.
