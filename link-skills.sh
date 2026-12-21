#!/usr/bin/env bash
# Symlink every skill in this repository into each agent host's global skill folder.
# Safe to run again: it refreshes links, removes dead ones, and leaves real files alone.
# Pass --check to report problems without changing anything.
set -euo pipefail

repo="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
check=false
[[ "${1:-}" == "--check" ]] && check=true

hosts=(
  "$HOME/.claude/skills"          # Claude Code
  "$HOME/.codex/skills"           # Codex
  "$HOME/.gemini/config/skills"   # Antigravity
  "$HOME/.cursor/skills"          # Grok Build in T3 Code, and Cursor
  "$HOME/.grok/skills"            # Grok CLI
  "$HOME/.config/opencode/skills" # OpenCode
)

problems=0
for dest in "${hosts[@]}"; do
  $check || mkdir -p "$dest"

  # Links into this repository, or its old ai-skills path, whose skill is gone.
  for link in "$dest"/*; do
    [[ -L "$link" && ! -e "$link" ]] || continue
    case "$(readlink "$link")" in
      "$repo"/* | "$HOME/Documents/ai-skills"*)
        if $check; then
          echo "dead link: $link"
          problems=$((problems + 1))
        else
          rm "$link"
          echo "removed: $link"
        fi
        ;;
    esac
  done

  for file in "$repo"/*/SKILL.md; do
    skill="$(dirname "$file")"
    link="$dest/$(basename "$skill")"
    [[ "$link" -ef "$skill" ]] && continue
    if [[ -e "$link" && ! -L "$link" ]]; then
      echo "skipped, not a symlink: $link"
      problems=$((problems + 1))
    elif $check; then
      echo "missing or wrong link: $link"
      problems=$((problems + 1))
    else
      ln -sfn "$skill" "$link"
      echo "linked: $link"
    fi
  done
done

if ((problems)); then
  echo "$problems problem(s) found."
  exit 1
fi
echo "All skill links are up to date."
