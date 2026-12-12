<!-- PR title: WU-#<issue> Add <tool name>   e.g. "WU-#27 Add API client tool" -->

## New tool

**Route:** `/<route>`
**What it does:** <!-- one or two sentences a user would understand -->

Closes #

## Registration checklist

A new tool must be registered in every one of these places:

- [ ] `app/<route>/layout.tsx`: title, description, keywords, canonical, Open Graph and `SoftwareApplication` JSON-LD
- [ ] `app/<route>/page.tsx` rendered through `ToolPageShell`
- [ ] `lib/constants/tools.ts` entry (name, description, href, category, icon)
- [ ] `app/sitemap.ts` (`TOOL_ROUTES`)
- [ ] `app/layout.tsx` speculation-rules exclusion list
- [ ] `README.md` tool table
- [ ] `docs/TOOLS.md` section

## Quality checklist

- [ ] Runs entirely in the browser; user input and files are never uploaded
- [ ] Logic lives in a pure `lib/<tool>.ts` module with unit tests in `tests/unit/`
- [ ] Heavy libraries are loaded with dynamic `import()` only when needed
- [ ] Usable on first load (sample input or a clear empty state), with copy/download where relevant
- [ ] Clear error messages, keyboard accessible, labelled controls
- [ ] Works on a mobile viewport and in light and dark themes
- [ ] Icons and artwork are SVG only

## Verification

- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm test`
- [ ] `npx next build`

## Screenshots

| Light | Dark |
|-------|------|
|       |      |
