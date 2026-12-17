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

Under the hood, `npm run build` runs `next build`, then prunes duplicate RSC files and writes the redirect pages. Around it:
1. `next build`: Invokes Next.js with Turbopack, performing TypeScript verification, bundling, tree-shaking, CSS minification, and static route pre-rendering (`/`, `/json-formatter`, `/code-visualizer`, `/sql-visualization`, `/image-editor`, etc.) into `out/`.
2. **IndexNow** (`.github/workflows/indexnow.yml`): after each successful run of the **Deploy** workflow, a GitHub Action submits every URL in the live `sitemap.xml` to IndexNow (Bing, Yandex, Seznam). The build itself makes no network calls. It can also be run by hand from the Actions tab.

### IndexNow key

Search engines verify submissions by fetching `https://webutils.site/<key>.txt`, so the key must be the same on every deploy. The key file is committed as `public/04a5ce9d20f4475e920fdc8b6a471ca5.txt` and the IndexNow workflow picks it up automatically. To change the key, replace that file with a new `<32 hex chars>.txt` whose content is its own name.

---

## 🌐 Hosting: Cloudflare Workers

Production is a static export (`output: 'export'`) served by **Cloudflare Workers** (static assets) at `webutils.site`. Cloudflare also handles DNS, TLS, the CDN, security headers and redirects. A copy is published to **GitHub Pages** as a warm backup. Vercel is not used: the old Vercel project should be deleted and must not hold the domain.

`.github/workflows/deploy.yml` runs on every push to `main` (and by hand from the Actions tab): `npm ci`, `npm run build`, then deploys `out/` to Cloudflare Workers (production) and GitHub Pages (backup). `npm run build` runs `next build` (which also renders the per-tool Open Graph images through `app/og/[image]/route.tsx`), prunes duplicate Next.js 16 RSC segment files (`scripts/prune-export-assets.mjs`), and writes static pages for old URLs (`scripts/write-redirect-pages.mjs`).

### One-time Cloudflare setup

1. **API token for GitHub Actions.** Cloudflare dashboard → My Profile → API Tokens → Create Token → template **Edit Cloudflare Workers**, then add **Zone → Workers Routes → Edit** for `webutils.site`. In GitHub, add repository secrets `CLOUDFLARE_API_TOKEN` (the token) and `CLOUDFLARE_ACCOUNT_ID` (from the Workers & Pages overview). Without them the deploy job skips with a warning.
2. **DNS.** The `webutils.site` record must be **Proxied** (orange cloud) so the Worker route `webutils.site/*` in `wrangler.jsonc` applies. The Worker answers every request, so the record's target is never contacted. Once Vercel is gone, point it at a placeholder instead of Vercel: `AAAA @ 100::` (Proxied). Add `www` the same way (`AAAA www 100::`, Proxied) for the redirect rule below.
3. **SSL/TLS → Overview:** Full (strict).
4. **Rules → Redirect Rules:** `www.webutils.site/*` → `https://webutils.site/${1}` (301).

`public/_headers` (security headers) and `public/_redirects` (old `/view/<format>` URLs) are applied by the Worker.

Notes:
- `wrangler.jsonc` uploads `out/` as static assets and runs `lib/mcp/http.ts` only for `/mcp` (`run_worker_first`); every other path is served from the assets.
- Cloudflare Workers **Free** allows 20,000 static files per version, so `npm run build` prunes duplicate Next.js 16 RSC segment files and fails if the export is still over the cap.
- Every deploy is also reachable at `https://web-utils.<your-subdomain>.workers.dev`.

```bash
npx wrangler dev               # local preview of the production Worker, including /mcp
npx wrangler deploy            # manual production deploy (needs npx wrangler login)
```

### GitHub Pages backup

The same build is deployed to GitHub Pages (**Settings → Pages → Source:** GitHub Actions) at `https://nishanth-kj.github.io/Web-Utils/`. It has no custom domain. If Workers is ever down, point `webutils.site` at Pages: set the Pages custom domain to `webutils.site`, replace the `100::` record with GitHub's A/AAAA records (`185.199.108.153`–`185.199.111.153`, `2606:50c0:8000::153`–`2606:50c0:8003::153`), and remove the Worker route.

### PR previews (GitHub only)

Every pull request gets its own preview at `https://preview.webutils.site/pr-<number>/`, built and hosted with GitHub Actions and GitHub Pages (`.github/workflows/preview.yml`). A comment on the PR links to it; it updates on every push and is deleted when the PR closes. Previews never load ads or analytics (`NEXT_PUBLIC_DEPLOY_ENV=preview`), and the previews site's `robots.txt` blocks all crawling.

Previews are built with `NEXT_PUBLIC_BASE_PATH=/pr-<number>`. `next/link`, the router and `/_next` assets pick that up automatically; any other root-relative URL in code (a `fetch("/…")`, a wasm path) must go through `withBasePath()` from `lib/base-path.ts`.

One-time setup:

1. Create an empty public repository `nishanth-kj/Web-Utils-previews` (another name works: set it as the repository variable `PREVIEWS_REPO`).
2. Make an SSH key pair (`ssh-keygen -t ed25519 -f previews -N ""`). Add `previews.pub` to the previews repository as a **deploy key with write access**, and `previews` (the private key) to this repository as the secret `PREVIEWS_DEPLOY_KEY`.
3. Open any PR once, so the workflow creates the `gh-pages` branch. Then, in the previews repository, set **Settings → Pages → Source:** Deploy from a branch, `gh-pages`, `/ (root)`, and custom domain `preview.webutils.site` (the workflow also writes the `CNAME` file).
4. In Cloudflare DNS add `CNAME preview → nishanth-kj.github.io`, **DNS only** until GitHub issues the certificate, then proxied if you like. Verify `preview.webutils.site` in your GitHub Pages domain settings too.

Pull requests from forks get no preview, because GitHub doesn't give their workflows the deploy key. GitHub Pages sites are limited to 1 GB, so keep an eye on the previews repo if many PRs are open at once.

### Ads and consent

- `public/ads.txt` is `google.com, pub-2215957287486434, DIRECT, f08c47fec0942fa0`.
- Root `<head>` includes `<meta name="google-adsense-account" content="ca-pub-2215957287486434">` and the official `adsbygoogle.js?client=ca-pub-2215957287486434` snippet. Ad requests stay paused until cookie consent on a shipped page (`components/ads/AdsScript.tsx`).
- Google Tag Manager loads only after a visitor accepts the cookie banner (`components/common/ConsentGate.tsx`). Visitors can change their choice from **Cookie settings** in the footer.
- Coming Soon catalog routes are `noindex` and never unpause ad requests. They are **not** blocked in `robots.txt`: Google has to crawl a page to see its `noindex`.
- Explicit ad placements use `components/ads/AdSlot.tsx` (labelled, reserved height). It is currently placed below the tool list on the homepage, never next to tool controls. Pass a different `slot` to use a dedicated AdSense unit for a placement.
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
