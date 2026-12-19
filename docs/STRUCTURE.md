# Project Structure Spec

The rules for where code lives in Web Utils. `tests/unit/architecture.test.ts` and `eslint.config.mjs` enforce the parts that a machine can check. When this file and the code disagree, fix one of them in the same pull request.

Background: Next.js is unopinionated about layout and lists three strategies (code outside `app/`, code inside `app/`, and split by feature or route). This repo keeps `app/` for routing and puts tool UI outside it. The one exception is a tool whose UI spans several files: those files live in that route's private `_components/` folder. See the bundled docs at `node_modules/next/dist/docs/01-app/01-getting-started/02-project-structure.md`.

## Top-level folders

| Folder | Holds | Must not hold |
| :--- | :--- | :--- |
| `app/` | Routes: `page.tsx`, `layout.tsx`, metadata files, and private `_components/` for multi-file tools | Code that two or more routes import |
| `components/` | Tool UI (`tools/`) and React UI shared by two or more routes | Business logic, non-UI helpers |
| `hooks/` | React hooks shared by two or more places | Hooks used by one tool (colocate them) |
| `lib/` | Framework-free TypeScript: tool logic, registries, i18n, SEO helpers, workers | `react`, `react-dom`, `@/components`, `@/hooks`, `@/app` (except `lib/seo/tool-seo.tsx`) |
| `data/` | Static data files (`.json`, large content tables) | Code with behaviour |
| `lang/` | One JSON file per language (`en.json`, `fr.json`, …): UI text (`messages`), tool names (`toolNames`, `toolWords`) and page titles (`pages`), loaded by `lib/i18n/lang.ts` | Code; strings shared across languages |
| `types/` | Global ambient declarations (`*.d.ts`) | Types that belong to one module (export them from that module) |
| `tests/unit/` | Vitest tests, one file per module under test | Test helpers shared by nothing |
| `tests/e2e/` | Playwright specs, if browser tests are added again | |
| `scripts/` | Build-time Node scripts (`.mjs`) | Code the app imports |
| `extension/` | Browser, VS Code and Claude Desktop extensions, each with its own build | Code the site imports |
| `wasm/` | Rust crate and `wasm-pack` output (`wasm/pkg/` is generated) | Hand-edited files in `pkg/` |
| `public/` | Static files served as-is | Source that needs bundling |
| `docs/` | Human docs | Generated reports |

## Dependency direction

```
app/  ──▶  components/, hooks/  ──▶  lib/  ──▶  data/
```

- `app/` may import anything below it.
- `components/` and `hooks/` must not import `@/app/...`.
- `lib/` must not import React or any UI folder.
- Nothing outside `app/` may import a route's `_components/`.

## `app/`: one folder per route

Every tool is a top-level route: `app/<slug>/` (no `/tools/[slug]`, no nested sub-routes).

```
app/<slug>/
  layout.tsx          # metadata + JSON-LD (ToolSeoLayout / catalogMetadata)
  page.tsx            # thin: renders components/tools/<slug>.tsx, no logic
  _components/        # only for a tool whose UI needs several files
```

- `page.tsx` and `layout.tsx` stay thin: import, render, export metadata.
- A single-file tool's UI is `components/tools/<slug>.tsx`, named exactly like its route.
- A multi-file tool keeps its UI in `app/<slug>/_components/` (the underscore keeps it out of routing).
- When a second route needs something from `_components/`, move it to `components/` (UI) or `lib/` (logic) in the same change.
- Route groups `(group)` are not used: `app/[locale]/[[...slug]]/localized-page.tsx` imports `@/app/<slug>/page` by URL path.

## `components/`

| Folder | Contents |
| :--- | :--- |
| `tools/` | One file per single-file tool, `<slug>.tsx`, imported only by `app/<slug>/page.tsx`. Flat: no subfolders, no shared helpers. |
| `ui/` | shadcn/Radix primitives. Generated style; change through `components.json` conventions. |
| `tool-kit/` | Scaffolds that many tools build on: file, form and text tool shells, frames, coming-soon, page shell, drop zone, operation status, lazy Monaco, help/SEO section, offline tool page |
| `layout/` | The app shell: navbar, sidebar, footer, command menu, providers |
| `consent/` | Cookie consent and consent-gated loaders |
| `ads/` | Ad slots and loaders |
| `<feature>/` | A feature shared by several routes (`editor/`, `preview-pane/`, `workspace/`, `format-tool/`) |

No `common/`, `shared/` or `misc/` folders: name a folder after what it holds.

## `lib/`: framework-free logic

- Cross-cutting infrastructure gets a folder: `catalog/`, `i18n/`, `seo/`, `workers/`, `ads/`.
- Logic for a group of tools gets a domain folder (`image/`, `pdf/`, `sql-visu/`, `code-visualizer/`).
- A module used by one tool may stay a single file in `lib/` so `tests/unit/` can test it without React.
- No re-export-only shim files: import from the real module.
- Worker entry files end in `.worker.ts`.

## Naming

- Files and folders: `kebab-case` (`tool-page-shell.tsx`, `use-local-storage.ts`). Next.js special files keep their names (`page.tsx`, `layout.tsx`, `error.tsx`).
- Components: `PascalCase` exports inside kebab-case files.
- Hooks: `use-<thing>.ts` exporting `use<Thing>`.
- Tests: `tests/unit/<module-name>.test.ts`.
- Private (non-route) folders inside `app/` start with `_`.

## Barrel files

Do not add `index.ts` files that only re-export. Import the module directly. Barrels pull whole folders into a bundle and hide where code lives. `lib/i18n/index.ts` and `lib/catalog/index.ts` are not barrels: they hold the module's own code, so `@/lib/i18n` and `@/lib/catalog` stay short import paths.

## What the tests enforce

`tests/unit/architecture.test.ts` fails when:

- `lib/` imports React or a UI folder, or `components/`/`hooks/` import `app/`
- a top-level `app/` folder lacks `page.tsx` or `layout.tsx`
- a file or folder under `app/`, `components/`, `hooks/` or `lib/` is not kebab-case
- `components/` has a `common/`, `shared/`, `misc/`, `helpers/` or `utils/` folder
- `components/tools/` has a subfolder, a file with no matching route, or a file imported by anything but its own `page.tsx`
- a file only re-exports other modules (barrel or shim)
- `lib/catalog/ops.ts` exceeds 100 lines or a `lib/catalog/` file exceeds 500

## Adding a tool (checklist)

1. Add the entry to the tool registry (`lib/constants/tools.ts` or the catalog data).
2. Create `app/<slug>/layout.tsx` and `app/<slug>/page.tsx`.
3. Put the UI in `components/tools/<slug>.tsx`, built on `components/tool-kit/`. Use `app/<slug>/_components/` instead if it needs several files.
4. Put pure logic in `lib/` and test it in `tests/unit/`.
5. Run `npm run typecheck`, `npm run lint` and `npm test`.
