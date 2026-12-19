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
