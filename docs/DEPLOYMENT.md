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

Under the hood, `npm run build` runs two sequential tasks:
1. `next build`: Invokes Next.js with Turbopack, performing TypeScript verification, bundling, tree-shaking, CSS minification, and static route pre-rendering (`/`, `/json-formatter`, `/code-visualizer`, `/sql-visualization`, `/image-editor`, etc.) into `out/`.
2. **IndexNow** (`.github/workflows/indexnow.yml`): after each successful **production** deployment, a GitHub Action submits every URL in the live `sitemap.xml` to IndexNow (Bing, Yandex, Seznam). The build itself makes no network calls. It can also be run by hand from the Actions tab.

### IndexNow key

Search engines verify submissions by fetching `https://webutils.site/<key>.txt`, so the key must be the same on every deploy. The key file is committed as `public/04a5ce9d20f4475e920fdc8b6a471ca5.txt` and the IndexNow workflow picks it up automatically. To change the key, replace that file with a new `<32 hex chars>.txt` whose content is its own name.

---

## 🌐 Hosting on Vercel

Web Utils is pre-configured for zero-configuration deployment on **Vercel**:

1. **Connect Repository**: Import the `nishanth-kj/Web-Utils` repository in the Vercel dashboard.
2. **Framework Preset**: Select **Next.js**.
3. **Node.js Version**: Select Node.js **22.x** (Node 20 is end-of-life; CI runs on 22).
4. **Build & Output Settings**:
   - Build Command: `npm run build`
   - Output Directory: `out` (the app uses `output: 'export'`)
   - Install Command: `npm install`
5. **Environment Variables**: none are required.

### Security headers

`vercel.json` adds `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN` / `frame-ancestors 'self'` (prevents clickjacking) and a `Permissions-Policy` that disables camera, microphone and geolocation. HTML and SVG previews are isolated in the browser (opaque-origin sandboxed iframes and `<img>` rendering), so they don't depend on these headers.

### Ads and consent

- `public/ads.txt` is `google.com, pub-2215957287486434, DIRECT, f08c47fec0942fa0`.
- Root `<head>` includes `<meta name="google-adsense-account" content="ca-pub-2215957287486434">` and the official `adsbygoogle.js?client=ca-pub-2215957287486434` snippet. Ad requests stay paused until cookie consent on a shipped page (`components/ads/AdsScript.tsx`).
- Google Tag Manager loads only after a visitor accepts the cookie banner (`components/common/ConsentGate.tsx`). Visitors can change their choice from **Cookie settings** in the footer.
- Coming Soon catalog routes are `noindex`, listed in `robots.txt` as `Disallow`, and never unpause ad requests.
- Explicit ad placements use `components/ads/AdSlot.tsx` (labelled, reserved height). It is currently placed below the tool list on the homepage, never next to tool controls. Pass a different `slot` to use a dedicated AdSense unit for a placement.
- For visitors in the EEA, UK and Switzerland, Google requires a Google-certified consent management platform (CMP) for personalized ads. The simplest option is AdSense's own **Privacy & messaging → European regulations** message; if you enable it, review whether the custom banner should still show in those regions.

---

## ☁️ Hosting on Cloudflare (with the MCP endpoint)

The same static export also deploys to Cloudflare Workers, which additionally serves the MCP endpoint at `/mcp`.

- **`wrangler.jsonc`** uploads `out/` as static assets and runs `lib/mcp/http.ts` **only** for `/mcp`. Every other path is served straight from the assets, and missing pages get `404.html`.
- **`public/_headers`** mirrors the security headers in `vercel.json`.
- **`public/_redirects`** mirrors the `redirects` in `vercel.json` (the old `/view/<format>` URLs).
- Cloudflare Workers **Free** allows 20,000 static files per version. `npm run build` prunes Next.js 16 duplicate RSC segment files (`__next._full.txt`, `__next._head.txt`, `__next._index.txt`) after `next build` so an 800-tool export stays under that cap. HTML, per-route `.txt` payloads, and `_next/static` stay.

```bash
npm run build                  # next build, then prune duplicate RSC files
npx wrangler dev               # local preview, including /mcp
npx wrangler deploy            # needs a Cloudflare login (npx wrangler login)
```

Check the endpoint with `npx @modelcontextprotocol/inspector` pointed at `http://localhost:8787/mcp`.

Vercel deployments keep working unchanged. The static export there has no `/mcp`, because Next.js static export can't host functions.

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
