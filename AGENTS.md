# vanstack

Each top-level directory is one skill with a `SKILL.md` entry point. The directories are symlinked into each agent host's global skill folder, so an edit here takes effect in every host.

## Symlinks

After you add, rename, or remove a skill directory, run `./link-skills.sh` from the repository root. It links every skill into every host and removes dead links. Finish with `./link-skills.sh --check`, which must report that all links are up to date, and tell the user to restart open agent sessions.

The `hosts` list in `link-skills.sh` is the source for host folders. When you add a host, update that list and the one in `README.md`. T3 Code runs Grok Build through Cursor's SDK, so its folder is `~/.cursor/skills`. `~/.grok/skills` serves the Grok CLI.

## Workflow

Work directly on `main`. Do not create branches or worktrees for this repository, and do not open pull requests. Commit or push only when the user asks.

When syncing from [TAC-Insight/sharable-skills](https://github.com/TAC-Insight/sharable-skills), adapt Linear to GitHub Issues and leave out Fastweigh-specific skills and references.
