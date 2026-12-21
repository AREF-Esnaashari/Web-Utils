# Agent guide

Web Utils is a Next.js 16 App Router site built as a static export. Every tool runs in the browser.

Read [docs/STRUCTURE.md](docs/STRUCTURE.md) and [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) before making changes.

## Issue-to-PR workflow

Follow these steps in order whenever working on a GitHub issue:

1. **Get the issue assigned first**
   - Inspect the issue (`gh issue view <number> --comments`) and confirm it is `open` and unassigned. Do not start work on an issue already assigned to someone else without coordinating first.
   - Claim it by commenting `/assign` (`gh issue comment <number> --body "/assign"`). `.github/workflows/issue-assign.yml` assigns the issue and replies with branch/PR naming reminders.
   - Outside contributors can hold up to 10 open assigned issues and must open a PR (a draft is fine) within 7 days (`.github/workflows/issue-claim-expiry.yml`). Move the issue to **In Progress** on the GitHub Project board if applicable.

2. **Read the issue thoroughly**
   - Read the full description, comments, labels (`new-tool`, `bug`, `enhancement`, etc.), and linked issues/PRs.
   - Identify the task type and matching checklist in [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md):
     - **Catalog tool (`new-tool`)**: the route already exists at `app/<slug>/` and `components/tools/<slug>.tsx`; implement it there and add `<slug>` to `IMPLEMENTED_CATALOG_SLUGS` in `lib/constants/tools.ts` only after it runs and tests pass.
     - **Brand-new indexable tool**: follow the indexable-route checklist in [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md).
     - **Bug fix**: identify the root cause (not just the symptom) and write a unit test that fails before the fix and passes after.
     - **Enhancement / docs**: check affected routes, docs, and compatibility requirements.

3. **Check the existing code and docs**
   - Before editing, search and read the existing files for the affected tool, `lib/` helpers, `components/tool-kit/` scaffolds, `components/ui/` primitives, `tests/unit/`, and `lang/` entries.
   - Read [docs/DESIGN.md](docs/DESIGN.md) for UI changes, [docs/WORKERS.md](docs/WORKERS.md) for CPU-heavy work, and `node_modules/next/dist/docs/` for Next.js 16 APIs.
   - Reuse existing `components/tool-kit/`, `lib/`, and worker helpers instead of duplicating logic or adding unnecessary dependencies.

4. **Create a branch from `development`**
   - Sync with the latest `development` branch first (`git fetch origin` — or `upstream` on a fork — then `git switch development` and `git merge --ff-only origin/development`).
   - Create a branch named `WU-<issue>-<short-slug>` with no `#` (e.g. `WU-275-image-combiner`). Never branch from or target `main`.

5. **Implement and verify locally**
   - Follow all architecture, UI, and privacy rules: client-side only, pure logic in `lib/`, kebab-case filenames, dynamic `import()` for heavy libraries, SVG-only icons/artwork, synced `lang/*.json` keys when adding UI strings, and **no AI attribution** in code, comments, docs, commit messages, or PR descriptions.
   - Add or update unit tests in `tests/unit/` and update `README.md`, `docs/TOOLS.md`, and `app/<slug>/layout.tsx` when applicable.
   - Run all local checks before committing or pushing:
     - `npm run lint`
     - `npm run typecheck`
     - `npm test` (on Windows, always use `npm test` via `tests/run-vitest.mjs`, not `vitest` directly)
     - `npm run build`
     - `npm run test:bundle` (required after `npm run build` when dependencies or client imports could affect first-load JS)

6. **Commit and raise a PR**
   - Keep commits clean with imperative subjects formatted as `WU-#<issue> <description>` (keep `#` in commit subjects and PR titles, e.g. `WU-#275 Implement Image Combiner`). One issue per PR.
   - Push your branch and open a pull request **against `development`** (`gh pr create --base development ...`). CI rejects PRs into `main` from any branch other than `development`.
   - Use the matching template in `.github/PULL_REQUEST_TEMPLATE/` (`new_tool.md`, `bug_fix.md`, `feature.md`, or `docs.md`), title it `WU-#<issue> <description>`, check only the verification items actually run, and end the PR body with `Closes #<issue>`.

7. **Wait for checks**
   - Wait for all PR checks to finish (`gh pr checks <pr> --watch`):
     - `CI` (`branch-flow` and `checks`: lint, typecheck, unit tests, static export build, bundle budgets)
     - `PR Preview` / `PR Preview deploy` (publishes `https://dev.webutils.site/pr-<number>/`)
   - If any check fails, inspect the logs (`gh run view <run-id> --log-failed`), fix the issue on your branch, re-run local checks, push, and wait for checks to pass again.

8. **Ask for review**
   - Once all checks pass (and the preview is ready when applicable), ensure the PR is ready for review (`gh pr ready <pr>` if opened as a draft) and request review from `@nishanth-kj` (`.github/CODEOWNERS`, e.g. `gh pr edit <pr> --add-reviewer nishanth-kj`).
   - Share the PR URL, check results, preview link (if posted), and a summary of verified changes with the user/maintainer for review. Do not merge without approval.

## Where code goes

Read [docs/STRUCTURE.md](docs/STRUCTURE.md) before adding or moving files. In short:

- Each tool is a top-level route `app/<slug>/` with a thin `page.tsx` and `layout.tsx`. Its UI is `components/tools/<slug>.tsx`, or `app/<slug>/_components/` when it needs several files.
- Put UI shared by two or more routes in `components/`, shared hooks in `hooks/`, and framework-free logic in `lib/`.
- `lib/` never imports React or UI folders, and `components/` and `hooks/` never import `app/`.
- Name files in kebab-case. Don't add barrel `index.ts` files or re-export shims.

## Checks

```
npm run lint
npm run typecheck
npm test
npm run build
npm run test:bundle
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
