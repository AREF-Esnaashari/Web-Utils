# Performance ⚡

Client-side tools must stay responsive while they chew through large files. This page is the benchmark matrix, bundle policy, and CI hooks for that work.

Measurements below were taken on 2026-12-12, Windows 11, Chrome-class V8, Node 22, this repository at `WU-#80`. Re-run `npm test` (logs the image-ops sample) and `npm run build && node tests/check-bundle.mjs` to refresh numbers. CI records pass/fail, not the exact milliseconds — runner hardware varies too much for hard duration thresholds.

## Routes and tool-ready time

| Route | What is loaded on first visit | Typical tool-ready | Notes |
| :--- | :--- | :--- | :--- |
| `/` | App shell, first 36 tool cards | < 1 s on broadband | Remaining cards mount as you scroll (`lib/visible-tools.ts`); sidebar categories stay collapsed until opened |
| `/time`, `/qr`, `/crypto` | Route chunk, no Monaco / WASM / mermaid | < 1 s | Lightweight utilities |
| `/json-formatter` and other format pages | Monaco (dynamic) when the editor mounts | Editor skeleton then Monaco | `components/tool-kit/lazy-monaco.tsx` |
| `/password` | Route chunk; WASM on first generate / strength / crack | WASM fetch + init after interaction | `getWasmModule()` |
| `/image-editor` | Route chunk, canvas | Immediate empty drop zone | Worker starts on first large op / export |
| `/video-editor` | Route chunk, MediaRecorder capability check | Immediate empty drop zone | Export is real-time, window thread |
| `/code-visualizer` | Monaco; Pyodide from jsDelivr only for Python | JS trace ~tens of ms; Python dominated by runtime download | Cancel stops an in-flight run |
| `/sql-visualization` | Route chunk; `node-sql-parser` per dialect; sql.js WASM on preview | Parser on first run | `lib/sql-visu/get-parser.ts` |
| `/uml` | Mermaid on first render | Mermaid download | `lib/uml/render.ts` |
| `/code-video` | Route chunk; `mp4-muxer` on MP4 export | Export uses WebCodecs | Dynamic `import("mp4-muxer")` |

Heavy libraries are not imported from `components/layout` or `app/layout.tsx`. Speculation rules exclude tool routes so prerender does not fetch them on hover.

## Representative operations

| Tool | Input | Operation | Main thread | Duration (order of magnitude) | Peak memory |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Image editor | 512×512 PNG | Live CSS filters | Window (GPU canvas) | < 16 ms / frame | 1–2 canvas bitmaps |
| Image editor | ≥ 4 MP raster | Rotate / flip / crop / resize / export | Dedicated Worker (`lib/image/image.worker.ts`), transferable `ArrayBuffer` | Hundreds of ms, UI stays interactive | One extra RGBA buffer |
| Image editor | Small raster export | `canvas.toBlob` | Window | < 100 ms | — |
| Video editor | 10 s clip, 1080p | Trim + WebM | Window, rAF per frame | ~real time of the trimmed range | Encoder + canvas |
| Password cracker | 10k-word list | Dictionary attack | Dedicated Worker + WASM | Seconds, progress + cancel | Word list string |
| Password cracker | Brute force demo cap | `brute_force_batch` | Dedicated Worker + WASM | Bounded to ~1e9 guesses | — |
| Code visualizer | Sample JS | Trace | Window (interpreter is already chunked) | < 100 ms typical | Trace steps array |
| Code visualizer | Python | Load Pyodide + trace | Window, runtime from CDN | Seconds on first use | Pyodide heap |
| Code typing video | Short snippet | MP4 via WebCodecs | Window, yields every few frames | Depends on length/fps | Frame canvas + muxer |

Main-thread blocking is avoided by: workers for image pixels and password hashing; `setTimeout`/`rAF` yields in video and code-video export; dynamic `import()` for Monaco, Prettier, mermaid, sql.js, Pyodide, mp4-muxer, html-to-image.

## Bundle policy

`tests/check-bundle.mjs` (CI, after `next build`) asserts:

1. First-load JS for `/`, `/time`, `/qr`, `/about` does not contain Monaco, Pyodide, mermaid, sql.js, mp4-muxer, password WASM, or js-interpreter.
2. That first-load JS stays under **1600 KB** (includes the 42-locale UI dictionary; `/time` also loads GSAP and dnd-kit).
3. No single exported JS chunk exceeds **3.5 MB** (the lazy-loaded `@babel/standalone` chunk is ~2.9 MB).

`tests/e2e/lazy-loading.spec.ts` visits `/` and `/time` and fails if the page requests those heavy URLs.

## Worker and WASM tests

| Area | Where |
| :--- | :--- |
| Protocol, transferables, cancel, fallback | `tests/unit/workers.test.ts` |
| Image kernels | `tests/unit/image-ops.test.ts` |
| Password job (fake WASM) | `tests/unit/password-crack.test.ts` |
| Smoke + lazy-loading | `tests/e2e/` |

CI (`npm test`, `npx next build`, bundle check, Playwright) runs on every pull request. Failures name the file and assertion. Duration numbers are logged, not gated, so a slow runner cannot flake the suite.

## How to profile locally

1. `npx next build && npx serve out -l 4173`
2. Chrome DevTools → Performance: interact with the tool, look for long tasks > 50 ms on the main thread during export/trace/crack.
3. Coverage / Network: confirm Monaco / `wasm_bg.wasm` / mermaid are requested only on their routes.
4. Memory: take a heap snapshot before and after exporting a large image; the worker should drop the transferred buffer.
