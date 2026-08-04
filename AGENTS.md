# AGENTS.md

Instructions for AI coding agents working in this repository. Freebuff reads `knowledge.md` first; keep `knowledge.md` as the single source of truth and mirror only the essentials here.

## Project

A lightweight React/Vite portfolio website for recruiter evaluation. It contains a responsive homepage, six long-form case-study routes, a Contact route, reference-inspired motion, and CSS-built synthetic demo visuals that must be replaced with verified portfolio content before launch.

## Memory protocol — follow every session

This repo uses git-tracked files as its cross-session AI memory. The goal is to avoid re-explaining the project between sessions.

### At session start

1. Read `handoff.md` — the last session's work and prioritized next steps.
2. Read `knowledge.md` — commands, architecture, constraints, and gotchas.
3. Check `git status --short`, `git log --oneline -10`, and the tail of `docs/activity-log.md` for recent context.
4. Verify the memory system is active with `git config core.hooksPath`. If it is not `.githooks`, run `bash scripts/setup-memory-hooks.sh` before doing anything else.
5. Run the **Machine sync check** with `bash scripts/machine-sync.sh` to detect machine changes and safely synchronize when the worktree is clean.
6. After completing a substantial change, append a brief “Work completed” note to `handoff.md` immediately.

### At session end

1. Append a date-stamped **Work completed** section to `handoff.md` — what changed, why, and what validation ran.
2. Update `knowledge.md` with new commands, architecture facts, constraints, or gotchas.
3. Keep both files lean (under roughly 200 lines); prune stale entries.

### Wrap-up signals

If the user says “wrap up”, “done for today”, “that’s all”, or asks to update the handoff, update `handoff.md` and `knowledge.md` even if not explicitly asked.

### Bootstrap check on new machines

At session start, run `git config core.hooksPath`. If it does not return `.githooks`, run `bash scripts/setup-memory-hooks.sh`. If memory files are missing but `MEMORY_SETUP.md` exists, replicate them from that guide.

## Non-negotiable rules

- Never commit `.env`, credentials, API keys, or other secrets.
- Use npm and the commands documented in `knowledge.md`.
- Run `npm run build` and the relevant browser QA scripts before declaring behavior complete.
- Never hand-edit generated `dist/` output.
- Keep generated browser-study screenshots and videos out of Git unless explicitly requested.
- Keep synthetic case-study content clearly labeled until verified content is supplied.
- Preserve the established visual system: coral accent, Newsreader/Karla type pairing, rounded topology, responsive layout, and reduced-motion support.
- Ask before installing packages or changing deployment configuration when the change is not required by the task.

## Reference files

- `knowledge.md` — canonical project knowledge and commands
- `handoff.md` — session log and prioritized next steps
- `docs/activity-log.md` — auto-generated commit log
- `docs/activity-watch.log` — local-only save events when the watcher is running
- `.githooks/post-commit` + `scripts/setup-memory-hooks.sh` — automatic memory plumbing
- `scripts/machine-sync.sh` — safe machine-swap synchronization
- `MEMORY_SETUP.md` — replication kit/reference
- `PRODUCT.md` and `DESIGN.md` — product and visual-system context
- `.cursor/rules/portfolio.mdc` — Cursor path-scoped project conventions
