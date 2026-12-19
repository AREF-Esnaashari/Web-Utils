# System Architecture 🏛️

This document outlines the architectural patterns, runtime execution models, and technology decisions behind **Web Utils**.

---

## 🎯 Architecture Philosophy

Traditional web utility sites often rely on server-side processing, introducing network latency, security risks, and potential data leakage. Web Utils operates on a strictly **client-first paradigm**:

```
[ User Browser ]
  ├── Static Assets & JS Chunks (Next.js 16 / Turbopack)
  ├── Sandboxed Execution Engine
  │     ├── Pyodide (Python in WebAssembly)
  │     ├── JS-Interpreter (Sandboxed AST interpreter)
  │     └── sql-wasm (SQLite WASM)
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

```
Web-Utils/
├── app/                        # Next.js App Router routes & metadata
│   ├── code-visualizer/        # /code-visualizer route
│   ├── sql-visualization/      # /sql-visualization route
│   ├── code-video/             # /code-video route
│   ├── image-editor/           # /image-editor route
│   ├── video-editor/           # /video-editor route
│   ├── json-formatter/ …       # one route per format (html-preview, csv-viewer, …)
│   ├── editor/                 # /editor route
│   ├── draw/                   # /draw canvas route
│   ├── crypto/                 # /crypto cryptographic tools
│   ├── password/               # /password strength & generator
│   ├── time/                   # /time epoch converter
│   ├── dummy/                  # /dummy mock file generator
│   ├── layout.tsx              # Root HTML shell & Speculation rules
│   └── sitemap.ts              # Automated dynamic XML sitemap
├── components/                 # Feature-scoped & shared UI components
│   ├── code-visualizer/        # Stack frame nodes, heap nodes, canvas
│   ├── sql-visualization/      # ER diagram view, query flow, schema tabs
│   ├── image-editor/           # Crop overlays, filters, canvas ops
│   ├── video-editor/           # Trimming scrubber, canvas exporter
│   ├── shared/                 # ToolPageShell, resizable panes
│   └── ui/                     # Radix & Tailwind UI primitives
├── hooks/                      # Shared React hooks (useEditor, useFavorites, useLocalStorage, …)
├── lib/                        # Core framework-independent libraries & constants
│   ├── catalog/                # Domain-split catalog tool handlers (pdf, image, audio, data, …)
│   ├── catalog-ops.ts          # Typed catalog handler registry & router
│   ├── tool-worker.ts          # Typed worker protocol, client, image & password workers
│   ├── image/                  # Pixel kernels and worker-backed processImage()
│   ├── password/               # Hash-cracker jobs (WASM in a worker)
│   ├── code-visualizer/        # JS/Python tracers and layout engines
│   ├── constants/              # Tool registry (tools.ts) & navigation
│   └── formats.ts              # Supported document format definitions
├── wasm/                       # Rust crate + wasm-pack output (password/hash)
├── docs/                       # Architecture, workers, WASM, performance
├── public/                     # Static assets, sql-wasm, ads.txt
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
