# System Architecture 🏛️

This document outlines the architectural patterns, runtime execution models, and technology decisions behind **Web Utils**.

---

## 🎯 Architecture Philosophy

Traditional web utility sites often rely on server-side processing, introducing network latency, security risks, and potential data leakage. Web Utils operates on a strictly **client-first paradigm**:

```text
[ User Browser ]
  ├── Static Assets & JS Chunks (Next.js 16 / Turbopack)
  ├── Sandboxed Execution Engine
  │     ├── Pyodide (Python in WebAssembly)
  │     ├── JS-Interpreter (Sandboxed AST interpreter)
  │     └── SQLite (Rust crate `wasm/crates/sql`, loaded via `wasm/loader.ts`)
  ├── Background workers (`lib/workers/tool-worker.ts`)
  │     ├── Image pixel ops / export
  │     └── Password cracker (Rust WASM)
  ├── Rendering & Graphics Subsystem
  │     ├── React Flow (@xyflow/react for ER diagrams & Call Stack)
  │     ├── HTML5 Canvas 2D Context (Image, Video & Draw)
  │     └── MediaRecorder API (WebM/MP4 exports)
  └── Cryptography Engine (Native Web Crypto API + password WASM)
```

No code, database schemas, uploaded images, or credentials ever leave the client machine.

---

## 🧩 Technology Stack Breakdown

### 1. Framework & Application Layer

- **Next.js 16 (App Router)**: Utilizing React Server Components for static shells, layout metadata, and JSON-LD structured data, while scoping interactivity to `"use client"` feature boundaries.
- **Turbopack**: Fast local development compilation and optimized static site generation (`output: "export"` capable).
- **TypeScript**: Strict type enforcement across all tool registries, AST data structures, and canvas pipeline options.

### 2. UI & Interaction Layer

- **Tailwind CSS**: Utility-first responsive styling with custom CSS variables for theme switching.
- **Radix UI Primitives**: Accessible dialogs, dropdowns, sliders, tabs, tooltips, and popovers.
- **Lucide Icons**: Standardized, lightweight iconography.
- **Next Themes**: Zero-flash dark and light theme switching stored in `localStorage`.
- **Sonner**: Toast notification system.

### 3. Editor & Execution Runtimes

- **Monaco Editor (`@monaco-editor/react`)**: The editor behind Visual Studio Code, loaded dynamically to minimize initial bundle size. Provides syntax highlighting, bracket matching, and formatting shortcuts.
- **Pyodide**: Full CPython runtime compiled to WebAssembly. Executes Python code in-browser and leverages `sys.settrace` to record step-by-step frame transitions and heap object states.
- **JS-Interpreter**: Isolated JavaScript interpreter written in JavaScript. Walks code AST nodes step-by-step to capture scope changes and variable states without `eval()` security risks.
- **React Flow (`@xyflow/react`)**: Node-based graph canvas used for dynamic ER diagram visualization and heap memory pointers.

### 4. Media Processing Layer

- **HTML5 Canvas 2D**: Performs pixel-level manipulation, image filters (brightness, contrast, saturation, grayscale), freeform crops, and rotations.
- **MediaRecorder API**: Captures canvas animation streams to encode in-browser WebM and MP4 video recordings.

---

## 🗂️ Project Directory Structure

The full rules live in [Project Structure](./STRUCTURE.md); this is the map.

```text
Web-Utils/
├── app/                        # Routes only: one top-level folder per tool
│   ├── <slug>/                 # layout.tsx (metadata) + page.tsx (thin)
│   │   └── _components/        # Private UI for multi-file tools (code-visualizer, sql-visualization, draw, …)
│   ├── [locale]/[[...slug]]/   # Translated copies of indexable pages
│   ├── og/[image]/             # Build-time Open Graph images
│   ├── layout.tsx              # Root HTML shell & Speculation rules
│   └── sitemap.ts, robots.ts, manifest.ts
├── components/
│   ├── tools/                  # One file per single-file tool: <slug>.tsx
│   ├── tool-kit/               # Shared tool scaffolds: file/form/text tool, page shell, drop zone, …
│   ├── layout/                 # App shell: navbar, sidebar, footer, command menu, providers
│   ├── consent/  ads/  seo/    # Cookie consent, ad slots, JSON-LD
│   ├── editor/  workspace/  format-tool/  preview-pane/  json/   # Features shared by several routes
│   └── ui/                     # Radix & Tailwind UI primitives
├── hooks/                      # Shared React hooks
├── lang/                       # One JSON file per language: en.json, fr.json, … (UI text, tool names, page titles)
├── lib/                        # Framework-free logic
│   ├── catalog/                # Catalog registry (index.ts) and per-domain handlers
│   ├── i18n/  seo/  og/        # Locale logic (loads lang/*.json), tool metadata, OG cards
│   ├── workers/                # Typed worker protocol, client and handlers
│   ├── image/  password/  video-to-mp3/   # Worker-backed processing (*.worker.ts)
│   ├── constants/              # Tool registry (tools.ts), formats, GitHub links
│   ├── mcp/                    # Cloudflare Worker entry for /mcp
│   └── *.ts                    # Pure logic for individual tools, unit-tested in tests/unit/
├── data/  types/               # Static data, ambient declarations
├── tests/unit/                 # Vitest, including architecture.test.ts
├── scripts/  extension/  wasm/ # Build scripts, browser/editor extensions, WASM crates and loaders
├── docs/                       # Architecture, structure, workers, WASM, performance
└── public/                     # Static assets, ads.txt
```

### Enforced Dependency Direction

The codebase enforces a strict one-way dependency DAG via ESLint (`eslint.config.mjs`) and unit tests (`tests/unit/architecture.test.ts`):

- `app/` → may import from `components/`, `hooks/`, and `lib/`
- `components/` & `hooks/` → may import from `lib/` (must not import from `app/`)
- `lib/` → pure TypeScript business/processing logic (must not import `react`, `react-dom`, `hooks/`, `components/`, or `app/`, except `lib/seo/tool-seo.tsx` metadata/JSON-LD helper)

---

## 🚀 Performance Optimizations

1. **Dynamic Code Splitting**: Heavy dependencies such as Monaco Editor, Pyodide WASM, Prettier, mermaid, sql.js, `mp4-muxer`, and `html-to-image` are loaded on-demand only when their respective tool is accessed. CI (`tests/check-bundle.mjs`) fails if they appear in homepage first-load JS.
2. **Speculation Rules API**: The root layout prerenders light pages and excludes tool routes so hover does not fetch Monaco or WASM.
3. **Web Workers**: Image export/transforms on large rasters and the password cracker run in Dedicated Workers with transferable buffers and a main-thread fallback. See [Workers](./WORKERS.md).
4. **Rust/WASM**: Used only for password hashing/generation, lazy-loaded. See [WASM](./WASM.md).
5. **Long-running UX**: `OperationStatus` and `FileDropZone` standardise progress, cancel, retry, and file-size warnings.

Benchmarks, bundle budgets, and how to profile: [Performance](./PERFORMANCE.md).
