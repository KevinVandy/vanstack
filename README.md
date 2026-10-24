# AI skills

Personal agent skills for GitHub-based TypeScript and TanStack work. Each top-level directory is one skill and contains a `SKILL.md` entry point.

This repository began with selected material from [TAC-Insight/sharable-skills](https://github.com/TAC-Insight/sharable-skills). The issue and pull-request workflow has been adapted from Linear to GitHub Issues, the `code-review` and `tdd` skills were added later, and `teach`, `to-spec`, and `retro` were adapted from [mattpocock/skills](https://github.com/mattpocock/skills). The remaining general skills retain their original structure.

## Install

Clone the repository to a stable location, then symlink each skill into the global skill directories used by Codex and Claude Code.

```sh
git clone https://github.com/KevinVandy/ai-skills.git ~/Documents/ai-skills
mkdir -p ~/.codex/skills ~/.claude/skills

for skill in ~/Documents/ai-skills/*/; do
  name="$(basename "$skill")"
  ln -sfn "$skill" ~/.codex/skills/"$name"
  ln -sfn "$skill" ~/.claude/skills/"$name"
done
```

Restart active agent sessions after linking so they discover the skills.

Host-managed skills remain in place. If a destination already exists and is not a symlink, inspect it before replacing it.

## Contribute

Create a branch, edit or add a skill, and use the agent host's validator when one is available. Open a pull request after testing the changed behavior.

Do not commit credentials, `.env` files, local recordings, or machine-specific cache files.
