# Contributing to Web Utils 🤝

Thank you for helping out. Web Utils welcomes bug reports, fixes, new tools, documentation and performance work. This guide is the rule set for **every** issue, branch, commit and pull request.

---

## 💬 Where to start

| You want to… | Go to |
| :--- | :--- |
| Ask a question or get help using a tool | [Discussions → Q&A](https://github.com/nishanth-kj/Web-Utils/discussions/categories/q-a) |
| Suggest an idea or a new tool, or talk it through first | [Discussions → Ideas](https://github.com/nishanth-kj/Web-Utils/discussions/categories/ideas) |
| Report a bug you can reproduce | [New issue → Bug report](https://github.com/nishanth-kj/Web-Utils/issues/new?template=bug_report.yml) |
| Request a specific, agreed feature | [New issue → Feature request](https://github.com/nishanth-kj/Web-Utils/issues/new?template=feature_request.yml) |
| Report a security problem | [Private security advisory](https://github.com/nishanth-kj/Web-Utils/security/advisories/new). Please don't open a public issue. See [SECURITY.md](../.github/SECURITY.md) |
| Show something you built with Web Utils | [Discussions → Show and tell](https://github.com/nishanth-kj/Web-Utils/discussions/categories/show-and-tell) |

Discussions are for open-ended conversation. Issues are for work that someone will do. When an idea in Discussions is agreed, it becomes an issue.

If Web Utils helps you, please ⭐ **[star the repository](https://github.com/nishanth-kj/Web-Utils)**. It helps other developers find it.

Everyone taking part follows the [Code of Conduct](../CODE_OF_CONDUCT.md).

---

## 🛠️ Local setup

**Requirements:** Node.js 22 or later, npm, and Git.

```bash
# Fork on GitHub, then:
git clone https://github.com/<your-username>/Web-Utils.git
cd Web-Utils
git remote add upstream https://github.com/nishanth-kj/Web-Utils.git
npm install
npm run dev            # http://localhost:3000
```

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Development server with hot reload |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Vitest unit tests (`tests/unit/`) |
| `npm run build` | Static export to `out/` |
| `npm run test:e2e` | Playwright smoke tests against the built `out/` |
| `npm run test:bundle` | After `npx next build`, fails if heavy runtimes leaked into light routes |
| `npm run build:extensions` | Builds the Claude Desktop, Chrome and VS Code extensions (`extension/`) |

On Windows, `npm test` goes through `tests/run-vitest.mjs`, which fixes a vitest crash when the terminal starts in a lower-case drive path (`c:\…`). Use `npm test` rather than calling `vitest` directly.

---

## 🌿 Issues, branches, commits and pull requests

### Claim an issue before you start

Every tool has its own **Implement &lt;Tool&gt;** issue (label `new-tool`). Pick one with no assignee.

| To | Comment |
| :--- | :--- |
| Claim it | `/assign` (or `/take`, `/claim`), or just ask: "Can I work on this?", "I'd like to work on this", "Assign me" |
| Give it back | `/unassign` (or `/drop`, `/release`) |

- You're assigned automatically, and the reply gives the branch and PR names to use. If someone else already has the issue, the reply says who.
- You can hold **10 open issues** at a time. Finish or release one before claiming another.
- **Open a pull request within 7 days.** A draft PR is fine, as long as its description says `Closes #<issue>`. With no PR after 7 days you get one reminder, and 3 days after that the issue is unassigned so someone else can take it. You're welcome to claim it again later.
- Maintainers are not limited and their claims don't expire.
- Once assigned, move the issue's status on the GitHub Project board to **In Progress** before starting work (and to **Done** when completed/merged).

### Naming

These naming rules apply to every change.

| What | Format | Example |
| :--- | :--- | :--- |
| Branch | `WU-<issue>-<short-slug>` | `WU-275-image-combiner` |
| Commit subject | `WU-#<issue> <description>` | `WU-#275 Implement Image Combiner` |
| PR title | `WU-#<issue> <description>` | `WU-#275 Implement Image Combiner` |
| PR body | ends with `Closes #<issue>` | `Closes #275` |

- **Branch names must not contain `#`.** Use `WU-275-image-combiner`.
- **Commits and PR titles keep the hash:** `WU-#275 Implement Image Combiner`.
- Write the description in the imperative ("Add…", "Fix…", "Remove…").
- One issue per PR. Do not batch unrelated tools.
- **Branch from `development`, and open your PR against `development`** (it is the default branch). Rebase onto `upstream/development` before you open or update the PR.
- PRs are merged with **rebase** (or a merge commit), never squashed, so your commits and authorship are kept on `development`. Keep your commits clean: one or a few commits, each with a `WU-#<issue> …` subject.

```bash
git switch development
git fetch upstream
git merge --ff-only upstream/development
git switch -c WU-275-image-combiner
```

### Branches and releases

| Branch | What it is | Where it runs |
| :--- | :--- | :--- |
| `development` | **Staging**: where every pull request is merged | https://dev.webutils.site (GitHub Pages), deployed on each merge |
| `main` | **Production**: released code only | https://webutils.site (Cloudflare), deployed and released on each merge |

0. While your PR is open, it has its own preview at `https://dev.webutils.site/pr-<PR number>/` (on GitHub Pages next to staging; the bot comments the link and updates it on every push).
1. Your PR is merged into `development` and deployed to staging, https://dev.webutils.site. The bot comments the link on your PR.
2. When `development` is ready, a maintainer opens a pull request from `development` into `main` and merges it with **Create a merge commit** (not squash, so the two branches stay in sync). Only `development` can be merged into `main`; CI rejects any other pull request into `main`.
3. Each merge into `main` deploys https://webutils.site and creates a version tag and a GitHub release (versions are dates, e.g. `v2026.12.19`), with notes listing the merged pull requests.

Both `main` and `development` are protected: changes only through pull requests, no force-pushes, no deletion. Merged PR branches are deleted automatically. Staging has no ads or analytics and is hidden from search engines.

**Pull requests:** pick the template that fits by adding `?template=…` to the compare URL:
[`new_tool.md`](../.github/PULL_REQUEST_TEMPLATE/new_tool.md) · [`bug_fix.md`](../.github/PULL_REQUEST_TEMPLATE/bug_fix.md) · [`feature.md`](../.github/PULL_REQUEST_TEMPLATE/feature.md) · [`docs.md`](../.github/PULL_REQUEST_TEMPLATE/docs.md).

---

## 📐 Project rules

These apply to every pull request. PRs that break them are sent back.

1. **Client-side only.** User input and files never leave the browser. Don't add a backend for processing. The only server code is the stateless MCP endpoint in `lib/mcp/http.ts`.
2. **Keep the existing routes and file layout.** Follow [DESIGN.md](./DESIGN.md). Do not nest tools under a parent route, and do not add a `/tools/[slug]` catch-all. If a URL ever moves, add it to `public/_redirects`. The build turns it into a redirect page for GitHub Pages, and the Cloudflare backup serves it as a 301.
3. **Pure logic in `lib/`, with tests.** Parsing, converting and computing go in a DOM-free module under `lib/`, unit-tested in `tests/unit/`. Page components render and wire up events.
4. **Load heavy things on demand.** Large libraries (Monaco, Mermaid, Pyodide, sql.js, mp4-muxer) are loaded with dynamic `import()` when a tool needs them, never in a shared bundle or layout. `tests/check-bundle.mjs` enforces this after a production build.
5. **Workers for CPU-heavy work.** Image pixels and password cracking use `lib/workers/tool-worker.ts` (typed run/progress/cancel/error, transferable buffers, main-thread fallback). See [Workers](./WORKERS.md). Do not put File/Canvas/MediaRecorder work in a worker unless the API exists there.
6. **Rust/WASM only with evidence.** Follow [WASM](./WASM.md). Keep browser APIs in TypeScript. Lazy-load `getWasmModule()` from the tools that need it.
7. **SVG only for icons and artwork.** Don't add PNG or ICO icons.
8. **No AI attribution** in code, comments, docs, commit messages or PR descriptions.
9. **Do not add unused production dependencies.** Do not put test/build tools (`vite`, `rolldown`, and similar) in `package.json` `dependencies`. Leave `vitest.config.mts` alone unless the change is the point of the PR.

### Catalog tools (Coming Soon → Available)

The toolbox already has a unique file per catalog slug. Implementing a catalog issue means finishing **that** tool, not adding a second copy.

Every catalog slug already has:

- `app/<slug>/page.tsx`
- `app/<slug>/layout.tsx` with a `ToolSeoSpec` and `ToolSeoLayout`
- `components/tools/<slug>.tsx` (unique page component)
- a named function in `lib/tools/<category>.ts`

Do this:

1. Read the issue. It names the route, the expected inputs/options/output, and the user flow.
2. Put the real UI in `components/tools/<slug>.tsx`. Give the tool its own title, description, empty state, controls, preview, copy/download, and errors. Shared primitives (`_frame`, `_file-tool`, `_text-tool`) are allowed only when their contract fits. A generic drop-zone that does not implement the advertised operation is not enough.
3. Put reusable logic in `lib/` (extend the named function in `lib/tools/<category>.ts`, or add a focused module such as `lib/page-boxes.ts`). Unit-test it in `tests/unit/` with valid fixtures and empty / corrupt / unsupported inputs.
4. Update `app/<slug>/layout.tsx` SPEC copy (title, description, keywords, `featureList`) so it describes this tool.
5. Add the slug to `IMPLEMENTED_CATALOG_SLUGS` in `lib/constants/tools.ts` **only after** the unique page runs and tests pass. That set is what flips the homepage/sidebar from Coming Soon to Available.
6. Add a row to `README.md` and a section to `docs/TOOLS.md` when the tool becomes Available.
7. Keep the existing English URL (`/<slug>`). Catalog tools stay unprefixed for every language.

Do **not**:

- Patch only `lib/catalog/ops.ts` / `lib/catalog/kind.ts` and leave `components/tools/<slug>.tsx` as a stub.
- Reuse one shared catalog page for many slugs.
- Add the catalog slug to `TOOL_ROUTES`, `INDEXABLE_PATHS`, or locale `generateStaticParams`.
- Generate locale-prefixed HTML for catalog tools.
- Mark the tool Available while it still shows Coming Soon or a no-op.

### Brand-new indexable tools

A **new** core/indexable route (the small set in `lib/i18n/locale-url.ts` `TOOL_ROUTES`, such as `/api-client`) is registered in these places. Catalog slugs already have routes; skip this list for them.

1. `app/<route>/layout.tsx`: `ToolSeoSpec` (title, description, keywords, canonical, Open Graph) and `SoftwareApplication` JSON-LD via `ToolSeoLayout`. Copy an existing layout such as `app/uml/layout.tsx`.
2. `app/<route>/page.tsx`: render the unique tool component.
3. `lib/constants/tools.ts`: the entry that drives the sidebar, homepage, search and breadcrumbs.
4. `lib/i18n/locale-url.ts`: add the route to `TOOL_ROUTES` **only** if this page should be indexed and get locale-prefixed URLs.
5. `app/layout.tsx`: add the route to the speculation-rules exclusion list when the page is heavy.
6. `README.md`: a row in the tool table.
7. `docs/TOOLS.md`: a section describing the tool.

If the tool is useful to AI agents and is pure text-in, text-out, also add it to `TOOLS` in `lib/mcp/server.ts`. Do not force file or media operations into the text-only MCP API.

### Code style

- TypeScript strict mode. Avoid `any`, and type props and return values.
- Put `"use client"` only in components that need it.
- Use the shadcn/ui components in `components/ui/` and the existing Tailwind tokens. Follow the visual rules in [DESIGN.md](./DESIGN.md).
- Make it accessible: labelled controls, keyboard support, visible focus, and `aria-live` for results.
- Write error messages that tell the user what to do next.

---

## 🌍 Translations

Every language has its own file in `lang/`: `lang/en.json`, `lang/fr.json`, `lang/hi.json` and so on (42 files). Each file has four parts:

| Part | What it holds |
| :--- | :--- |
| `messages` | UI text, grouped by area (`nav`, `home`, `catalog`, …). Placeholders like `{count}` must stay as they are. |
| `toolNames` | Full tool names, e.g. `"Quick Draw": "Dibujo rápido"` |
| `toolWords` | Single words used to translate the remaining tool names word by word |
| `pages` | Title and description for each indexed page path. A page with no entry uses English. |

- To fix or improve a translation, edit only that language's file.
- Every file must have exactly the same `messages` keys as `en.json`; `tests/unit/lang-files.test.ts` checks this.
- When you add a UI string, add it to `en.json` and to every other language file in the same PR.

## 🧪 Before you open a pull request

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

Run `npm run test:bundle` after `npx next build` when the PR adds a dependency or can change first-load JS.

CI (`.github/workflows/ci.yml`) runs the same checks on every pull request. Add or update a unit test whenever you change something in `lib/`. A bug fix should come with a test that fails without the fix.

Thank you for contributing! 💙
