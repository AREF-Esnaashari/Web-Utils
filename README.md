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

### 🎨 Images

| Tool | Route | Description |
| :--- | :--- | :--- |
| **Image Editor** | [`/image-editor`](https://webutils.site/image-editor) | In-browser image editing with freeform crop, aspect-ratio lock, resize, 90° rotation, flip, color adjustments (brightness, contrast, saturation, blur), and PNG/JPEG export. |
| **Image Combiner** | [`/image-combiner`](https://webutils.site/image-combiner) | Join two images side by side, stacked, or as an overlay with adjustable opacity; preview, then download one PNG. Nothing is uploaded. |
| **Image Color Picker** | [`/image-color-picker`](https://webutils.site/image-color-picker) | Preview an image, click any pixel to pick its hex colour (or use the centre, average or dominant colour), and copy the hex value. Runs in the browser. |
| **Image Color Blindness Preview** | [`/image-color-blindness-preview`](https://webutils.site/image-color-blindness-preview) | Preview an image as it may appear with deuteranopia, protanopia or tritanopia. Runs in the browser. |
| **TIFF to PNG** | [`/tiff-to-png`](https://webutils.site/tiff-to-png) | Convert a .tif/.tiff image to PNG locally — preview it, then download. Transparency is preserved and nothing is uploaded. |
| **Sprite Sheet Generator** | [`/sprite-sheet-generator`](https://webutils.site/sprite-sheet-generator) | Combine multiple images into one PNG sprite sheet with automatic or fixed columns, padding, and margin. Runs in the browser. |
| **Halftone Effect** | [`/halftone-effect`](https://webutils.site/halftone-effect) | Turn an image into a halftone dot screen with adjustable dot size and angle, then download the result. Runs in the browser. |
| **Facebook Cover Image** | [`/facebook-cover-image`](https://webutils.site/facebook-cover-image) | Create or resize Facebook profile, page, group and event cover images to exact dimensions with live mobile safe-zone guides. Runs in the browser. |
| **Quick Draw** | [`/draw`](https://webutils.site/draw) | Smooth freehand sketching canvas for rapid architectural diagrams, wireframes, and quick ideas. |

### 🎬 Video & Audio

| Tool | Route | Description |
| :--- | :--- | :--- |
| **Video Editor** | [`/video-editor`](https://webutils.site/video-editor) | Browser-based video trimmer with interactive playhead scrubbing, visual filters, rotations, flips, and client-side WebM export. |
| **Video Converter** | [`/video-converter`](https://webutils.site/video-converter) | Convert video to WebM or MP4, or extract the audio track as WAV, with resolution, frame rate and quality controls. |
| **Video To GIF** | [`/video-to-gif`](https://webutils.site/video-to-gif) | Turn a clip from a video into an animated GIF with a frame rate, output width, loop option and downloadable result. Runs entirely in the browser. |
| **Screen Recorder** | [`/screen-recorder`](https://webutils.site/screen-recorder) | Record your screen in the browser (up to 60 seconds), preview the clip, and download it as WebM. Recordings stay on this device. |
| **Subtitle Sync Shifter** | [`/subtitle-sync-shifter`](https://webutils.site/subtitle-sync-shifter) | Shift SRT, VTT, ASS or SSA subtitle timings by an offset, or align the first cue to a target time. Runs in the browser. |
| **Stereo Mono Converter** | [`/stereo-mono-converter`](https://webutils.site/stereo-mono-converter) | Mix stereo or multi-channel WAV audio down to mono in the browser. Keeps the sample rate and bit depth; the file never leaves your device. |
| **Tap Tempo** | [`/tap-tempo`](https://webutils.site/tap-tempo) | Tap in time with a beat (button, Space key, microphone claps, or along to a loaded file) to measure BPM, then play a metronome at that tempo. |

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

### 📑 PDF

| Tool | Route | Description |
| :--- | :--- | :--- |
| **Merge PDF** | [`/merge-pdf`](https://webutils.site/merge-pdf) | Combine PDF files in the order you choose. Runs in the browser. |
| **Split PDF** | [`/split-pdf`](https://webutils.site/split-pdf) | Save every page as its own PDF, packed in a zip.
| **Rotate PDF** | [`/rotate-pdf`](https://webutils.site/rotate-pdf) | Rotate every page 90, 180 or 270 degrees. |
| **Images to PDF** | [`/images-to-pdf`](https://webutils.site/images-to-pdf) | Put JPG or PNG images on their own pages in one PDF. |
| **PDF to Text** | [`/pdf-to-text`](https://webutils.site/pdf-to-text) | Extract embedded text from a PDF, then copy it or download a .txt file. Runs in the browser. |
| **PDF Page Dimensions** | [`/pdf-page-dimensions`](https://webutils.site/pdf-page-dimensions) | Show each page's width and height in points and millimetres, with paper size names and a CSV export. |
| **PDF Page Counter** | [`/pdf-page-counter`](https://webutils.site/pdf-page-counter) | Drop a PDF to see its page count and file size instantly — or several PDFs for combined totals. Runs in the browser, nothing is uploaded. |
| **Excel to PDF** | [`/excel-to-pdf`](https://webutils.site/excel-to-pdf) | Print a CSV or Excel sheet as a PDF table. |

### ✍️ Text & Writing

| Tool | Route | Description |
| :--- | :--- | :--- |
| **Word Counter** | [`/word-counter`](https://webutils.site/word-counter) | Count words, characters, lines and reading time. |
| **Case Converter** | [`/case-converter`](https://webutils.site/case-converter) | Switch text between upper, lower, title, camel, snake and kebab case. |
| **Find And Replace** | [`/find-and-replace`](https://webutils.site/find-and-replace) | Find and replace text with match case, whole-word and regular-expression options and a live replacement count. Runs in the browser. |
| **Join Split Lines** | [`/join-split-lines`](https://webutils.site/join-split-lines) | Join lines into one line with a separator, or split one line on a separator into lines. Runs in the browser. |
| **Extract Emails** | [`/extract-emails`](https://webutils.site/extract-emails) | Pull email addresses out of text, remove duplicates, and copy or download the list. |
| **Email List Cleaner** | [`/email-list-cleaner`](https://webutils.site/email-list-cleaner) | Extract and validate email addresses from pasted text, remove duplicates and invalid entries, drop role inboxes, sort and export the cleaned list. |
| **HTML To Markdown** | [`/html-to-markdown`](https://webutils.site/html-to-markdown) | Transform HTML into Markdown, running entirely in the browser. |
| **DOCX To Markdown** | [`/docx-to-markdown`](https://webutils.site/docx-to-markdown) | Convert a Word .docx file to Markdown (headings, bold, italic, links, lists and tables), then copy it or download a .md file. Runs in the browser. |
| **Braille Translator** | [`/braille-translator`](https://webutils.site/braille-translator) | Translate text to uncontracted (Grade 1) Unified English Braille or back, with capitals, numbers and punctuation. Runs in the browser. |
| **Classical Ciphers** | [`/classical-ciphers`](https://webutils.site/classical-ciphers) | Encrypt or decrypt with Caesar (any shift), ROT13, Atbash or Vigenère, with a try-all-shifts view for unknown Caesar text. Runs in the browser. |
| **Cursive Text Generator** | [`/cursive-text-generator`](https://webutils.site/cursive-text-generator) | Convert plain text into Unicode cursive and calligraphic script styles (Script, Bold Script, Italic Serif, Gothic) for social bios and captions. Runs in the browser. |
| **Bubble Text Generator** | [`/bubble-text-generator`](https://webutils.site/bubble-text-generator) | Turn letters and digits into circled bubble characters with outline, filled and squared styles. Runs in the browser. |

### 🧑‍💻 Developer & Web

| Tool | Route | Description |
| :--- | :--- | :--- |
| **API Client** | [`/api-client`](https://webutils.site/api-client) | Send GET, POST, PUT, PATCH and DELETE requests from the browser, edit params, headers and body, inspect the response, and copy the request as cURL. |
| **Fetch Code Generator** | [`/fetch-code-generator`](https://webutils.site/fetch-code-generator) | Build a JavaScript `fetch()` snippet from a URL, method, headers and body; copy or download the code. Runs in the browser. |
| **HTML Formatter** | [`/html-formatter`](https://webutils.site/html-formatter) | Indent HTML markup so nested tags are readable, with inline text kept on one line. Runs in the browser. |
| **HTML Validator** | [`/html-validator`](https://webutils.site/html-validator) | Paste HTML to check for a missing DOCTYPE, missing html/head/body tags, mismatched closing tags and unclosed tags, with line numbers. Runs in the browser. |
| **HTML to JSX** | [`/html-to-jsx`](https://webutils.site/html-to-jsx) | Convert HTML markup to JSX with className attributes and self-closing void elements. |
| **Github URL Parser** | [`/github-url-parser`](https://webutils.site/github-url-parser) | Split a GitHub URL into owner, repository and resource type (issue, PR, commit, release, tree, blob). |
| **GIT Command Reference** | [`/git-command-reference`](https://webutils.site/git-command-reference) | Look up a Git command by pasting it, search the reference, browse by category, and copy syntax and examples. Runs in the browser. |
| **HTTP Status Codes** | [`/http-status-codes`](https://webutils.site/http-status-codes) | Look up HTTP status codes by number or name and browse 1xx to 5xx codes in the browser. |
| **HTTP Headers Reference** | [`/http-headers-reference`](https://webutils.site/http-headers-reference) | Search common request and response headers, and paste a header block to validate, normalize and copy it. Runs in the browser. |
| **IPV6 Calculator** | [`/ipv6-calculator`](https://webutils.site/ipv6-calculator) | Parse an IPv6 address or subnet and show the network, range, mask and address count. |
| **IP Range To CIDR** | [`/ip-range-to-cidr`](https://webutils.site/ip-range-to-cidr) | Convert an IPv4 start–end range into the smallest set of CIDR blocks that covers it, then copy or download the blocks. Runs in the browser. |
| **System Design** | [`/system-design`](https://webutils.site/system-design) | Drag-and-drop architecture diagrams with 22 system components, labelled sync/async connections, templates, and SVG/JSON export. |
| **Dummy File Generator** | [`/dummy`](https://webutils.site/dummy) | Generate mock placeholder files of any size (KB, MB, GB) or extension for testing file upload limits and pipelines. |

### 🔐 Security & Encoding

| Tool | Route | Description |
| :--- | :--- | :--- |
| **Password Generator & Checker** | [`/password`](https://webutils.site/password) | Generate cryptographically secure passwords and check their strength against known breached datasets using WebAssembly. |
| **Crypto & UUID Generator** | [`/crypto`](https://webutils.site/crypto) | Generate UUID v4 identifiers, compute SHA/MD5 hashes, and perform AES text encryption/decryption. |
| **TOTP Generator** | [`/totp-generator`](https://webutils.site/totp-generator) | Generate RFC 6238 2FA codes (SHA-1, SHA-256, SHA-512) and scannable `otpauth://` QR codes locally using Web Crypto. |
| **Digital Signature** | [`/signature`](https://webutils.site/signature) | Generate ECDSA, Ed25519 or RSA-PSS key pairs, sign text or files, and verify signatures with the browser's Web Crypto API. Keys never leave your device. |
| **Hash Generator** | [`/hash-generator`](https://webutils.site/hash-generator) | SHA-1, SHA-256, SHA-384 and SHA-512 hashes. |
| **Base64** | [`/base64`](https://webutils.site/base64) | Encode and decode UTF-8 text as base64. |
| **URL Encoder** | [`/url-encoder`](https://webutils.site/url-encoder) | Encode or decode URL components. |
| **QR Code Generator** | [`/qr`](https://webutils.site/qr) | Generate customizable QR codes for URLs, text, email, phone numbers, and Wi-Fi; export as PNG or SVG locally. |
| **AI Image Checker** | [`/ai-image-checker`](https://webutils.site/ai-image-checker) | See whether an image carries AI-generation metadata: C2PA Content Credentials, IPTC digital source type, and Stable Diffusion / ComfyUI parameters. Runs in the browser. |

### 🗂️ Data & Files

| Tool | Route | Description |
| :--- | :--- | :--- |
| **CSV to Excel** | [`/csv-to-xlsx`](https://webutils.site/csv-to-xlsx) | Turn CSV into an .xlsx workbook in the browser. |
| **Excel to CSV** | [`/xlsx-to-csv`](https://webutils.site/xlsx-to-csv) | Export each workbook sheet as CSV. |
| **Excel Viewer** | [`/excel-viewer`](https://webutils.site/excel-viewer) | Open .xlsx sheets as tables locally. |
| **Zip Maker** | [`/zip-maker`](https://webutils.site/zip-maker) | Pack files into a zip archive on this device. |
| **Zip Extractor** | [`/zip-extractor`](https://webutils.site/zip-extractor) | Unpack a zip and save each file locally. |

### ⏱️ Time & Calculators

| Tool | Route | Description |
| :--- | :--- | :--- |
| **Epoch Converter** | [`/time`](https://webutils.site/time) | Convert between Unix timestamps and human-readable dates with timezone calculations and live time display. |
| **Time Calculator** | [`/time-calculator`](https://webutils.site/time-calculator) | Add and subtract durations, find the time between two clock times (overnight too), or add/subtract a duration from a time. Runs in the browser. |
| **Time Card Calculator** | [`/time-card-calculator`](https://webutils.site/time-card-calculator) | Turn clock-in/clock-out shifts (with unpaid breaks) into daily and weekly hours, overtime, and gross pay at an hourly rate. Runs in the browser. |
| **Stopwatch** | [`/stopwatch`](https://webutils.site/stopwatch) | Start, stop, reset and record lap times with millisecond precision. Runs in the browser. |
| **Unit Converter** | [`/unit-converter`](https://webutils.site/unit-converter) | Convert length, mass, temperature, volume, area, speed, time and data sizes, with every unit of the category listed at once. Runs in the browser. |

### 💼 Business

| Tool | Route | Description |
| :--- | :--- | :--- |
| **Expense Report** | [`/expense-report`](https://webutils.site/expense-report) | List expenses by date and category to get category totals, the reimbursable amount and what is due after an advance; export CSV or print. Nothing is uploaded. |
| **Email Signature Generator** | [`/email-signature-generator`](https://webutils.site/email-signature-generator) | Generate an email signature in the browser. Files stay on this device. |

The homepage lists 800+ tools across PDF, images, audio, developer, data, text, design, calculators, security, business, social and files. Tools that are not built yet show as Coming Soon.

---

## ✅ Completed Issues

<!-- completed:start -->
102 issues closed as completed (updated 2026-12-15). [See all on GitHub](https://github.com/nishanth-kj/Web-Utils/issues?q=is%3Aissue+is%3Aclosed+reason%3Acompleted).

<details>
<summary>Show the list</summary>

| Issue | Title | Closed |
| :--- | :--- | :--- |
| [#2](https://github.com/nishanth-kj/Web-Utils/issues/2) | Implement comprehensive SEO and Google AdSense optimization | 2026-08-01 |
| [#4](https://github.com/nishanth-kj/Web-Utils/issues/4) | Feature: Advanced Password Generator &amp; Checker (Rust WASM) | 2026-08-05 |
| [#5](https://github.com/nishanth-kj/Web-Utils/issues/5) | feat: add AdBanner and FloatingAd components with delayed popup | 2026-08-03 |
| [#7](https://github.com/nishanth-kj/Web-Utils/issues/7) | Add Android XML visual preview interface | 2026-08-05 |
| [#9](https://github.com/nishanth-kj/Web-Utils/issues/9) | Feature: Password Generator and Strength Checker | 2026-08-05 |
| [#11](https://github.com/nishanth-kj/Web-Utils/issues/11) | Feature: SEO and AdSense Optimization | 2026-08-05 |
| [#13](https://github.com/nishanth-kj/Web-Utils/issues/13) | Enhancement: Add length slider and Big O complexity estimates to Brute Force cracker | 2026-08-05 |
| [#15](https://github.com/nishanth-kj/Web-Utils/issues/15) | Add 12h and 24h clock format options | 2026-08-12 |
| [#18](https://github.com/nishanth-kj/Web-Utils/issues/18) | SQL visualization | 2026-09-13 |
| [#19](https://github.com/nishanth-kj/Web-Utils/issues/19) | Electric simulation | 2026-10-14 |
| [#20](https://github.com/nishanth-kj/Web-Utils/issues/20) | SEO | 2026-09-13 |
| [#21](https://github.com/nishanth-kj/Web-Utils/issues/21) | remove github link in footer | 2026-08-27 |
| [#23](https://github.com/nishanth-kj/Web-Utils/issues/23) | Convert Sidebar to Floating Side bar | 2026-08-27 |
| [#25](https://github.com/nishanth-kj/Web-Utils/issues/25) | Add AI water mark remover | 2026-12-12 |
| [#26](https://github.com/nishanth-kj/Web-Utils/issues/26) | Remove block chain inspector | 2026-09-13 |
| [#27](https://github.com/nishanth-kj/Web-Utils/issues/27) | API - request | 2026-12-12 |
| [#28](https://github.com/nishanth-kj/Web-Utils/issues/28) | Init MCP Connect the Tool to MCP | 2026-12-12 |
| [#29](https://github.com/nishanth-kj/Web-Utils/issues/29) | Write test case for all the tools | 2026-12-12 |
| [#30](https://github.com/nishanth-kj/Web-Utils/issues/30) | The Time should be default Paused | 2026-10-14 |
| [#31](https://github.com/nishanth-kj/Web-Utils/issues/31) | Change the WEb Utils Icon | 2026-12-12 |
| [#32](https://github.com/nishanth-kj/Web-Utils/issues/32) | System Design | 2026-12-12 |
| [#33](https://github.com/nishanth-kj/Web-Utils/issues/33) | Change the Ads place it at the navbar | 2026-09-13 |
| [#37](https://github.com/nishanth-kj/Web-Utils/issues/37) | When Edit is Clicked on the Preview page the the entered text odes not come | 2026-10-14 |
| [#38](https://github.com/nishanth-kj/Web-Utils/issues/38) | When dragging the editor panel, the option floating on the left does not move if  moved back to its place | 2026-09-14 |
| [#39](https://github.com/nishanth-kj/Web-Utils/issues/39) | Code Visualizer | 2026-09-14 |
| [#41](https://github.com/nishanth-kj/Web-Utils/issues/41) | Coding Video | 2026-09-14 |
| [#44](https://github.com/nishanth-kj/Web-Utils/issues/44) | Photo Editor | 2026-10-14 |
| [#45](https://github.com/nishanth-kj/Web-Utils/issues/45) | Video Editor | 2026-10-14 |
| [#46](https://github.com/nishanth-kj/Web-Utils/issues/46) | Add hidden signature in the output | 2026-12-12 |
| [#47](https://github.com/nishanth-kj/Web-Utils/issues/47) | Uml tool | 2026-10-14 |
| [#50](https://github.com/nishanth-kj/Web-Utils/issues/50) | Improve and modernize README documentation | 2026-10-14 |
| [#52](https://github.com/nishanth-kj/Web-Utils/issues/52) | Create comprehensive documentation in docs directory | 2026-10-14 |
| [#57](https://github.com/nishanth-kj/Web-Utils/issues/57) | Security: HTML and SVG previews run with the site's origin | 2026-10-14 |
| [#58](https://github.com/nishanth-kj/Web-Utils/issues/58) | Add automated tests and CI | 2026-10-14 |
| [#59](https://github.com/nishanth-kj/Web-Utils/issues/59) | Viewer: missing routes, wrong Markdown/XML formatter, lossy CSV, silent errors | 2026-10-14 |
| [#60](https://github.com/nishanth-kj/Web-Utils/issues/60) | Convert between JSON, YAML and CSV in the viewer | 2026-10-14 |
| [#61](https://github.com/nishanth-kj/Web-Utils/issues/61) | SEO: tool pages have little content around the tool | 2026-10-14 |
| [#62](https://github.com/nishanth-kj/Web-Utils/issues/62) | SEO: sitemap dates, IndexNow key and duplicate pages | 2026-10-14 |
| [#63](https://github.com/nishanth-kj/Web-Utils/issues/63) | Ads: duplicate AdBanner initialization, no placements, no cookie settings | 2026-10-14 |
| [#64](https://github.com/nishanth-kj/Web-Utils/issues/64) | Privacy policy and terms are generic and inaccurate | 2026-10-14 |
| [#65](https://github.com/nishanth-kj/Web-Utils/issues/65) | Performance: homepage re-renders every second; intro hides tool landings | 2026-10-14 |
| [#66](https://github.com/nishanth-kj/Web-Utils/issues/66) | Docs: test commands, deployment notes, agent skill files in the repo | 2026-10-14 |
| [#71](https://github.com/nishanth-kj/Web-Utils/issues/71) | Circuit simulator: Proteus-style features | 2026-10-26 |
| [#77](https://github.com/nishanth-kj/Web-Utils/issues/77) | Add QR Code Generator tool | 2026-11-15 |
| [#80](https://github.com/nishanth-kj/Web-Utils/issues/80) | [Epic] Modernize Web Utils for high-performance client-side tools | 2026-12-12 |
| [#94](https://github.com/nishanth-kj/Web-Utils/issues/94) | Give every format previewer its own top-level page instead of /view | 2026-12-12 |
| [#97](https://github.com/nishanth-kj/Web-Utils/issues/97) | Add pull request templates for each kind of change | 2026-12-12 |
| [#99](https://github.com/nishanth-kj/Web-Utils/issues/99) | Remove the default pull request template | 2026-12-12 |
| [#101](https://github.com/nishanth-kj/Web-Utils/issues/101) | Add Claude Desktop, Chrome and VS Code extensions for the tools | 2026-12-12 |
| [#103](https://github.com/nishanth-kj/Web-Utils/issues/103) | Remove the scripts/ folder | 2026-12-12 |
| [#105](https://github.com/nishanth-kj/Web-Utils/issues/105) | Add community files, Discussions and a full contributing guide | 2026-12-12 |
| [#108](https://github.com/nishanth-kj/Web-Utils/issues/108) | Remove the splash screen | 2026-12-12 |
| [#112](https://github.com/nishanth-kj/Web-Utils/issues/112) | Fix homepage scrolling | 2026-12-12 |
| [#113](https://github.com/nishanth-kj/Web-Utils/issues/113) | Add 800+ offline tools with PDF, zip and spreadsheet first wave | 2026-12-12 |
| [#114](https://github.com/nishanth-kj/Web-Utils/issues/114) | Show GitHub, star and Discussions on every page | 2026-12-12 |
| [#115](https://github.com/nishanth-kj/Web-Utils/issues/115) | Favorite tools and export or import all local data | 2026-12-12 |
| [#116](https://github.com/nishanth-kj/Web-Utils/issues/116) | Add README logo, curved badges, and easier tool access | 2026-12-12 |
| [#121](https://github.com/nishanth-kj/Web-Utils/issues/121) | WU-#121 Mark unimplemented catalog tools Coming Soon | 2026-12-12 |
| [#173](https://github.com/nishanth-kj/Web-Utils/issues/173) | Implement PDF Page Counter | 2026-12-15 |
| [#174](https://github.com/nishanth-kj/Web-Utils/issues/174) | Implement PDF Page Dimensions | 2026-12-15 |
| [#185](https://github.com/nishanth-kj/Web-Utils/issues/185) | Implement PDF To Text | 2026-12-15 |
| [#247](https://github.com/nishanth-kj/Web-Utils/issues/247) | Implement Halftone Effect | 2026-12-15 |
| [#262](https://github.com/nishanth-kj/Web-Utils/issues/262) | Implement Image Color Blindness Preview | 2026-12-15 |
| [#263](https://github.com/nishanth-kj/Web-Utils/issues/263) | Implement Image Color Picker | 2026-12-13 |
| [#275](https://github.com/nishanth-kj/Web-Utils/issues/275) | Implement Image Combiner | 2026-12-15 |
| [#585](https://github.com/nishanth-kj/Web-Utils/issues/585) | Implement Signature Generator | 2026-12-13 |
| [#586](https://github.com/nishanth-kj/Web-Utils/issues/586) | Implement Sprite Sheet Generator | 2026-12-15 |
| [#587](https://github.com/nishanth-kj/Web-Utils/issues/587) | Implement TIFF To PNG | 2026-12-15 |
| [#687](https://github.com/nishanth-kj/Web-Utils/issues/687) | Implement Screen Recorder | 2026-12-15 |
| [#690](https://github.com/nishanth-kj/Web-Utils/issues/690) | Implement Stereo Mono Converter | 2026-12-15 |
| [#692](https://github.com/nishanth-kj/Web-Utils/issues/692) | Implement Subtitle Sync Shifter | 2026-12-15 |
| [#693](https://github.com/nishanth-kj/Web-Utils/issues/693) | Implement Tap Tempo | 2026-12-15 |
| [#697](https://github.com/nishanth-kj/Web-Utils/issues/697) | Implement Video Converter | 2026-12-15 |
| [#703](https://github.com/nishanth-kj/Web-Utils/issues/703) | Implement Video To GIF | 2026-12-15 |
| [#744](https://github.com/nishanth-kj/Web-Utils/issues/744) | Implement Fetch Code Generator | 2026-12-15 |
| [#746](https://github.com/nishanth-kj/Web-Utils/issues/746) | Implement GIT Command Reference | 2026-12-15 |
| [#747](https://github.com/nishanth-kj/Web-Utils/issues/747) | Implement Github URL Parser | 2026-12-15 |
| [#750](https://github.com/nishanth-kj/Web-Utils/issues/750) | Implement HTML Formatter | 2026-12-15 |
| [#751](https://github.com/nishanth-kj/Web-Utils/issues/751) | Implement HTML Validator | 2026-12-15 |
| [#754](https://github.com/nishanth-kj/Web-Utils/issues/754) | Implement HTTP Headers Reference | 2026-12-15 |
| [#755](https://github.com/nishanth-kj/Web-Utils/issues/755) | Implement HTTP Status Codes | 2026-12-15 |
| [#757](https://github.com/nishanth-kj/Web-Utils/issues/757) | Implement IP Range To CIDR | 2026-12-15 |
| [#758](https://github.com/nishanth-kj/Web-Utils/issues/758) | Implement IPV6 Calculator | 2026-12-15 |
| [#872](https://github.com/nishanth-kj/Web-Utils/issues/872) | Implement Braille Translator | 2026-12-15 |
| [#873](https://github.com/nishanth-kj/Web-Utils/issues/873) | Implement Classical Ciphers | 2026-12-15 |
| [#874](https://github.com/nishanth-kj/Web-Utils/issues/874) | Implement DOCX To Markdown | 2026-12-15 |
| [#876](https://github.com/nishanth-kj/Web-Utils/issues/876) | Implement Extract Emails | 2026-12-14 |
| [#877](https://github.com/nishanth-kj/Web-Utils/issues/877) | Implement Email List Cleaner | 2026-12-15 |
| [#879](https://github.com/nishanth-kj/Web-Utils/issues/879) | Implement Find And Replace | 2026-12-15 |
| [#880](https://github.com/nishanth-kj/Web-Utils/issues/880) | Implement HTML To Markdown | 2026-12-15 |
| [#881](https://github.com/nishanth-kj/Web-Utils/issues/881) | Implement Join Split Lines | 2026-12-15 |
| [#1061](https://github.com/nishanth-kj/Web-Utils/issues/1061) | Implement Stopwatch | 2026-12-15 |
| [#1062](https://github.com/nishanth-kj/Web-Utils/issues/1062) | Implement Time Calculator | 2026-12-15 |
| [#1063](https://github.com/nishanth-kj/Web-Utils/issues/1063) | Implement Time Card Calculator | 2026-12-14 |
| [#1067](https://github.com/nishanth-kj/Web-Utils/issues/1067) | Implement Unit Converter | 2026-12-15 |
| [#1120](https://github.com/nishanth-kj/Web-Utils/issues/1120) | Implement TOTP Generator | 2026-12-15 |
| [#1148](https://github.com/nishanth-kj/Web-Utils/issues/1148) | Implement Expense Report | 2026-12-15 |
| [#1222](https://github.com/nishanth-kj/Web-Utils/issues/1222) | Implement Bubble Text Generator | 2026-12-15 |
| [#1223](https://github.com/nishanth-kj/Web-Utils/issues/1223) | Implement Cursive Text Generator | 2026-12-15 |
| [#1224](https://github.com/nishanth-kj/Web-Utils/issues/1224) | Implement Facebook Cover Image | 2026-12-15 |
| [#1264](https://github.com/nishanth-kj/Web-Utils/issues/1264) | There are two Close Option in Nav Bar and Sidebar remove that option in Navbar | 2026-12-15 |
| [#1269](https://github.com/nishanth-kj/Web-Utils/issues/1269) | Sync package-lock.json with package.json after the batch merge | 2026-12-15 |

</details>
<!-- completed:end -->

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

- **Node.js** 22 or later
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
| `npm run contributors` | Refreshes `data/contributors.json`, the contributor avatars and graph, and the Completed Issues and Contributors sections of this README from GitHub (set `GITHUB_TOKEN` for a higher rate limit) |
| `npm run test:e2e` | Runs Playwright smoke tests against `out/` (build first; run `npx playwright install chromium` once) |

### Repository notes

- `wasm/` is the Rust crate behind the password tools; its compiled output in `wasm/pkg/` is committed so the site builds without a Rust toolchain.

---

## 👥 Contributors

<!-- contributors:start -->
<p align="center">
<a href="https://github.com/nishanth-kj" title="@nishanth-kj: 216 commits, 70 merged PRs"><img src="public/contributors/nishanth-kj.png" width="64" height="64" alt="@nishanth-kj" /></a>
<a href="https://github.com/flaviomartil" title="@flaviomartil: 73 commits, 40 merged PRs"><img src="public/contributors/flaviomartil.png" width="64" height="64" alt="@flaviomartil" /></a>
<a href="https://github.com/nishanthkumarbs" title="@nishanthkumarbs: 3 commits, 3 merged PRs"><img src="public/contributors/nishanthkumarbs.jpg" width="64" height="64" alt="@nishanthkumarbs" /></a>
</p>

| Contributor | Commits | Merged PRs |
| :--- | ---: | ---: |
| [@nishanth-kj](https://github.com/nishanth-kj) | 216 | 70 |
| [@flaviomartil](https://github.com/flaviomartil) | 73 | 40 |
| [@nishanthkumarbs](https://github.com/nishanthkumarbs) | 3 | 3 |

**113** merged pull requests · **102** issues completed · **739** open · ⭐ **1** · 🍴 **3** (updated 2026-12-15). See them all on the [Contributors page](https://webutils.site/contributors).

<img src="public/contributors/activity.svg" alt="Weekly commits over the last 26 weeks" width="720" />
<!-- contributors:end -->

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
