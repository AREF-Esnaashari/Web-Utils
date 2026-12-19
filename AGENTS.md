# Agent guide

Web Utils is a Next.js 16 App Router site built as a static export. Every tool runs in the browser.

## Where code goes

Read [docs/STRUCTURE.md](docs/STRUCTURE.md) before adding or moving files. In short:

- Each tool is a top-level route `app/<slug>/` with a thin `page.tsx` and `layout.tsx`. Its UI is `components/tools/<slug>.tsx`, or `app/<slug>/_components/` when it needs several files.
- Put UI shared by two or more routes in `components/`, shared hooks in `hooks/`, and framework-free logic in `lib/`.
- `lib/` never imports React or UI folders, and `components/` and `hooks/` never import `app/`.
- Name files in kebab-case. Don't add barrel `index.ts` files or re-export shims.

## Checks

```
npm run typecheck
npm run lint
npm test
```

`tests/unit/architecture.test.ts` enforces the layout rules. Keep it passing, and extend it when you add a rule to `docs/STRUCTURE.md`.

## Next.js APIs

Read the version-matched docs in `node_modules/next/dist/docs/` before writing Next.js code.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
