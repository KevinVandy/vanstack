# vanstack

Personal agent skills for GitHub-based TypeScript and TanStack work. Each top-level directory is one skill and contains a `SKILL.md` entry point.

This repository began with selected material from [TAC-Insight/sharable-skills](https://github.com/TAC-Insight/sharable-skills) and is synced from it periodically. The issue and pull-request workflow has been adapted from Linear to GitHub Issues, and Fastweigh-specific skills and references are left out. Skills adapted from other sources, such as [mattpocock/skills](https://github.com/mattpocock/skills), [pstack](https://github.com/cursor/plugins/tree/main/pstack), and [t3dotgg/tstack](https://github.com/t3dotgg/tstack), have a `README.md` and `LICENSE` beside their `SKILL.md`. The README names the source and links to its upstream history, so you can check for updates.

## Install

Clone the repository to a stable location, then symlink each skill into the global skill directory of each agent host:

- Claude Code: `~/.claude/skills`
- Codex: `~/.codex/skills`
- Antigravity: `~/.gemini/config/skills`
- Grok: `~/.grok/skills`
- OpenCode: `~/.config/opencode/skills`

```sh
git clone https://github.com/KevinVandy/vanstack.git ~/Documents/vanstack

for dest in ~/.claude/skills ~/.codex/skills ~/.gemini/config/skills ~/.grok/skills ~/.config/opencode/skills; do
  mkdir -p "$dest"
  # Remove links to skills that no longer exist in this repository.
  find "$dest" -maxdepth 1 -type l -lname "$HOME/Documents/vanstack/*" ! -exec test -e {} \; -delete
  # Remove links left over from the old ai-skills path.
  find "$dest" -maxdepth 1 -type l -lname "$HOME/Documents/ai-skills*" -delete
  for skill in ~/Documents/vanstack/*/; do
    ln -sfn "$skill" "$dest/$(basename "$skill")"
  done
done
```

Run the loop again after you pull a new or removed skill, because each skill needs its own link. Restart active agent sessions after linking so they discover the skills.

Grok and OpenCode also read `~/.claude/skills`. They deduplicate skills by name, so the extra links are harmless.

Host-managed skills remain in place. If a destination already exists and is not a symlink, inspect it before replacing it.

### Global instructions

Agents skip a skill for work they believe they already know. Add these lines to each host's global instruction file so the two always-on skills load every time:

- Claude Code: `~/.claude/CLAUDE.md`
- Codex: `~/.codex/AGENTS.md`
- Grok: `~/.grok/AGENTS.md`
- OpenCode: `~/.config/opencode/AGENTS.md`

```markdown
Before writing any prose for the user, load and follow the `unslop` skill.

Before changing application code, load and follow the `make-code-changes` skill.
```

## Contribute

Create a branch, edit or add a skill, and use the agent host's validator when one is available. Open a pull request after testing the changed behavior.

Do not commit credentials, `.env` files, local recordings, or machine-specific cache files.
