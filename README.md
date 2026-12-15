<div align="center">

<img src="public/logo.svg" alt="Web Utils logo" width="96" height="96" />

# Web Utils

**A modern, high-performance, privacy-first utility suite running 100% in your browser.**

800+ free tools for PDFs, images, video, audio, code and data. They run offline in this tab — no uploads, no sign-up, files stay on your device.

<p>
  <a href="LICENSE"><img alt="License MIT" src="https://img.shields.io/github/license/nishanth-kj/Web-Utils?logo=opensourceinitiative&amp;logoColor=white&amp;color=00ADD8" /></a>
  <a href="https://nextjs.org/"><img alt="Next.js 16" src="https://img.shields.io/badge/Web-Next.js%2016-black?logo=nextdotjs&amp;logoColor=white" /></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript 5" src="https://img.shields.io/badge/Lang-TypeScript%205-3178C6?logo=typescript&amp;logoColor=white" /></a>
  <a href="https://tailwindcss.com/"><img alt="Tailwind CSS 4" src="https://img.shields.io/badge/CSS-Tailwind%204-06B6D4?logo=tailwindcss&amp;logoColor=white" /></a>
  <a href="https://webutils.site"><img alt="Website" src="https://img.shields.io/badge/Website-webutils.site-0ea5e9?logo=googlechrome&amp;logoColor=white" /></a>
  <a href="https://github.com/nishanth-kj/Web-Utils/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/nishanth-kj/Web-Utils/ci.yml?branch=main&amp;logo=githubactions&amp;logoColor=white&amp;label=CI" /></a>
  <a href="https://github.com/nishanth-kj/Web-Utils"><img alt="GitHub Stars" src="https://img.shields.io/github/stars/nishanth-kj/Web-Utils?logo=github&amp;label=Stars" /></a>
  <a href="https://github.com/nishanth-kj/Web-Utils/discussions"><img alt="GitHub Discussions" src="https://img.shields.io/github/discussions/nishanth-kj/Web-Utils?logo=github&amp;label=Discussions" /></a>
  <a href="https://github.com/nishanth-kj/Web-Utils/issues"><img alt="GitHub Issues" src="https://img.shields.io/github/issues/nishanth-kj/Web-Utils?logo=github&amp;label=Issues" /></a>
</p>

