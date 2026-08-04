#!/usr/bin/env bash
# Safe session-start machine-switch check. Never clobbers a dirty worktree.
set -uo pipefail

ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
MARKER="$ROOT/docs/.last-machine"
MACHINE="$(hostname 2>/dev/null || echo unknown)"
BRANCH="$(git branch --show-current 2>/dev/null || echo '')"

echo "=== Machine sync check ==="

if [ "$BRANCH" = "master" ] && git ls-remote --heads origin main >/dev/null 2>&1; then
  echo "→ Detected old 'master' clone — renaming to main."
  git branch -m master main 2>/dev/null || true
  git branch --set-upstream-to=origin/main main 2>/dev/null || true
  BRANCH="main"
fi
[ -z "$BRANCH" ] && BRANCH="main"

PREVIOUS=""
[ -f "$MARKER" ] && PREVIOUS="$(cat "$MARKER" 2>/dev/null || true)"
if [ -n "$PREVIOUS" ] && [ "$PREVIOUS" != "$MACHINE" ]; then
  echo "→ Machine change detected: '$PREVIOUS' → '$MACHINE'"
  bash "$ROOT/scripts/setup-memory-hooks.sh" >/dev/null 2>&1 || echo "  (hook bootstrap skipped; check scripts exist)"
fi
mkdir -p "$(dirname "$MARKER")"
echo "$MACHINE" > "$MARKER"

git fetch origin --quiet 2>/dev/null || echo "→ Warning: could not fetch origin."
BEHIND="$(git rev-list --count HEAD..origin/"$BRANCH" 2>/dev/null || echo 0)"
DIRTY="$(git status --porcelain 2>/dev/null | wc -l | tr -d ' ')"

if [ "${BEHIND:-0}" -gt 0 ] 2>/dev/null; then
  if [ "$DIRTY" = "0" ]; then
    echo "→ Local is $BEHIND commit(s) behind origin/$BRANCH. Pulling fast-forward."
    git pull --ff-only origin "$BRANCH" 2>&1 || echo "→ Pull failed — resolve manually."
  else
    echo "→ Local is behind, but the worktree is dirty — not pulling."
  fi
else
  echo "→ Up to date with origin/$BRANCH."
fi

echo "=== Machine sync check done ==="
