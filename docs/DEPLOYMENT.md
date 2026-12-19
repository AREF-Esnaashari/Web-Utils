# Deployment & Build Guide 🚀

This document details the build pipeline, static site generation, SEO tooling, and hosting deployment process for **Web Utils**.

---

## 🏗️ Production Build Pipeline

Web Utils is designed to compile into an optimized production build that can be hosted on any modern static hosting provider or CDN edge network.

CI also runs `npm run test:bundle` after the static export, which fails if Monaco, Pyodide, mermaid, sql.js, mp4-muxer or password WASM leaked into homepage first-load JavaScript. See [Performance](./PERFORMANCE.md).

The Rust crate in `wasm/` is not rebuilt in CI. If you change `wasm/src`, run `wasm-pack build --target web --out-dir pkg` from `wasm/` and commit `wasm/pkg`. Details: [WASM](./WASM.md).

### Build Command

```bash
npm run build
```

Under the hood, `npm run build` runs `next build`, then writes the redirect pages. Around it:
1. `next build`: Invokes Next.js with Turbopack, performing TypeScript verification, bundling, tree-shaking, CSS minification, and static route pre-rendering (`/`, `/json-formatter`, `/code-visualizer`, `/sql-visualization`, `/image-editor`, etc.) into `out/`.
2. **IndexNow** (`.github/workflows/indexnow.yml`): after each successful run of the **Deploy** workflow, a GitHub Action submits every URL in the live `sitemap.xml` to IndexNow (Bing, Yandex, Seznam). The build itself makes no network calls. It can also be run by hand from the Actions tab.

### IndexNow key

Search engines verify submissions by fetching `https://webutils.site/<key>.txt`, so the key must be the same on every deploy. The key file is committed as `public/04a5ce9d20f4475e920fdc8b6a471ca5.txt` and the IndexNow workflow picks it up automatically. To change the key, replace that file with a new `<32 hex chars>.txt` whose content is its own name.

---

## 🌐 Hosting: production on Cloudflare, staging on GitHub Pages

The site is a static export (`output: 'export'`). **Production** (`main`) is served by the Cloudflare Worker `web-utils` at **https://webutils.site** and `www`, attached as Workers custom domains (`wrangler.jsonc`). **Staging** (`development`) is served by **GitHub Pages** at **https://dev.webutils.site** (a DNS-only `dev` CNAME to `nishanth-kj.github.io`). Nothing is deployed to Vercel.

**Cloudflare Workers Builds** deploys every push to `main` to the Worker (Cloudflare dashboard → Workers & Pages → `web-utils` → Settings → Builds: branch `main` only, previews off). `.github/workflows/deploy.yml` builds the same commit as a check, and also runs `npx wrangler deploy` when the Cloudflare secrets below are set.

### Branches, the dev site and releases

| Push to | Workflow | Result |
| :--- | :--- | :--- |
| `development` | `deploy-staging.yml` | Preview build (no ads or analytics, `robots.txt` disallows all, no sitemap) published to **https://dev.webutils.site** on GitHub Pages. The merged PR gets a comment with the link. |
| `main` | Cloudflare Workers Builds (+ `deploy.yml`) | Production at https://webutils.site on the Cloudflare Worker `web-utils`. |
| `main` | `release.yml` | A version tag and GitHub release, named by date (`v2026.12.19`, then `v2026.12.19.2` the same day), with notes generated from the merged PRs. |

Every pull request targets `development` (the default branch). Only `development` may be merged into `main`; the `branch-flow` job in `ci.yml` fails any other pull request into `main`. Cloudflare Workers Builds builds `main` only and has branch previews turned off, so no other branch or pull request is ever deployed to Cloudflare.

### One-time GitHub setup

1. **Settings → Pages → Build and deployment → Source:** GitHub Actions.
2. **Settings → Pages → Custom domain:** `webutils.site`. With an Actions deploy a `CNAME` file is not needed; the setting is what counts.
3. **Verify the domain** for your account (profile **Settings → Pages → Add a domain**) and add the TXT record it gives you in Cloudflare. This stops anyone else's Pages site from claiming `webutils.site`.
4. After the certificate is issued, tick **Enforce HTTPS**.

### One-time Cloudflare setup (traffic only)

**DNS** for `webutils.site`:

| Type | Name | Content |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `nishanth-kj.github.io` |

Remove the old records that point at Vercel. Leave the records **DNS only** (grey cloud) until GitHub shows the certificate as issued, then switch them to **Proxied** (orange cloud).

