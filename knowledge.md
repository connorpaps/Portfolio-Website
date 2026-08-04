# Project knowledge

## Project
- React/Vite recruiter-facing portfolio website inspired by the supplied Joshua Lucas reference while retaining original identity and synthetic demo content.
- Six case-study routes: `orbit-console`, `signal-notes`, `field-guide`, `atlas-workspace`, `common-ground`, and `north-star`.
- Shared page implementation currently lives in `src/main.jsx`; the incumbent visual system, responsive layout, and motion live in `src/styles.css`, while the verified reference-fidelity layer lives in `src/reference.css`.
- Product and visual decisions are documented in `PRODUCT.md` and `DESIGN.md`.

## Session protocol (AI memory system)

This repo uses git-tracked files as its cross-session AI memory. **Freebuff reads this file (`knowledge.md`) automatically at the start of every session**; Cursor reads `AGENTS.md` instead.

- **Bootstrap check:** Run `git config core.hooksPath`. If it is not `.githooks`, run `bash scripts/setup-memory-hooks.sh`. If memory files are missing but `MEMORY_SETUP.md` exists, replicate them from that guide.
- **Machine sync check:** Run `bash scripts/machine-sync.sh`. It detects machine swaps, re-enables hooks, fixes old `master` clones, and pulls latest memory files only when the working tree is clean.
- **Session start:** Read `handoff.md` first, then this file, then check `git status --short`, `git log --oneline -10`, and the tail of `docs/activity-log.md`.
- **During work:** Record non-obvious decisions, commands, and gotchas here. After each substantial change, append a brief “Work completed” note to `handoff.md` immediately.
- **Session end:** Append a date-stamped “Work completed” section to `handoff.md` and update this file. Keep both under roughly 200 lines.
- **Wrap-up signals:** If the user says “wrap up”, “done for today”, “that’s all”, or asks for a handoff, update both files without waiting for another instruction.
- **Latest wrap-up:** On 2026-08-04, recruiter hardening, performance, and security changes were committed and pushed as `bfe89f2` (`Harden portfolio recruiter experience`). The revert point is `pre-recruiter-hardening-20260804-001`, pointing to the pre-edit motion-pass commit. The app passes build, audit, responsive/reduced-motion/browser QA; placeholder content and remote media remain pre-launch caveats.

Automatic records:
- `.githooks/post-commit` appends commit facts to `docs/activity-log.md`.
- `node scripts/memory-watcher.mjs` optionally logs local save events to ignored `docs/activity-watch.log`.

## Commands
- Install: `npm install`
- Development: `npm run dev`
- Preview: `npm run preview`
- Build: `npm run build`
- Browser startup QA: `node scripts/initial-load-qa.mjs`
- Reference/local motion capture: `node scripts/initial-load-study.mjs`
- Case-study scroll QA: `node scripts/case-study-motion-check.mjs`
- Typecheck: not configured yet (`<!-- TODO: add a typecheck command if the project adopts TypeScript or JSDoc checking -->`)
- Lint: not configured yet (`<!-- TODO: add ESLint if lint enforcement is desired -->`)
- Unit tests: not configured yet; Playwright scripts are the current browser validation layer.

## Architecture and behavior
- `src/main.jsx` contains project data, routing by `window.location.pathname`, shared Header/Footer/ProjectMedia components, the original six-route homepage/case-study system, the reference-style homepage and `/search-labs`, `/stadia`, `/ai-mode` routes, IntersectionObserver scroll reveals, pointer interactions, and reduced-motion-compatible structure.
- `src/styles.css` contains the original design tokens, typography, responsive breakpoints, rounded card/media topology, hero/marquee motion, case-study reveals, hover behavior, and reduced-motion overrides. `src/reference.css` contains the separate measured reference-site fidelity layer and remote media treatment.
- `index.html` contains metadata, Google Fonts loading, favicon, and the root mount point.
- `vite.config.js` provides the static Vite build configuration targeting ES2020.
- `scripts/*.mjs` contains dependency-light Playwright/reference-study tooling; generated screenshots/videos are intentionally ignored by Git.
- `vercel.json` provides the existing static deployment fallback configuration.
- `.impeccable/`, `PRODUCT.md`, and `DESIGN.md` preserve the design-system and product-context workflow.

## Constraints and gotchas
- Current identity, email, LinkedIn, resume destination, project content, roles, outcomes, and visuals are placeholders. Do not represent them as verified evidence.
- There is no router dependency; routes are selected from `window.location.pathname` and require static-host fallback behavior.
- The site is intentionally lightweight and static-deployment friendly.
- Do not commit `node_modules/`, `dist/`, generated docs evidence, `.env` files, or machine-local memory files. The reference audit folders are generated evidence and should remain ignored/untracked.
- Preserve reduced-motion behavior and content visibility when JavaScript or IntersectionObserver is unavailable.
- Use a single coral accent and retain the established Newsreader/Karla typography pairing unless a design task explicitly changes the system.
- Latest UI hardening adds card metadata/summary copy, semantic homepage H1, actionable placeholder contact/footer links, async/lazy media hints, image aspect-ratio reservation, and Vercel security headers/CSP without changing the motion system.
- Contact values remain placeholders (`hello@example.com`, `linkedin.com/in/your-name`); verify them before launch. Remote Framer GIF/video media remains the main performance optimization opportunity.