[**Explore Live Demo**](https://webutils.site) • [**Documentation**](docs/README.md) • [**Discussions**](https://github.com/nishanth-kj/Web-Utils/discussions) • [**Report a Bug**](https://github.com/nishanth-kj/Web-Utils/issues/new?template=bug_report.yml) • [**Request a Feature**](https://github.com/nishanth-kj/Web-Utils/issues/new?template=feature_request.yml)

**If Web Utils saves you time, please ⭐ [star the repo](https://github.com/nishanth-kj/Web-Utils). It helps other developers find it.**

</div>

---

## 🌟 Highlights

- **🔒 100% Client-Side & Private** — All parsing, rendering, video recording, and media processing run locally in your browser. Nothing is ever uploaded to a remote server.
- **⚡ Next.js 16 & Turbopack** — Powered by the latest Next.js App Router with Turbopack for ultra-fast page transitions and pre-rendered static routes.
- **🧠 WebAssembly & In-Browser Runtimes** — Client-side Python execution tracing via Pyodide (WASM), sandboxed JavaScript AST execution, and WebAssembly-powered password security audits.
- **🎨 Sleek, Responsive Interface** — Carefully crafted with Tailwind CSS and Radix UI primitives, featuring full dark/light theme support.
- **🚀 Zero Setup** — Open [webutils.site](https://webutils.site) and start creating immediately.

---

## 🧰 The Tool Suite

### 💻 Code & Database Visualizers

| Tool | Route | Description |
| :--- | :--- | :--- |
| **Code Visualizer** | [`/code-visualizer`](https://webutils.site/code-visualizer) | Step-by-step code debugger for **JavaScript** and **Python**. Highlights active lines, Call Stack frames, local variables, and interactive Heap Memory reference graphs. |
| **SQL Visualizer** | [`/sql-visualization`](https://webutils.site/sql-visualization) | Convert `CREATE TABLE` statements into interactive ER diagrams with foreign key relations, and render `SELECT` queries into visual execution pipelines. |
| **Code Editor** | [`/editor`](https://webutils.site/editor) | Professional Monaco-based code editor with multi-language syntax highlighting, formatting, and auto-save. |
| **Code Typing Video** | [`/code-video`](https://webutils.site/code-video) | Generate animated typing recordings from code snippets with custom syntax themes and export as high-fps MP4 videos or PNG snapshots. |

### 🎨 Creative & Media Tools

| Tool | Route | Description |
| :--- | :--- | :--- |
| **Image Editor** | [`/image-editor`](https://webutils.site/image-editor) | In-browser image editing with freeform crop, aspect-ratio lock, resize, 90° rotation, flip, color adjustments (brightness, contrast, saturation, blur), and PNG/JPEG export. |
| **Image Combiner** | [`/image-combiner`](https://webutils.site/image-combiner) | Join two images side by side, stacked, or as an overlay with adjustable opacity; preview, then download one PNG. Nothing is uploaded. |
| **Video Editor** | [`/video-editor`](https://webutils.site/video-editor) | Browser-based video trimmer with interactive playhead scrubbing, visual filters, rotations, flips, and client-side WebM export. |
| **Stereo Mono Converter** | [`/stereo-mono-converter`](https://webutils.site/stereo-mono-converter) | Mix stereo or multi-channel WAV audio down to mono in the browser. Keeps the sample rate and bit depth; the file never leaves your device. |
| **Screen Recorder** | [`/screen-recorder`](https://webutils.site/screen-recorder) | Record your screen in the browser (up to 60 seconds), preview the clip, and download it as WebM. Recordings stay on this device. |
| **Video Converter** | [`/video-converter`](https://webutils.site/video-converter) | Convert video to WebM or MP4, or extract the audio track as WAV, with resolution, frame rate and quality controls. |

| **Video To GIF** | [`/video-to-gif`](https://webutils.site/video-to-gif) | Turn a clip from a video into an animated GIF with a frame rate, output width, loop option and downloadable result. Runs entirely in the browser. |
| **Quick Draw** | [`/draw`](https://webutils.site/draw) | Smooth freehand sketching canvas for rapid architectural diagrams, wireframes, and quick ideas. |
| **Subtitle Sync Shifter** | [`/subtitle-sync-shifter`](https://webutils.site/subtitle-sync-shifter) | Shift SRT, VTT, ASS or SSA subtitle timings by an offset, or align the first cue to a target time. Runs in the browser. |

### 📄 Document Formats & Previewers

| Tool | Route | Description |
| :--- | :--- | :--- |
| **HTML Preview** | [`/html-preview`](https://webutils.site/html-preview) | Live HTML preview with one-click Bootstrap 5 and Tailwind CSS, in a sandboxed frame. |
| **JSON Formatter & Validator** | [`/json-formatter`](https://webutils.site/json-formatter) | Format, validate and repair JSON; explore it as a tree or an editable table. |
| **YAML Formatter & Validator** | [`/yaml-formatter`](https://webutils.site/yaml-formatter) | Validate and re-indent YAML with syntax highlighting. |
| **XML Formatter** | [`/xml-formatter`](https://webutils.site/xml-formatter) | Pretty-print and inspect XML. |
| **Markdown Preview** | [`/markdown-preview`](https://webutils.site/markdown-preview) | Live GitHub-flavored Markdown preview with tables, task lists and code blocks. |
| **React JSX Preview** | [`/react-preview`](https://webutils.site/react-preview) | View and format React JSX/TSX components. |
| **SVG Viewer** | [`/svg-viewer`](https://webutils.site/svg-viewer) | Preview SVG code next to the highlighted markup and download it. |
| **CSV Viewer & Editor** | [`/csv-viewer`](https://webutils.site/csv-viewer) | Open CSV as a sortable, editable table and download the result. |
| **Android XML Viewer** | [`/android-xml-viewer`](https://webutils.site/android-xml-viewer) | Preview Android XML layouts with attribute-aware highlighting. |

### 🔐 Security, Time & Utilities

| Tool | Route | Description |
| :--- | :--- | :--- |
| **Password Generator & Checker** | [`/password`](https://webutils.site/password) | Generate cryptographically secure passwords and check their strength against known breached datasets using WebAssembly. |
| **Crypto & UUID Generator** | [`/crypto`](https://webutils.site/crypto) | Generate UUID v4 identifiers, compute SHA/MD5 hashes, and perform AES text encryption/decryption. |
| **Epoch Converter** | [`/time`](https://webutils.site/time) | Convert between Unix timestamps and human-readable dates with timezone calculations and live time display. |
| **QR Code Generator** | [`/qr`](https://webutils.site/qr) | Generate customizable QR codes for URLs, text, email, phone numbers, and Wi-Fi; export as PNG or SVG locally. |
| **API Client** | [`/api-client`](https://webutils.site/api-client) | Send GET, POST, PUT, PATCH and DELETE requests from the browser, edit params, headers and body, inspect the response, and copy the request as cURL. |
| **HTTP Headers Reference** | [`/http-headers-reference`](https://webutils.site/http-headers-reference) | Search common request and response headers, and paste a header block to validate, normalize and copy it. Runs in the browser. |

| **HTTP Status Codes** | [`/http-status-codes`](https://webutils.site/http-status-codes) | Look up HTTP status codes by number or name and browse 1xx to 5xx codes in the browser. |
| **Digital Signature** | [`/signature`](https://webutils.site/signature) | Generate ECDSA, Ed25519 or RSA-PSS key pairs, sign text or files, and verify signatures with the browser's Web Crypto API. Keys never leave your device. |
| **AI Image Checker** | [`/ai-image-checker`](https://webutils.site/ai-image-checker) | See whether an image carries AI-generation metadata: C2PA Content Credentials, IPTC digital source type, and Stable Diffusion / ComfyUI parameters. Runs in the browser. |
| **System Design** | [`/system-design`](https://webutils.site/system-design) | Drag-and-drop architecture diagrams with 22 system components, labelled sync/async connections, templates, and SVG/JSON export. |
| **Dummy File Generator** | [`/dummy`](https://webutils.site/dummy) | Generate mock placeholder files of any size (KB, MB, GB) or extension for testing file upload limits and pipelines. |
| **Fetch Code Generator** | [`/fetch-code-generator`](https://webutils.site/fetch-code-generator) | Build a JavaScript `fetch()` snippet from a URL, method, headers and body; copy or download the code. Runs in the browser. |

### 📄 PDF, Text, Encoding & Files

| Tool | Route | Description |
| :--- | :--- | :--- |
| **Merge PDF** | [`/merge-pdf`](https://webutils.site/merge-pdf) | Combine PDF files in the order you choose. Runs in the browser. |
| **Split PDF** | [`/split-pdf`](https://webutils.site/split-pdf) | Save every page as its own PDF, packed in a zip.

### 💼 Business & Finance

| Tool | Route | Description |
| :--- | :--- | :--- |
| **Expense Report** | [`/expense-report`](https://webutils.site/expense-report) | List expenses by date and category to get category totals, the reimbursable amount and what is due after an advance; export CSV or print. Nothing is uploaded. |
| **Email Signature Generator** | [`/email-signature-generator`](https://webutils.site/email-signature-generator) | Generate an email signature in the browser. Files stay on this device. |
| **Rotate PDF** | [`/rotate-pdf`](https://webutils.site/rotate-pdf) | Rotate every page 90, 180 or 270 degrees. |
| **Images to PDF** | [`/images-to-pdf`](https://webutils.site/images-to-pdf) | Put JPG or PNG images on their own pages in one PDF. |
| **PDF to Text** | [`/pdf-to-text`](https://webutils.site/pdf-to-text) | Extract embedded text from a PDF, then copy it or download a .txt file. Runs in the browser. |
| **PDF Page Dimensions** | [`/pdf-page-dimensions`](https://webutils.site/pdf-page-dimensions) | Show each page's width and height in points and millimetres, with paper size names and a CSV export. |
| **PDF Page Counter** | [`/pdf-page-counter`](https://webutils.site/pdf-page-counter) | Drop a PDF to see its page count and file size instantly — or several PDFs for combined totals. Runs in the browser, nothing is uploaded. |
| **Word Counter** | [`/word-counter`](https://webutils.site/word-counter) | Count words, characters, lines and reading time. |
| **Email List Cleaner** | [`/email-list-cleaner`](https://webutils.site/email-list-cleaner) | Extract and validate email addresses from pasted text, remove duplicates and invalid entries, drop role inboxes, sort and export the cleaned list. |
| **Join Split Lines** | [`/join-split-lines`](https://webutils.site/join-split-lines) | Join lines into one line with a separator, or split one line on a separator into lines. Runs in the browser. |
| **Braille Translator** | [`/braille-translator`](https://webutils.site/braille-translator) | Translate text to uncontracted (Grade 1) Unified English Braille or back, with capitals, numbers and punctuation. Runs in the browser. |
| **Find And Replace** | [`/find-and-replace`](https://webutils.site/find-and-replace) | Find and replace text with match case, whole-word and regular-expression options and a live replacement count. Runs in the browser. |
| **Case Converter** | [`/case-converter`](https://webutils.site/case-converter) | Switch text between upper, lower, title, camel, snake and kebab case. |
| **Extract Emails** | [`/extract-emails`](https://webutils.site/extract-emails) | Pull email addresses out of text, remove duplicates, and copy or download the list. |

| **HTML To Markdown** | [`/html-to-markdown`](https://webutils.site/html-to-markdown) | Transform HTML into Markdown, running entirely in the browser. |
| **DOCX To Markdown** | [`/docx-to-markdown`](https://webutils.site/docx-to-markdown) | Convert a Word .docx file to Markdown (headings, bold, italic, links, lists and tables), then copy it or download a .md file. Runs in the browser. |
| **Base64** | [`/base64`](https://webutils.site/base64) | Encode and decode UTF-8 text as base64. |
| **Hash Generator** | [`/hash-generator`](https://webutils.site/hash-generator) | SHA-1, SHA-256, SHA-384 and SHA-512 hashes. |
| **HTML to JSX** | [`/html-to-jsx`](https://webutils.site/html-to-jsx) | Convert HTML markup to JSX with className attributes and self-closing void elements. |
| **URL Encoder** | [`/url-encoder`](https://webutils.site/url-encoder) | Encode or decode URL components. |
| **Zip Maker** | [`/zip-maker`](https://webutils.site/zip-maker) | Pack files into a zip archive on this device. |
| **Zip Extractor** | [`/zip-extractor`](https://webutils.site/zip-extractor) | Unpack a zip and save each file locally. |
| **CSV to Excel** | [`/csv-to-xlsx`](https://webutils.site/csv-to-xlsx) | Turn CSV into an .xlsx workbook in the browser. |
| **Excel to CSV** | [`/xlsx-to-csv`](https://webutils.site/xlsx-to-csv) | Export each workbook sheet as CSV. |
| **Excel Viewer** | [`/excel-viewer`](https://webutils.site/excel-viewer) | Open .xlsx sheets as tables locally. |
| **Excel to PDF** | [`/excel-to-pdf`](https://webutils.site/excel-to-pdf) | Print a CSV or Excel sheet as a PDF table. |
| **HTML Formatter** | [`/html-formatter`](https://webutils.site/html-formatter) | Indent HTML markup so nested tags are readable, with inline text kept on one line. Runs in the browser. |

| **Github URL Parser** | [`/github-url-parser`](https://webutils.site/github-url-parser) | Split a GitHub URL into owner, repository and resource type (issue, PR, commit, release, tree, blob). |
| **Image Color Picker** | [`/image-color-picker`](https://webutils.site/image-color-picker) | Preview an image, click any pixel to pick its hex colour (or use the centre, average or dominant colour), and copy the hex value. Runs in the browser. |
| **Time Card Calculator** | [`/time-card-calculator`](https://webutils.site/time-card-calculator) | Turn clock-in/clock-out shifts (with unpaid breaks) into daily and weekly hours, overtime, and gross pay at an hourly rate. Runs in the browser. |
| **Cursive Text Generator** | [`/cursive-text-generator`](https://webutils.site/cursive-text-generator) | Convert plain text into Unicode cursive and calligraphic script styles (Script, Bold Script, Italic Serif, Gothic) for social bios and captions. Runs in the browser. |
| **Facebook Cover Image** | [`/facebook-cover-image`](https://webutils.site/facebook-cover-image) | Create or resize Facebook profile, page, group and event cover images to exact dimensions with live mobile safe-zone guides. Runs in the browser. |
| **TOTP Generator** | [`/totp-generator`](https://webutils.site/totp-generator) | Generate RFC 6238 2FA codes (SHA-1, SHA-256, SHA-512) and scannable `otpauth://` QR codes locally using Web Crypto. |
| **IP Range To CIDR** | [`/ip-range-to-cidr`](https://webutils.site/ip-range-to-cidr) | Convert an IPv4 start–end range into the smallest set of CIDR blocks that covers it, then copy or download the blocks. Runs in the browser. |
| **Classical Ciphers** | [`/classical-ciphers`](https://webutils.site/classical-ciphers) | Encrypt or decrypt with Caesar (any shift), ROT13, Atbash or Vigenère, with a try-all-shifts view for unknown Caesar text. Runs in the browser. |

| **Image Color Blindness Preview** | [`/image-color-blindness-preview`](https://webutils.site/image-color-blindness-preview) | Preview an image as it may appear with deuteranopia, protanopia or tritanopia. Runs in the browser. |

| **TIFF to PNG** | [`/tiff-to-png`](https://webutils.site/tiff-to-png) | Convert a .tif/.tiff image to PNG locally — preview it, then download. Transparency is preserved and nothing is uploaded. |

| **Sprite Sheet Generator** | [`/sprite-sheet-generator`](https://webutils.site/sprite-sheet-generator) | Combine multiple images into one PNG sprite sheet with automatic or fixed columns, padding, and margin. Runs in the browser. |

| **Halftone Effect** | [`/halftone-effect`](https://webutils.site/halftone-effect) | Turn an image into a halftone dot screen with adjustable dot size and angle, then download the result. Runs in the browser. |

| **Tap Tempo** | [`/tap-tempo`](https://webutils.site/tap-tempo) | Tap in time with a beat (button, Space key, microphone claps, or along to a loaded file) to measure BPM, then play a metronome at that tempo. |

| **GIT Command Reference** | [`/git-command-reference`](https://webutils.site/git-command-reference) | Look up a Git command by pasting it, search the reference, browse by category, and copy syntax and examples. Runs in the browser. |

| **IPV6 Calculator** | [`/ipv6-calculator`](https://webutils.site/ipv6-calculator) | Parse an IPv6 address or subnet and show the network, range, mask and address count. |

| **Stopwatch** | [`/stopwatch`](https://webutils.site/stopwatch) | Start, stop, reset and record lap times with millisecond precision. Runs in the browser. |
| **Unit Converter** | [`/unit-converter`](https://webutils.site/unit-converter) | Convert length, mass, temperature, volume, area, speed, time and data sizes, with every unit of the category listed at once. Runs in the browser. |

| **HTML Validator** | [`/html-validator`](https://webutils.site/html-validator) | Paste HTML to check for a missing DOCTYPE, missing html/head/body tags, mismatched closing tags and unclosed tags, with line numbers. Runs in the browser. |

| **Time Calculator** | [`/time-calculator`](https://webutils.site/time-calculator) | Add and subtract durations, find the time between two clock times (overnight too), or add/subtract a duration from a time. Runs in the browser. |

| **Bubble Text Generator** | [`/bubble-text-generator`](https://webutils.site/bubble-text-generator) | Turn letters and digits into circled bubble characters with outline, filled and squared styles. Runs in the browser. |

The homepage lists 800+ tools across PDF, images, audio, developer, data, text, design, calculators, security, business, social and files. Tools that are not built yet show as Coming Soon.

---

## 🤖 MCP Server for AI Agents

Web Utils runs a stateless [Model Context Protocol](https://modelcontextprotocol.io) server at `https://webutils.site/mcp` (Streamable HTTP). AI agents can call the same utilities the site offers: base64, SHA hashes, UUIDs, JSON and XML formatting, JSON / YAML / CSV conversion, URL encoding, Unix timestamps, text case and counts, email list cleaning, and JWT decoding. Inputs are processed and thrown away; nothing is stored.

Add it to an MCP client as a remote server, for example:

```json
{ "mcpServers": { "web-utils": { "type": "http", "url": "https://webutils.site/mcp" } } }
```

The tools live in [`lib/mcp/server.ts`](lib/mcp/server.ts) and the HTTP endpoint in [`lib/mcp/http.ts`](lib/mcp/http.ts).

---

## 🛠️ Tech Stack

- **Core Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI & Styling**: [Tailwind CSS](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [Lucide Icons](https://lucide.dev/)
- **Code Editor**: [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- **Tracing & Runtimes**: [Pyodide](https://pyodide.org/) (Python in WASM), [JS-Interpreter](https://github.com/NeilFraser/JS-Interpreter), [@babel/standalone](https://babeljs.io/)
- **Diagrams & Graphs**: [@xyflow/react](https://reactflow.dev/) (React Flow)
- **State & Notifications**: [Zustand](https://zustand-demo.pmnd.rs/), [Sonner](https://sonner.emilkowal.ski/)
- **Theming**: [Next Themes](https://github.com/pacocoursey/next-themes)

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20.x or later
- **npm**, **pnpm**, or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nishanth-kj/Web-Utils.git
   cd Web-Utils
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open the application**
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with Turbopack |
| `npm run build` | Builds the static export into `out/` (and pings IndexNow on Vercel production builds only) |
| `npm run start` | Serves the static export in `out/` locally |
| `npm run lint` | Runs ESLint to check for code quality and style issues |
| `npm run typecheck` | Type-checks the project with `tsc` |
| `npm test` | Runs the Vitest unit tests in `tests/unit` |
| `npm run test:e2e` | Runs Playwright smoke tests against `out/` (build first; run `npx playwright install chromium` once) |

### Repository notes

- `wasm/` is the Rust crate behind the password tools; its compiled output in `wasm/pkg/` is committed so the site builds without a Rust toolchain.

---

## 🤝 Community & Contributing

- **⭐ Star** the repository to follow along and help others discover it.
- **💛 [Sponsor](https://github.com/sponsors/nishanth-kj)** via GitHub Sponsors (see [`.github/FUNDING.yml`](.github/FUNDING.yml)).
- **💬 [Discussions](https://github.com/nishanth-kj/Web-Utils/discussions)**: ask questions (Q&A), suggest tools (Ideas), and share what you built (Show and tell).
- **🐛 [Issues](https://github.com/nishanth-kj/Web-Utils/issues)**: reproducible bugs and agreed features. Issue forms guide you through it.
- **🔀 Pull requests**: read the [Contributing Guide](docs/CONTRIBUTING.md). Every change starts from an issue. Branch `WU-<issue>-<slug>` (no `#` in the branch name); commit and PR title `WU-#<issue> <description>`. PRs are squash-merged.
- **🔒 Security**: report privately as described in [SECURITY.md](.github/SECURITY.md).

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md) in all project spaces.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
