# vanstack

Personal agent skills for GitHub-based TypeScript and TanStack work. Each top-level directory is one skill and contains a `SKILL.md` entry point.

This repository began with selected material from [TAC-Insight/sharable-skills](https://github.com/TAC-Insight/sharable-skills) and is synced from it periodically. The issue and pull-request workflow has been adapted from Linear to GitHub Issues, and Fastweigh-specific skills and references are left out. Skills adapted from other sources, such as [mattpocock/skills](https://github.com/mattpocock/skills), [pstack](https://github.com/cursor/plugins/tree/main/pstack), and [t3dotgg/tstack](https://github.com/t3dotgg/tstack), have a `README.md` and `LICENSE` beside their `SKILL.md`. The README names the source and links to its upstream history, so you can check for updates.

## Install

Clone the repository to a stable location, then run the link script:

```sh
git clone https://github.com/KevinVandy/vanstack.git ~/Documents/vanstack
~/Documents/vanstack/link-skills.sh
```

The script symlinks each skill into the global skill folder of each agent host:

- Claude Code: `~/.claude/skills`
- Codex: `~/.codex/skills`
- Antigravity: `~/.gemini/config/skills`
- Grok Build in T3 Code, and Cursor: `~/.cursor/skills`
- Grok CLI: `~/.grok/skills`
- OpenCode: `~/.config/opencode/skills`

Run it again after you add, rename, remove, or pull a skill, because each skill needs its own link. It also removes links to skills that no longer exist. Restart active agent sessions afterward so they discover the change. To check the links without changing them, run `./link-skills.sh --check`.

T3 Code runs Grok Build through Cursor's SDK, so Grok Build reads Cursor's folders, not `~/.grok`. Grok Build, the Grok CLI, and OpenCode also read `~/.claude/skills`. The Grok CLI and OpenCode deduplicate skills by name, so the extra links are harmless.

The script skips a destination that exists and is not a symlink. Inspect it before you replace it.

### Global instructions

Agents skip a skill for work they believe they already know. Add these lines to each host's global instruction file so the two always-on skills load every time:

- Claude Code: `~/.claude/CLAUDE.md`
- Codex: `~/.codex/AGENTS.md`
- Grok CLI: `~/.grok/AGENTS.md`
- OpenCode: `~/.config/opencode/AGENTS.md`

```markdown
Before writing any prose for the user, load and follow the `unslop` skill.

Before changing application code, load and follow the `make-code-changes` skill.
```

Grok Build in T3 Code does not load any of these files. Add the lines to your user rules in Cursor's settings instead.

## Contribute

Create a branch, edit or add a skill, and use the agent host's validator when one is available. Open a pull request after testing the changed behavior.

Do not commit credentials, `.env` files, local recordings, or machine-specific cache files.
