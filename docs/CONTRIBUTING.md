# Contributing to Web Utils 🤝

Thank you for helping out. Web Utils welcomes bug reports, fixes, new tools, documentation and performance work. This guide covers everything you need, from your first question to a merged pull request.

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

Every change starts from an issue, and everything is named after it with the **`WU-#<issue>`** prefix:

| What | Format | Example |
| :--- | :--- | :--- |
| Branch | `WU-#<issue>-<short-slug>` | `WU-#27-api-client` |
| Commit subject | `WU-#<issue> <description>` | `WU-#27 Add API client tool` |
| PR title | `WU-#<issue> <description>` | `WU-#29 Fix vitest crash on Windows drive paths` |
| PR body | ends with `Closes #<issue>` | `Closes #27` |

Write the description in the imperative ("Add…", "Fix…", "Remove…"). Branch from the latest `main`:

```bash
git switch main && git pull upstream main
git switch -c "WU-#123-short-slug"
```

**Pull requests:** pick the template that fits by adding `?template=…` to the compare URL:
[`new_tool.md`](../.github/PULL_REQUEST_TEMPLATE/new_tool.md) · [`bug_fix.md`](../.github/PULL_REQUEST_TEMPLATE/bug_fix.md) · [`feature.md`](../.github/PULL_REQUEST_TEMPLATE/feature.md) · [`docs.md`](../.github/PULL_REQUEST_TEMPLATE/docs.md).
Keep one issue per PR. PRs are **squash-merged**, so the PR title becomes the commit on `main`.

---

## 📐 Project rules

These come from how the site is built and what users rely on. Pull requests that break them are sent back.

1. **Client-side only.** User input and files never leave the browser. Don't add a backend for processing. The only server code is the stateless MCP endpoint in `lib/mcp/http.ts`.
2. **One top-level route per tool.** Every tool has its own URL (`/api-client`, `/json-formatter`). Don't nest tools under a parent route, and don't add a `/tools/[slug]` catch-all. If a URL ever moves, add a 301 in **both** `vercel.json` (`redirects`) and `public/_redirects`.
3. **Pure logic in `lib/`, with tests.** Parsing, converting and computing go in a DOM-free module under `lib/`, unit-tested in `tests/unit/`. Components only render and wire up events.
4. **Load heavy things on demand.** Large libraries (Monaco, Mermaid, Pyodide, sql.js, mp4-muxer) are loaded with dynamic `import()` when a tool needs them, never in a shared bundle or layout. `tests/check-bundle.mjs` enforces this after a production build.
5. **Workers for CPU-heavy work.** Image pixels and password cracking use `lib/tool-worker.ts` (typed run/progress/cancel/error, transferable buffers, main-thread fallback). See [Workers](./WORKERS.md). Do not put File/Canvas/MediaRecorder work in a worker unless the API exists there.
6. **Rust/WASM only with evidence.** Follow [WASM](./WASM.md). Keep browser APIs in TypeScript. Lazy-load `getWasmModule()` from the tools that need it.
7. **SVG only for icons and artwork.** Don't add PNG or ICO icons.
8. **No AI attribution** in code, comments, docs, commit messages or PR descriptions.

### Adding a new tool

A tool is registered in seven places. The [`new_tool.md`](../.github/PULL_REQUEST_TEMPLATE/new_tool.md) PR template has the same list as a checklist.

1. `app/<route>/layout.tsx`: `metadata` (title, description, keywords, `alternates.canonical`, Open Graph) and `SoftwareApplication` JSON-LD. Copy an existing tool such as `app/api-client/layout.tsx`.
2. `app/<route>/page.tsx`: render your component inside `ToolPageShell`.
3. `lib/constants/tools.ts`: the entry that drives the sidebar, homepage, search and breadcrumbs.
4. `app/sitemap.ts`: add the route to `TOOL_ROUTES`.
5. `app/layout.tsx`: add the route to the speculation-rules exclusion list.
6. `README.md`: a row in the tool table.
7. `docs/TOOLS.md`: a section describing the tool.

If the tool is useful to AI agents and is pure text-in, text-out, also add it to `TOOLS` in `lib/mcp/server.ts`. It then becomes available through the MCP endpoint and all three extensions automatically.

### Code style

- TypeScript strict mode. Avoid `any`, and type props and return values.
- Put `"use client"` only in components that need it.
- Use the shadcn/ui components in `components/ui/` and the existing Tailwind tokens. Follow the visual rules in [DESIGN.md](./DESIGN.md).
- Make it accessible: labelled controls, keyboard support, visible focus, and `aria-live` for results.
- Write error messages that tell the user what to do next.

---

## 🧪 Before you open a pull request

```bash
npm run lint
npm run typecheck
npm test
npm run build && npm run test:e2e
```

CI (`.github/workflows/ci.yml`) runs the same checks on every pull request. Add or update a unit test whenever you change something in `lib/`. A bug fix should come with a test that fails without the fix.

Thank you for contributing! 💙
