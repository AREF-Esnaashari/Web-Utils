<!-- PR title: WU-#<issue> Implement <tool name>   e.g. "WU-#275 Implement Image Combiner" -->
<!-- Branch: WU-<issue>-<short-slug> with no #   e.g. WU-275-image-combiner -->

## New tool

**Route:** `/<route>`
**Catalog slug (if catalog):** `<slug>`
**What it does:** <!-- one or two sentences a user would understand -->

Closes #

## Catalog tool (Coming Soon → Available)

Use this list when the route already exists under `app/<slug>/` and `components/tools/<slug>.tsx`.

- [ ] Unique UI lives in `components/tools/<slug>.tsx` (title, description, empty state, real controls, preview, copy/download, errors)
- [ ] Named logic in `lib/tools/<category>.ts` or a focused `lib/` module, with tests in `tests/unit/`
- [ ] `app/<slug>/layout.tsx` SPEC describes this tool
- [ ] Slug added to `IMPLEMENTED_CATALOG_SLUGS` only after the unique page runs and tests pass
- [ ] `README.md` tool table and `docs/TOOLS.md` updated
- [ ] Catalog slug is **not** added to `TOOL_ROUTES`, `INDEXABLE_PATHS`, or locale `generateStaticParams`

## Brand-new indexable tool

Use this list only for a new core route that should be indexed.

- [ ] `app/<route>/layout.tsx`: title, description, keywords, canonical, Open Graph and `SoftwareApplication` JSON-LD
- [ ] `app/<route>/page.tsx` renders the unique tool component
- [ ] `lib/constants/tools.ts` entry (name, description, href, category, icon)
- [ ] `lib/i18n/locale-url.ts` `TOOL_ROUTES` (indexable routes only)
- [ ] `app/layout.tsx` speculation-rules exclusion when the page is heavy
- [ ] `README.md` tool table
- [ ] `docs/TOOLS.md` section

## Quality checklist

- [ ] Runs entirely in the browser; user input and files are never uploaded
- [ ] Logic lives in `lib/` with unit tests in `tests/unit/`
- [ ] Heavy libraries are loaded with dynamic `import()` only when needed
- [ ] Usable on first load (sample input or a clear empty state), with copy/download where relevant
- [ ] Clear error messages, keyboard accessible, labelled controls
- [ ] Works on a mobile viewport and in light and dark themes
- [ ] Icons and artwork are SVG only
- [ ] No unused production dependencies
- [ ] No AI attribution

## Verification

- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm test`
- [ ] `npm run build`
- [ ] `npm run test:e2e`
- [ ] `npm run test:bundle` after build when deps or first-load JS may change

## Screenshots

| Light | Dark |
|-------|------|
|       |      |
