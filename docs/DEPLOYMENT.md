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

## 🌐 Hosting: GitHub Pages behind Cloudflare

Production is a static export (`output: 'export'`) published by GitHub Actions to **GitHub Pages**, which serves the main traffic. **Cloudflare** carries the traffic for `webutils.site` (DNS, proxy/CDN, TLS, security headers, redirects) and keeps a warm backup copy on Workers. Nothing is deployed to Vercel.

`.github/workflows/deploy.yml` runs on every push to `main` (and by hand from the Actions tab): `npm ci`, `npm run build`, then deploys `out/` to Pages and, as a backup, to Cloudflare Workers. `npm run build` runs `next build` and writes static pages for old URLs (`scripts/write-redirect-pages.mjs`).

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

### Cloudflare Workers backup (and /mcp)

The same `out/` build is also deployed to Cloudflare Workers by the `backup-cloudflare` job in `deploy.yml`, so a current copy is always warm. It needs two repository secrets: `CLOUDFLARE_API_TOKEN` (template **Edit Cloudflare Workers**, plus **Zone → Workers Routes → Edit** for webutils.site) and `CLOUDFLARE_ACCOUNT_ID`. Without them the job skips. A failed backup deploy never blocks Pages.

- `wrangler.jsonc` uploads `out/` as static assets and runs `lib/mcp/http.ts` only for `/mcp`. Its route `webutils.site/mcp*` sends just the MCP endpoint to the Worker; every other path goes to GitHub Pages.
- `public/_headers` and `public/_redirects` apply on the Worker copy only (Pages ignores them, Cloudflare rules cover the main site).
- Cloudflare Workers **Free** allows 20,000 static files per version, so `wrangler.jsonc` sets `build.command` to `npm run prune:cloudflare` (`scripts/prune-export-assets.mjs`), which runs before every `wrangler deploy` (the backup job and Cloudflare Workers Builds). It deletes the duplicate Next.js 16 RSC segment files (`__next._full.txt`, `__next._head.txt`, `__next._index.txt`) and fails if the export is still over the cap. Pages keeps those files: the client router prefetches them, and removing them makes every prefetched link log a 404.
- The backup also answers at `https://web-utils.<your-subdomain>.workers.dev`. Check it there any time.

**Failover when GitHub Pages is down:** Cloudflare dashboard → Workers & Pages → `web-utils` → Settings → Domains & Routes → add route `webutils.site/*` (zone webutils.site). Traffic moves to the Worker within seconds. Delete that route to send traffic back to Pages. The DNS records stay as they are.

```bash
npx wrangler dev               # local preview of the Worker copy, including /mcp
npx wrangler deploy            # manual backup deploy (needs npx wrangler login)
```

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