- **SSL/TLS → Overview:** Full (strict). Flexible causes a redirect loop with Enforce HTTPS.
- **Rules → Transform Rules → Modify response header** (all incoming requests), set:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `Content-Security-Policy: frame-ancestors 'self'`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`

  GitHub Pages can't set these headers itself. HTML and SVG previews are isolated in the browser (opaque-origin sandboxed iframes and `<img>` rendering), so they don't depend on them.
- **Rules → Redirect Rules** (optional): `www.webutils.site/*` → `https://webutils.site/${1}` (301), and the old `/view/<format>` URLs listed in `public/_redirects` as 301s. Without these rules, the static redirect pages still send visitors and crawlers to the new URL.

### Cloudflare Workers (production and /mcp)

Optional: with the repository secrets `CLOUDFLARE_API_TOKEN` (template **Edit Cloudflare Workers**, plus **Zone → Workers Routes → Edit** and **DNS → Edit** for webutils.site) and `CLOUDFLARE_ACCOUNT_ID`, `deploy.yml` also deploys from GitHub Actions. Without them it only checks the build.

- `wrangler.jsonc` uploads `out/` as static assets for `webutils.site` and `www` (Workers custom domains) and runs `lib/mcp/http.ts` only for `/mcp`.
- `public/_headers` and `public/_redirects` apply in production (the Worker). GitHub Pages (staging) ignores them.
- Cloudflare Workers **Free** allows 20,000 static files per version. The export is under that today; if a deploy fails on the file cap, reduce the exported files before raising the plan.

**Rolling back production:** Cloudflare dashboard → Workers & Pages → `web-utils` → Deployments → pick the previous version → Rollback (or `npx wrangler rollback`). The site switches back within seconds.

```bash
npx wrangler dev               # local preview of the Worker copy, including /mcp
npx wrangler deploy            # manual production deploy (needs npx wrangler login)
```

### PR previews (GitHub Pages)

Every pull request gets its own preview at **`https://preview<PR number>.webutils.site`** (for example `preview1312.webutils.site`), served by **GitHub Pages**. A comment on the PR links to it; it updates on every push and is removed when the PR closes. Previews never load ads or analytics (`NEXT_PUBLIC_DEPLOY_ENV=preview`), and their `robots.txt` blocks all crawling.

GitHub Pages allows one custom domain per repository, so each PR gets its own public repository, `nishanth-kj/web-utils-pr-<number>`, deleted when the PR closes. It takes two workflows, so the token never meets pull request code, even from forks:

1. `preview.yml` (`pull_request`, no secrets) builds the PR and uploads the static site as an artifact.
2. `preview-deploy.yml` (`workflow_run`, with the token) creates the repository if needed, pushes only those static files (with a `CNAME` file) to its `main` branch, turns on Pages with the custom domain, comments the link, and deletes the repository when the PR closes. It never checks out or runs PR code.

**One-time setup** (until the secret exists, previews are skipped with a notice):

1. **Verify the domain** so no one else can claim a `webutils.site` subdomain on GitHub Pages: GitHub → Settings (your account) → Pages → **Add a domain** → `webutils.site`. Add the TXT record it shows in DNS, then click **Verify**.
2. **Wildcard DNS:** in Cloudflare DNS add `CNAME * → nishanth-kj.github.io`, **DNS only** (grey cloud). Explicit records such as `dev` and the Workers domains for `webutils.site`/`www` still take priority.
3. **Token:** GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate, with the scopes **`public_repo`** and **`delete_repo`**. Save it in this repository as the Actions secret **`PREVIEW_PAGES_TOKEN`**.

A new preview subdomain needs a few minutes for GitHub to issue its HTTPS certificate; HTTPS is enforced on the next push after that.

### Ads and consent

- `public/ads.txt` is `google.com, pub-2215957287486434, DIRECT, f08c47fec0942fa0`.
- Root `<head>` includes `<meta name="google-adsense-account" content="ca-pub-2215957287486434">` and the official `adsbygoogle.js?client=ca-pub-2215957287486434` snippet. Ad requests stay paused until cookie consent on a shipped page (`components/ads/ads-script.tsx`).
- Google Tag Manager loads only after a visitor accepts the cookie banner (`components/consent/consent-gate.tsx`). Visitors can change their choice from **Cookie settings** in the footer.
- Coming Soon catalog routes are `noindex` and never unpause ad requests. They are **not** blocked in `robots.txt`: Google has to crawl a page to see its `noindex`.
- Explicit ad placements use `components/ads/ad-slot.tsx` (labelled, reserved height). It is currently placed below the tool list on the homepage, never next to tool controls. Pass a different `slot` to use a dedicated AdSense unit for a placement.
- For visitors in the EEA, UK and Switzerland, Google requires a Google-certified consent management platform (CMP) for personalized ads. The simplest option is AdSense's own **Privacy & messaging → European regulations** message; if you enable it, review whether the custom banner should still show in those regions.

---

## 🔍 SEO & Metadata Architecture

### 1. Dynamic Sitemap (`app/sitemap.ts`)

- Automatically enumerates all tool routes, document format viewer routes, and documentation pages.
- Sets appropriate `changeFrequency` (`weekly` for high-traffic tools, `monthly` for informational pages) and priority weights.

### 2. Speculation Rules & Fast Navigation

- Integrated in `app/layout.tsx` using the native browser Speculation Rules API.
- Automatically prerenders and prefetches adjacent tool pages on mouse hover or viewport idle, providing instant transitions.

### 3. OpenGraph & JSON-LD

- Every major tool route includes a custom `layout.tsx` providing OpenGraph cards and `SoftwareApplication` JSON-LD structured data for rich search engine indexing.

---

## 🧪 Testing Production Builds Locally

To inspect the optimized production output locally before deployment:

```bash
# 1. Compile the build
npm run build

# 2. Serve the build locally
npm run start

# 3. Optional: smoke-test every sitemap URL on desktop and mobile
npm run test:e2e
```
By default, the server will be accessible at [http://localhost:3000](http://localhost:3000).
