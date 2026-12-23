# Tools & Utilities Guide 🛠️

A detailed user and developer reference for every tool available in **Web Utils**.

---

## 1. Code & Database Visualizers

### 🐛 Code Visualizer (`/code-visualizer`)

Step through code line-by-line in a sandboxed runtime to understand how your program executes in memory (similar to Python Tutor).

- **Supported Languages**: JavaScript and Python.
- **Call Stack Visualizer**: Displays stack frames, active function calls, parent scopes, and local variables.
- **Heap Memory Graph**: Renders objects, arrays, dictionaries, and lists on a live graph with pointer reference arrows (`RefEdge`).
- **Standard Output**: Synchronized console output stream capturing `console.log` and `print` statements per step.
- **Debugger Controls**: First Step, Previous Step, Next Step, Last Step, Auto-Play with configurable speed slider, and an interactive scrubber bar.

### 🗄️ SQL Visualizer (`/sql-visualization`)

Transform raw database SQL queries and schema definitions into visual artifacts.

- **ER Diagram Generator**: Parses SQL `CREATE TABLE` statements into interactive entity-relationship cards displaying column types, primary keys, and foreign key relations.
- **Interactive Relation Editor**: Add or delete foreign key relationships directly on the diagram canvas.
- **Query Flow Pipeline**: Visualizes complex `SELECT` queries with `JOIN`, `WHERE`, `GROUP BY`, and `ORDER BY` clauses into step-by-step data transformation flowcharts.
- **Export**: Download generated diagrams as high-resolution PNG images.

### 🏗️ System Design (`/system-design`)

Drag-and-drop architecture and system-design diagrams.

- **Components**: 22 building blocks in five groups (clients & edge, compute, data, messaging, platform), each with its own icon.
- **Connections**: Drag between any two sides of two boxes; label each connection and mark it asynchronous (dashed).
- **Templates**: Three-tier web app, URL shortener, chat / messaging, and media upload pipeline.
- **Files**: Autosaves in `localStorage`, saves and opens JSON, and exports a standalone SVG in the current light or dark theme.

### 💻 Code Editor (`/editor`)

Full-featured in-browser code editor powered by Monaco Editor. Source only — live previews live on the format pages (`/html-preview`, `/markdown-preview`, …).

- **Syntax Support**: JavaScript, TypeScript, HTML, CSS, JSON, Python, Markdown, SQL, and more.
- **Productivity**: Multiple cursors, minimap navigation, bracket pair colorization, and code folding.
- **Formatting**: Format document via `Shift + Alt + F` or the top toolbar.
- **Copy**: Copies a markdown fenced code block (pretty-printed when the file is JSON) so pasting in Telegram and other chats shows as code.

### 🎬 Code Typing Video (`/code-video`)

Turn code snippets into animated typing recordings.

- **Customization**: Select programming languages, syntax highlighting themes, typing speed, and background styles.
- **Export Options**: Export as high-resolution MP4 video (up to 4K / 120 FPS) or take high-DPI PNG snapshots.

### 🧾 Fetch Code Generator (`/fetch-code-generator`)

Turn an HTTP request into a ready-to-paste JavaScript `fetch()` call.

- **Request**: URL plus GET, POST, PUT, PATCH or DELETE.
- **Headers & body**: One `Name: value` header per line, and a free-form body sent as-is.
- **Output**: Copy the snippet or download it as `fetch-code.js`; invalid input shows a clear error instead of broken code.

### 🔀 API Client (`/api-client`)

Send HTTP requests straight from the browser and inspect the response.

- **Requests**: GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS with query-param and header editors; pasting a URL with a query string splits it into params.
- **Body**: JSON (validated before sending), plain text, or form-encoded (`key=value` per line); the matching `Content-Type` is added unless you set one.
- **Response**: Status, time, size, headers and a pretty-printed JSON body, with copy buttons.
- **Extras**: Copy any request as a cURL command, `Ctrl + Enter` to send, cancel in-flight requests, and a history kept only in `localStorage`.
- **Limits**: Requests go directly from the browser with no proxy, so the target server must allow CORS.

### 🔢 HTTP Status Codes (`/http-status-codes`)

Look up HTTP status codes and browse the full 1xx to 5xx reference.

- **Lookup**: Enter a code such as `200`, `404` or `500` to see its description and category.
- **Search**: Filter the list by code or by description text.
- **Browse**: Filter by category (`1xx`, `2xx`, `3xx`, `4xx`, `5xx`) and select a row to load its code into the lookup.
- **Copy / download**: Copy or download the currently filtered list as plain text.
- **Errors**: Unknown numeric codes and searches with no matches explain what to try next.
- **Privacy**: The reference is built in; nothing is uploaded.

---

## 2. Creative & Media Tools

### 🖼️ Image Editor (`/image-editor`)

Comprehensive in-browser photo and image manipulator.

- **Crop**: Interactive draggable crop handles with freeform or fixed aspect ratio constraints.
- **Resize**: Pixel-level width and height scaling with optional aspect ratio preservation.
- **Transformations**: 90° clockwise/counter-clockwise rotations and horizontal/vertical flips.
- **Visual Adjustments**: Real-time sliders for Brightness, Contrast, Saturation, and Blur.
- **Filters**: Grayscale, Sepia, and Invert presets.
- **Export**: Save edited images as PNG or JPEG with a quality compression slider. Large rasters (about 4 megapixels and up) run rotate, crop, resize and export in a Web Worker so the rest of the page stays responsive; smaller images stay on the canvas path that matches the live preview.
- **Files**: Drag-and-drop shows name, type and size, and warns when a file is large enough to strain the tab.

### 🎯 Sprite Sheet Generator (`/sprite-sheet-generator`)

Generate a sprite sheet from multiple images.

- **Input**: Multiple image files (PNG, JPEG, WebP)
- **Output**: A single PNG sprite sheet arranging all input images in a grid
- **Grid Layout**: Automatic columns (roughly square) or a fixed column count, in reading order
- **Padding**: Configurable padding around each sprite (default 4px) and margin around the sheet (default 4px)
- **Processing**: 100% client-side; no files uploaded or transmitted
- **Export**: Download the generated sprite sheet as a PNG file

### 🧩 Image Combiner (`/image-combiner`)

Join two images into one picture for before/after shots and diptychs.

- **Input**: Exactly two images (PNG, JPEG, WebP, …), picked from disk or dragged onto the page. Use **Swap order** to change which comes first.
- **Layouts**: **Side by side** (default), **Stacked** (top to bottom) with an optional gap of 0–1000 px, or **Overlay**, which centres the second image over the first at 0–100% opacity.
- **Output**: A preview with the final size, then a transparent-background PNG named `<first>-<second>-combined.png`. Unreadable files, a third image, bad settings and canvases too large for the browser get a clear error.
- **Privacy**: Combined on a canvas in your browser; the files never leave your device.

### 🎥 Video Editor (`/video-editor`)

Client-side video trimmer and filter processor.

- **Timeline Scrubber**: Drag dual in/out trim handles to select the exact clip to keep.
- **Live Video Preview**: Canvas-rendered playback preview applying active adjustments in real time.
- **Visual Filters**: Brightness, contrast, saturation, rotation, and flip transforms.
- **WebM Export**: Direct browser-based clip encoding via `MediaRecorder` without uploading large files. Progress, elapsed time and a remaining-time estimate (once the rate is stable) sit in the shared operation status control; cancel stops the recorder. Export stays on the window thread because it needs `HTMLVideoElement` and `captureStream`.

### 📹 Screen Recorder (`/screen-recorder`)

Screen Recorder captures your screen directly in the browser. Files stay on this device.

- **Input**: The screen, window or tab chosen in the browser capture picker; any audio the browser shares with the capture is included
- **Output**: WebM video file downloadable to the local device
- **Features**: Start and stop recording manually, automatic stop after 60 seconds, preview of the finished clip with its size and file name
- **Export**: Download the recorded clip as a WebM file
- **Privacy**: 100% client-side; no files uploaded, no server interaction

### 🎞️ Video Converter (`/video-converter`)

Re-encode a video in the browser or pull its audio track out as WAV.

- **Inputs**: Any video or audio file the browser can decode (MP4, WebM, MOV, MP3, WAV and similar), up to 2 GB. Empty, unsupported and oversized files are rejected with a message that says what to do next.
- **Video outputs**: WebM (VP9 or VP8 with Opus) and MP4 (H.264 with AAC) when this browser's `MediaRecorder` supports them. Formats the browser cannot record are hidden instead of failing silently.
- **Options**: Resolution cap (original, 1080p, 720p, 480p), frame rate (30, 24, 15 fps), quality preset and a keep-audio switch. Every option changes the encoded output.
- **WAV output**: Decodes the audio with Web Audio and writes 16-bit PCM at the source sample rate, for both video and audio inputs.
- **Limits**: Video re-encoding records in real time through `canvas.captureStream()` and `MediaRecorder`, so a long clip takes about as long as it plays; keep the tab visible. Progress can be cancelled, and the result is previewed and downloaded as `name.<ext>` before starting over.

### 🎞️ Video To GIF (`/video-to-gif`)

Turn a clip from a video into an animated GIF without leaving the tab.

- **Input**: MP4, WebM, MOV or OGV video. The file is read locally and never uploaded.
- **Range**: Start and end time in seconds, frame rate (1 to 30 fps), output width (16 to 960 px) and a loop toggle.
- **Output**: A GIF89a preview with the frame count, palette size and file size, plus a download named after the source video.
- **Limits**: Clips up to 60 seconds and 300 frames. Long or wide selections automatically reduce the output width to keep memory in check. GIF has a 256 colour palette per file, so gradients may show slight banding.

### 🎵 Video To MP3 (`/video-to-mp3`)

Extract the audio track from a video or audio file and encode a real `.mp3` file locally in your browser.

- **Inputs**: MP4, WebM, MOV, MKV, M4V, OGV, WAV, M4A, OGG, FLAC, and MP3 files up to 2 GB that your browser can decode. Nothing is uploaded.
- **Encoding options**: Constant bitrates of `64`, `96`, `128`, `192` (default), `256`, or `320` kbps; Auto, Stereo (2 ch), or Mono (1 ch) mixdown; optional start/end trim timestamps in seconds; and optional `-1 dBFS` peak normalization.
- **Worker pipeline**: Decodes audio locally with Web Audio and encodes MP3 frames in a Web Worker (`@breezystack/lamejs`) with live progress and cancellation support.
- **Output**: In-page `<audio>` preview with bitrate, channels, sample rate, duration, and file size before downloading `<name>.mp3`.

### 🔍 AI Image Checker (`/ai-image-checker`)

Shows whether an image carries AI-generation or provenance metadata.

- **C2PA**: Detects Content Credentials manifests in JPEG (APP11), PNG (`caBX`) and WebP (`C2PA`) and reads their AI labels and generator names. It does not validate the signature.
- **XMP**: Reads the IPTC `DigitalSourceType` (`trainedAlgorithmicMedia`, `compositeWithTrainedAlgorithmicMedia`, …) and `CreatorTool`.
- **Generator parameters**: Stable Diffusion `parameters`, ComfyUI `prompt`/`workflow`, InvokeAI and NovelAI PNG text chunks.
- **Limits**: Metadata only. Invisible pixel watermarks can't be read, and stripped metadata proves nothing either way.

### 👁️ Image Color Blindness Preview (`/image-color-blindness-preview`)

Preview an image as it may appear with a colour-vision deficiency, without uploading it.

- **Modes**: Deuteranopia (green-blind, the default), protanopia (red-blind) and tritanopia (blue-blind), selected with the Color Blindness Mode field.
- **Processing**: Applies the matching colour matrix to the image on a canvas in this tab and downloads the result as a PNG.
- **Privacy**: The image stays on this device; nothing is uploaded.

### ✏️ Quick Draw (`/draw`)

A lightweight, high-performance canvas sketching tool.

- **Tools**: Freehand drawing brush, eraser, stroke color picker, and brush width slider.
- **Use Cases**: System architecture sketches, wireframes, flow diagrams, or quick notes.
- **Export**: Export sketches directly to PNG.

### 🔘 Halftone Effect (`/halftone-effect`)

Turn an image into a printable halftone dot screen.

- **Dot size**: Adjust the spacing of the dot grid in pixels.
- **Screen angle**: Rotate the dot grid from 0° to any angle for the classic 45° halftone look.
- **Output**: Preview the result and download it as a PNG. Images stay in the tab.

### 🔄 Subtitle Sync Shifter (`/subtitle-sync-shifter`)

Line subtitle timings up with a video without leaving the tab.

- **Formats**: SRT, VTT, ASS and SSA, detected from the file contents.
- **Shift**: Move every cue by a positive or negative offset in seconds or a timecode.
- **Align**: Set the time of the first cue and move the rest of the file by the same amount.
- **Edge handling**: Optionally clamp cues at 0:00, or get an error when an offset would push cues before the start. Cues that end before 0:00 are removed and reported.
- **Output**: Preview the shifted subtitles and download them in the same format.

### 📝 Subtitle Converter (`/subtitle-converter`)

Convert subtitle files and pasted cues between SRT, WebVTT (`.vtt`), ASS/SSA, YouTube SBV, and plain-text transcripts without leaving the tab.

- **Auto-detect or override**: Detects SRT, WebVTT, ASS/SSA, and SBV automatically or accepts an explicit input format.
- **Cross-format conversion**: Preserves multiline cues cleanly (translating ASS `\N` line breaks), optionally strips inline ASS `{...}` and HTML/VTT styling tags, and supports optional timestamps in `.txt` transcripts.
- **Output**: Preview the converted cues, copy to clipboard, or download with the target extension.

---

## 3. PDF, text, encoding and files

These tools run in the tab. Files are not uploaded.

- **Merge PDF** (`/merge-pdf`): Combine PDFs in the order you add them.
- **Split PDF** (`/split-pdf`): One PDF per page, downloaded as a zip.
- **Rotate PDF** (`/rotate-pdf`): Rotate every page 90, 180 or 270 degrees.
- **Images to PDF** (`/images-to-pdf`): JPG and PNG images, one page each.
- **PDF Page Dimensions** (`/pdf-page-dimensions`): Width and height of every page in points and millimetres, with paper size names, mixed-size detection and a CSV export.
- **PDF Page Counter** (`/pdf-page-counter`): Drop one or more PDFs to see each file's page count and size, with combined totals for several files and a copyable result. Files stay in the tab.
- **Word Counter** (`/word-counter`): Words, characters, lines, sentences, paragraphs and reading time.
- **Email List Cleaner** (`/email-list-cleaner`): Extract and validate addresses from pasted text, remove duplicates and invalid entries, optionally drop role inboxes such as info@ or support@, lowercase, sort, then copy or download the cleaned list.
- **Join Split Lines** (`/join-split-lines`): Text with several lines is joined into one line using the separator (default `,`), skipping empty lines; a single line is split on the separator into one item per line. Windows and mixed line endings are handled. Text stays in the tab.
- **Braille Translator** (`/braille-translator`): Text to uncontracted (Grade 1) Unified English Braille and back. Capitals use ⠠ (⠠⠠ for an all-capitals word), numbers start with ⠼ (with ⠰ before a following letter a–j), decimals and thousands separators stay inside numbers, and common punctuation is translated. Characters without a braille equivalent are listed and kept as is. Grade 2 contractions are not used. Text stays in the tab.
- **Find And Replace** (`/find-and-replace`): Paste text, enter what to find and the replacement; the result and replacement count update as you type. Options: match case, whole words (Unicode-aware), regular expressions (with `$1`, `$<name>`, `$&` and `$$` in the replacement) and replace all or first only. Plain mode matches and inserts text literally, backslashes included. Invalid regular expressions are reported. Text stays in the tab.
- **Case Converter** (`/case-converter`): Upper, lower, title, sentence, camel, pascal, snake, kebab and constant case.
- **Extract Emails** (`/extract-emails`): Pull email addresses out of pasted text, remove duplicates, lowercase or sort them, then copy or download the list.

- **HTML To Markdown** (`/html-to-markdown`): Transform HTML into Markdown, running entirely in the browser.
- **DOCX To Markdown** (`/docx-to-markdown`): Choose a Word `.docx` file to get Markdown with title/heading styles, bold, italic, strikethrough, hyperlinks, bullet and numbered lists (nested), quotes and tables. Copy the result or download a `.md` file. Invalid or empty files get a clear error; older `.doc` files are not supported. The file never leaves the tab.
- **Base64** (`/base64`): Encode and decode UTF-8 text.
- **Hash Generator** (`/hash-generator`): SHA-1, SHA-256, SHA-384 and SHA-512.
- **HTML to JSX** (`/html-to-jsx`): Convert HTML markup to JSX, including `className` attributes and self-closing void elements.
- **URL Encoder** (`/url-encoder`): Encode or decode URL components.
- **Github URL Parser** (`/github-url-parser`): Split a GitHub URL into owner, repository and resource type — repository, issue, pull request, commit, release, tree or blob — with number, commit SHA, tag and path when present.
- **URL Parser** (`/url-parser`): Break any URL into scheme/protocol, origin, host, hostname, port, path segments, ordered & decoded query parameters (with duplicate keys and interactive param removal), and hash fragment, plus JSON export. URLs stay in the tab.
- **Zip Maker** (`/zip-maker`) / **Zip Extractor** (`/zip-extractor`): Pack and unpack archives with fflate.
- **CSV to Excel** (`/csv-to-xlsx`), **Excel to CSV** (`/xlsx-to-csv`), **Excel Viewer** (`/excel-viewer`), **Excel to PDF** (`/excel-to-pdf`): Spreadsheet files stay in the tab. Drawing stays on `/draw`.
- **HTML Formatter** (`/html-formatter`): Paste markup and get it indented (2 spaces, 4 spaces or tabs); text-only and inline elements stay on one line, and the result can be copied or downloaded. Markup stays in the tab.
- **HTML Entity Encoder** (`/html-entity-encoder`): Convert HTML special characters, quotes, and Unicode symbols (including surrogate-pair emoji) into named (`&amp;`, `&copy;`), decimal (`&#38;`), or hexadecimal (`&#x26;`) HTML entities, with scope controls (`non-ascii`, `special`, `all`), optional quote encoding, and preserve-existing-entities support. Text stays in the tab.
- **Image Color Picker** (`/image-color-picker`): Preview an image, click any pixel to read its hex colour and copy it; centre-pixel, average and dominant colours are one click away. Images stay in the tab.
- **Time Card Calculator** (`/time-card-calculator`): One shift per line (date, clock-in, clock-out, optional unpaid break minutes). Totals net hours by day, splits daily overtime (default after 8h) and weekly overtime (default after 40 regular hours), rounds shifts if asked, and prices the card at an hourly rate with an overtime multiplier. Overnight shifts clock out after midnight. Entries stay in the tab.
- **Bold Text Generator** (`/bold-text-generator`): Convert ASCII letters (`A`–`Z`, `a`–`z`) and digits (`0`–`9`) into Unicode Mathematical Bold serif (`𝐀𝐛𝐜`) or sans-serif (`𝗔𝗯𝗰`) characters for posts and bios; punctuation, emoji and accented letters pass through unchanged. Copy the result in one click. Text stays in the tab.
- **Robots.txt Generator** (`/robots-txt-generator`): Build one `robots.txt` crawler group — a user agent (`*` or a crawler name such as `Googlebot`), `Allow` and `Disallow` paths one per line (`*` and `$` wildcards kept), and an optional absolute `Sitemap` URL — then copy it or download `robots.txt`. Paths that do not start with `/` or that contain spaces or `#` are rejected, as are sitemap URLs that are not HTTP(S) or carry credentials. With no paths the file emits an empty `Disallow:`, which allows the whole site. Inputs stay in the tab.
- **Cursive Text Generator** (`/cursive-text-generator`): Convert plain text into Unicode Mathematical Script (`𝒜𝒷𝒸`), Bold Script (`𝓐𝓫𝓬`), Italic Serif, Bold Italic, and Gothic Fraktur styles with case transforms (`preserve`, `title`, `lower`, `upper`), optional bold digits, live all-style comparison, one-click copy, and `.txt` export. Text stays in the tab.
- **Facebook Cover Image** (`/facebook-cover-image`): Crop, zoom, pan, or design Facebook Profile/Page (`851 × 315`), Page HD (`1640 × 624`), Group (`1640 × 856`), and Event (`1920 × 1005`) cover banners with preview-only mobile safe-zone and profile-avatar guides, custom gradient/solid themes, text overlays, and PNG/JPEG/WebP export (`1×` or `2×`). Images stay in the tab.
- **TOTP Generator** (`/totp-generator`): Generate RFC 6238 time-based one-time passwords (6–10 digits, SHA-1/SHA-256/SHA-512, configurable period) with live countdown, previous/next window preview, random Base32 secret generation, and `otpauth://` URI + QR code generation. Secrets stay in the tab.
- **Barcode Generator** (`/barcode-generator`): Generate scannable Code 128 (Auto B/C), EAN-13, EAN-8, UPC-A, Code 39 (with optional Mod-43), and ITF-14 barcodes with GS1 Mod-10 check digit calculation/validation, customizable quiet zones and colors, and vector SVG plus 2× PNG/WebP export. Data stays in the tab.
- **Barcode Scanner** (`/barcode-scanner`): Decode 1D barcodes (EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 39, ITF, and Codabar) from live camera feeds, uploaded PNG/JPEG/WebP files, or clipboard paste with native `BarcodeDetector` feature detection, lazy-loaded ZXing fallback, GS1 check-digit verification, and local in-memory session history. Frames and images stay in the tab.
- **WIFI QR Code** (`/wifi-qr-code`): Generate scannable `WIFI:` QR codes for WPA/WPA2/WPA3, WEP, open, and hidden networks with IEEE 802.11 SSID/passphrase validation, delimiter escaping, SVG/PNG downloads, and a printable Guest Wi-Fi Sign Card PNG. Credentials stay in the tab.
- **QR Code Scanner** (`/qr-code-scanner`): Decode QR codes (including inverted dark-mode codes) from live camera feeds, uploaded PNG/JPEG/WebP/SVG images, or clipboard paste with native `BarcodeDetector` feature detection, lazy-loaded ZXing fallback, structured payload parsing (URLs, Wi-Fi, 2FA URIs, vCards, Email, SMS, Geo, JSON), and optional in-memory session history. Frames and images stay in the tab.
- **Secret Key Generator** (`/secret-key-generator`): Generate cryptographically random keys (Hex, Base64, Base64URL, Base32, Base62 via rejection sampling, unambiguous alphanumeric, and RFC 4122 UUID v4) from 64 to 4096 bits with presets (`JWT HS256/HS512`, `AES-256`, `Webhook`, `API Key`, `Recovery Key`), custom prefixes, batch export (`.txt`, `.env`, `.json`), and Web Crypto CSPRNG generation. Secrets stay in the tab.
- **Passphrase Generator** (`/passphrase-generator`): Generate memorable Diceware passphrases (`3–15` words from a 512-word list via Web Crypto rejection sampling) with customizable separators, casing modes, unique-word sampling, optional numbers/symbols, entropy & crack-time metrics, and batch `.txt`/`.csv`/`.json` export. Passphrases stay in the tab.
- **Password Strength Checker** (`/password-strength-checker`): Audit password entropy, common dictionary roots, leetspeak substitutions, keyboard walks, sequences, repeats, years, and personal context overlap with crack-time estimates across online and offline GPU attack tiers. Passwords stay in the tab.
- **Password Generator** (`/password-generator`): Generate unbiased Web Crypto random passwords (`4–128` chars, configurable character classes, ambiguous `0/O/1/l/I` exclusion, custom exclusions) and `3–12` word Diceware passphrases with live entropy/crack-time metrics, mask toggle, and batch `.txt`/`.csv`/`.json` export. Passwords stay in the tab.
- **Pin Generator** (`/pin-generator`): Generate unbiased Web Crypto numeric (`0–9`), non-zero (`1–9`), hexadecimal, and alphanumeric PINs (`3–32` chars) with presets, grouping separators, unique-character checks, weak-pattern avoidance (`123`/`1111`), entropy metrics, mask toggle, and `.txt`/`.csv`/`.json` export. PINs stay in the tab.
- **Encrypt File** (`/encrypt-file`): Encrypt any binary or text file up to 100 MB locally in your browser with AES-256-GCM and a PBKDF2-HMAC-SHA-256 key (`300,000` or `600,000` iterations) into an authenticated `WUEF` `.enc` file, with built-in passphrase strength checking, optional filename scrubbing, SHA-256 verification, and a Verify / Decrypt `.enc` tab. Files and passphrases stay in the tab.
- **Decrypt File** (`/decrypt-file`): Decrypt authenticated `WUEF` `.enc` binary files and `WU1` text files up to 100 MB locally in your browser with Web Crypto AES-256-GCM and PBKDF2-HMAC-SHA-256, featuring header inspection, SHA-256 checksum verification, custom output filename override, and safe in-memory UTF-8/image previews. Files and passphrases stay in the tab.
- **Stereo Mono Converter** (`/stereo-mono-converter`): Mix a stereo or multi-channel WAV file down to mono while keeping its sample rate and 8/16/24/32-bit PCM depth. Audio stays in the tab.

### 📝 PDF to Text (`/pdf-to-text`)

Extract the embedded text from a PDF in this tab, then copy it or download it as a `.txt` file.

- **Extract**: Choose one PDF; the text of every page is extracted in reading order and shown in a preview.
- **Copy / download**: Copy the extracted text to the clipboard or save it as a `.txt` file named after the PDF.
- **Scanned PDFs**: Image-only or scanned PDFs have no embedded text, so the tool says so instead of returning empty output.
- **Privacy**: The file is processed locally in the browser and is never uploaded.
- **IP Address Converter** (`/ip-address-converter`): Convert IPv4 and IPv6 addresses between dotted decimal, unsigned integer, hexadecimal, binary, octal, reverse DNS PTR and IPv4-mapped IPv6 forms with auto-detection, explicit input-format modes, embedded IPv4 extraction (mapped, NAT64, 6to4), copy buttons and `.txt` export. Addresses stay in the tab.
- **IP Range To CIDR** (`/ip-range-to-cidr`): Enter an IPv4 start and end address to get the smallest set of CIDR blocks covering the range (for example `192.168.1.0`–`192.168.1.255` is `192.168.1.0/24`). Copy a block, copy all, or download them as text. Addresses stay in the tab.
- **Classical Ciphers** (`/classical-ciphers`): Choose Caesar (any whole shift, negative or above 26 wraps), ROT13, Atbash or Vigenère (keyword letters only), then encrypt or decrypt; the result updates as you type and can be copied. Only A–Z letters change; case, digits, spaces and punctuation stay. For Caesar text with an unknown shift, list all 25 decryptions. Invalid shifts and keywords without letters get a clear error. Text stays in the tab.

- **TIFF to PNG** (`/tiff-to-png`): Decode a TIFF in the tab (uncompressed or PackBits; grayscale, RGB, palette; 1/8/16-bit), preview the PNG, and download it with alpha preserved.

- **Tap Tempo** (`/tap-tempo`): Tap a button, press Space, clap into the microphone, or tap along to a loaded audio/video file to measure BPM. A metronome can then click at the measured tempo, and the result can be copied or downloaded. Audio is analysed only in the browser.

- **GIT Command Reference** (`/git-command-reference`): Paste a Git command to get its description, syntax and an example; search the reference or browse it by category (getting started, everyday work, branching & history, syncing, fixing mistakes) and copy entries. Input stays in the tab.
- **Gitignore Generator** (`/gitignore-generator`): Combine 24 built-in `.gitignore` templates (Node.js, Python, Java, Go, Rust, Next.js, Docker, VS Code, macOS, Windows, Linux, and more) with custom rules, automatic deduplication, section headers, and alphabetical sorting, then copy or download `.gitignore`. Inputs stay in the tab.
- **Graphql Formatter** (`/graphql-formatter`): Format, validate, or minify GraphQL queries, mutations, fragments, and SDL schemas with 2-space, 4-space, or tab indentation, configurable line width (60–120 columns), line/column syntax error reporting, and `.graphql` download. Everything stays in the tab.
- **ASCII Table** (`/ascii-table`): Browse and filter all 128 standard 7-bit ASCII characters (`0`–`127`) with decimal, hex, octal, binary, C/JS escape sequences, and HTML entities; look up by character, code (`65`, `0x41`, `0b01000001`, `0o101`), or control mnemonic (`LF`, `NUL`, `ESC`); and copy TSV or download CSV locally.
- **Code To Image** (`/code-to-image`): Turn source code into syntax-highlighted PNG, SVG, WebP, or JPEG images with auto language detection, 8 themes, gradient or transparent backdrops, macOS/minimal/frameless window styles, line numbers, line highlights, and 1x–3x export scale. Everything stays in the tab.

- **IPV6 Calculator** (`/ipv6-calculator`): Enter an IPv6 address or subnet such as `2001:db8::1/64`. Shows the compressed and expanded address, network, first and last address, subnet mask, wildcard, host bits, total addresses and the address type. A missing prefix defaults to `/128`. Invalid addresses, out-of-range prefixes and IPv4 input are reported as errors. Everything runs in the tab.

- **Stopwatch** (`/stopwatch`): Start, stop, reset and record lap times with millisecond precision, then copy the lap list. Timing stays in the tab.
- **Unit Converter** (`/unit-converter`): Pick a category (length, mass, temperature, volume, area, speed, time or data size), a value and two units; the result updates as you type and a table shows the value in every unit of the category. Uses exact international factors (e.g. 1 mi = 1.609344 km, 1 lb = 0.45359237 kg, US gallon = 3.785411784 L); temperatures below absolute zero, negative amounts and non-numbers get a clear error.

- **HTML Validator** (`/html-validator`): Paste HTML to check for a missing DOCTYPE, missing html/head/body tags, mismatched closing tags and unclosed tags, with line-and-column reports and copyable results. Markup stays in the tab.

- **Time Calculator** (`/time-calculator`): Three modes. **Add up durations**: one per line (`1h 30m`, `90m`, `1.5h`, `1:30:00`; start a line with `-` to subtract) for a total as H:MM:SS, in words, decimal hours and minutes. **Time between**: start and end clock times (24-hour or am/pm); an earlier end time counts as the next day. **Clock ± duration**: move a time forward or back and see whether it lands on another day. Invalid lines and times are reported by line. Inputs stay in the tab.

- **Bubble Text Generator** (`/bubble-text-generator`): Turn letters and digits into circled bubble text. Pick outline (default), filled or squared; punctuation, spaces, newlines and emoji pass through, and nothing leaves the tab.
- **Youtube Chapters Formatter** (`/youtube-chapters-formatter`): Normalize messy video timestamps (leading, bracketed, trailing, or hour-long) into clean YouTube chapters, shift timestamps by a second offset, sort chronologically, check official rules (`0:00` start, 3+ chapters, 10s minimum), inspect chapter durations, and copy or download `youtube-chapters.txt` locally in the browser.
- **Social Character Counter** (`/social-character-counter`): Check live characters, Unicode graphemes, UTF-8 bytes, words, hashtags, mentions, links, X/Twitter `23`-char t.co URL weighting, and preview folds across X/Twitter, Bluesky, Threads, Mastodon, Instagram, LinkedIn, TikTok, and YouTube locally in the browser.
- **Mic Camera Test** (`/mic-camera-test`): Test every connected camera and microphone in your browser — lists all detected device names, tests live video resolution/FPS with mirror and check-photo capture, measures live mic levels (dBFS + clipping), records a 10-second playback clip, and exports a diagnostic `.txt` report. Media stays in the tab.
- **Webcam Photo** (`/webcam-photo`): Capture webcam photos locally with camera switching, resolution presets, live filters, mirror flip, aspect-ratio cropping (`1:1`, `4:3`, `16:9`, `3:4`), countdown timer, clipboard copy, and PNG/JPEG/WebP download. Photos stay in the tab.
- **Voice Recorder** (`/voice-recorder`): Record microphone audio locally with mic selection by name, echo/noise/gain toggles, pause/resume, live waveform meter, waveform preview, and 16-bit PCM WAV or WebM/OGG export. Audio stays in the tab.
- **Webcam Recorder** (`/webcam-recorder`): Record webcam video and microphone audio locally with camera/mic selection by name, resolution and bitrate presets, mirror preview, live mic meter, pause/resume, and local download. Video stays in the tab.
- **Thread Splitter** (`/thread-splitter`): Split long-form drafts into numbered thread posts for X/Twitter (`280`), Bluesky (`300`), Threads (`500`), Mastodon (`500`), or custom character limits (`40`–`10,000`), with smart sentence/paragraph packing, manual `---` breakpoints, X `23`-char URL length accounting, per-post copy buttons, and `.txt` export locally in the browser.

The homepage lists the tools in these categories. Entries that are not built yet are marked Coming Soon and are not linked.

---

## 4. Document Formats & Previewers

### 👁️ Format Previewers (one tool per format)

Unified live rendering workspace with multi-format tabs.

- **HTML & Bootstrap (`/html-preview`)**: Sandboxed iframe preview with Bootstrap 5.3 CDN integration.
- **JSON (`/json-formatter`)**: Syntax-highlighted tree view, validation error markers, and beautification.
- **YAML (`/yaml-formatter`)**: Two-way validation and formatting for configuration files.
- **Markdown (`/markdown-preview`)**: Real-time GitHub-flavored Markdown rendering with syntax-highlighted code blocks.
- **SVG (`/svg-viewer`)**: Live rendering of vector graphics side-by-side with raw XML markup.
- **CSV & XML (`/csv-viewer`, `/xml-formatter`)**: Formatted inspection and tabular layout.

---

## 5. Security, Time & Utilities

### 🔑 Password Generator & Checker (`/password`)

A complete password security workspace.

- **Generator**: Configurable length and character sets (uppercase, lowercase, numbers, symbols) using the lazy-loaded Rust WASM module.
- **Strength Analyzer**: Evaluates password entropy, structural weaknesses, and checks against breached databases using WebAssembly.
- **Offline cracker**: Dictionary and brute-force attacks run in a Web Worker so the tab stays interactive; cancel aborts the job.

### 🛡️ Crypto & UUID Utilities (`/crypto`)

Cryptographic hashing and unique identifier generators.

- **UUID Generator**: RFC 4122 compliant UUID v4 batch generator.
- **Hashing**: Instant calculation of SHA-1, SHA-256, SHA-512, and MD5 checksums.
- **AES Encryption**: Client-side symmetric encryption and decryption with custom passphrases.

### ✍️ Digital Signature (`/signature`)

Sign and verify text or files with the browser's Web Crypto API.

- **Algorithms**: ECDSA P-256 / SHA-256, ECDSA P-384 / SHA-384, Ed25519 and RSA-PSS 2048 / SHA-256. Options the browser lacks are disabled.
- **Keys**: Generate a key pair or paste PEM keys (SPKI public, PKCS#8 private), with a SHA-256 public-key fingerprint, copy and download.
- **Sign / Verify**: Sign a message or any file to a base64 signature, and check a signature against a public key with a clear valid / not-valid result.
- **Privacy**: Keys and files are processed only in the page; nothing is uploaded or stored.

### ⏰ Epoch & Time Converter (`/time`)

Comprehensive timestamp and timezone utility.

- **Conversion**: Two-way translation between Unix timestamps (seconds & milliseconds) and human-readable UTC/local times.
- **Live Clock**: Precision real-time digital clock with timezone offsets and epoch counters.

### 📦 Dummy File Generator (`/dummy`)

Generate mock files for upload limit testing and stress tests.

- **Custom Sizes**: Generate files ranging from 1 KB up to multiple gigabytes directly in browser memory.
- **Format Options**: Export as `.txt`, `.bin`, `.pdf`, `.jpg`, `.mp4`, or custom extensions.

### 💼 Expense Report (`/expense-report`)

Build an expense report from line items and get the amount to reimburse.

- **Items**: Date, description, category (Travel, Lodging, Meals, Transport, Supplies, Software, Phone & internet, Training, Other), amount and a reimbursable checkbox. Add or remove rows; blank rows are ignored.
- **Totals**: Per-category totals and counts, the date range, total spend, the non-reimbursable part, the reimbursable amount and, after any cash advance, the amount due to the employee (or owed back).
- **Validation**: Each row needs a real `YYYY-MM-DD` date, a description and an amount above 0 with at most two decimals; errors name the row. Amounts are added in whole cents, so totals have no rounding drift.
- **Export**: Download a CSV with the items and totals (text that looks like a spreadsheet formula is neutralised), or print the page.
- **Privacy**: 100% client-side; inputs and results never leave the device

---

## 6. Developer Utilities

### 🧾 HTTP Headers Reference (`/http-headers-reference`)

Searchable HTTP header reference with an inspector for pasted header blocks.

- **Reference**: Filter common request and response headers by name, description or direction, with an explanation and example for each.
- **Inspect**: Paste raw headers. Request/status lines and HTTP/2 pseudo-headers are ignored, duplicate headers keep their order, folded continuation lines are joined, and invalid lines are reported with line numbers.
- **Output**: Copy or download the normalized `Name: value` block. Everything runs in the tab.

- **Hashtag Formatter** (/hashtag-formatter): Format hashtags, choose spaces or new lines, and optionally remove duplicates. Processing stays in the browser.
- **Roman Numeral Converter** (/roman-numeral-converter): Convert numbers from 1 to 3999 to Roman numerals and back; non-standard forms such as IIII are rejected with the correct spelling. Processing stays in the browser.
- **Fancy to Plain Text** (/fancy-to-plain-text): Normalize compatible styled Unicode text and optionally remove strike or underline overlays. Processing stays in the browser.
- **Meta Tag Generator** (/meta-tag-generator): Generate escaped title, description, canonical URL and Open Graph tags. Processing stays in the browser.
- **Split Bill Calculator** (/split-bill-calculator): Split a bill and optional tip evenly, distributing remainder cents exactly. Processing stays in the browser.
- **Triangle Calculator** (/triangle-calculator): Calculate the area of a triangle from three side lengths using Heron's formula. Processing stays in the browser.
- **Headline Analyzer** (/headline-analyzer): Score headline length, clarity, and engagement signals with actionable suggestions. Processing stays in the browser.
- **Blank Character Copier** (/blank-character-copier): Copy invisible Unicode characters (Hangul Filler, Braille Blank, Zero Width Space, and more). Processing stays in the browser.
- **Sitemap XML Generator** (/sitemap-xml-generator): Generate a valid sitemap.xml file from HTTP/HTTPS URLs with optional lastmod, changefreq, and priority. Processing stays in the browser.
- **Markup Calculator** (/markup-calculator): Calculate selling price, profit, markup percentage, and gross margin. Processing stays in the browser.
- **Keyword Density Checker** (/keyword-density-checker): Measure word frequency, 2-word phrase density, and target keyword usage. Processing stays in the browser.
- **Social Image Size Guide** (/social-image-size-guide): Recommended image sizes and aspect ratios for Instagram, Facebook, X, LinkedIn, YouTube, Pinterest, TikTok and Threads, filterable by platform, plus a check of how a given width × height (typed or read from a local image) fits each placement and what to crop. Processing stays in the browser.
- **Discount Calculator** (/discount-calculator): Work out the sale price, how much you save and the final price after tax. Processing stays in the browser.
- **CAGR Calculator** (/cagr-calculator): Calculate the compound annual growth rate between a beginning and ending value. Processing stays in the browser.
- **CTR Calculator** (/ctr-calculator): Calculate click-through rate from clicks and impressions. Processing stays in the browser.
- **CPM Calculator** (/cpm-calculator): Calculate the cost per thousand impressions of an ad campaign. Processing stays in the browser.
- **CPC Calculator** (/cpc-calculator): Calculate the cost per click of an ad campaign. Processing stays in the browser.
- **Conversion Rate Calculator** (/conversion-rate-calculator): Calculate the conversion rate, and revenue per visitor and per conversion. Processing stays in the browser.
- **Compound Interest Calculator** (/compound-interest-calculator): Project the future value of savings with compound interest and monthly contributions. Processing stays in the browser.
- **Commission Calculator** (/commission-calculator): Calculate sales commission and total pay with an optional base salary. Processing stays in the browser.
- **Break-Even Calculator** (/break-even-calculator): Find how many units you must sell to cover fixed costs. Processing stays in the browser.
- **Loan Calculator** (/loan-calculator): Calculate the monthly payment, total paid and total interest of a loan. Processing stays in the browser.
- **Inflation Calculator** (/inflation-calculator): See how inflation changes prices and purchasing power over time. Processing stays in the browser.
- **Meeting Cost Calculator** (/meeting-cost-calculator): Estimate what a meeting costs from attendees, hourly cost and duration. Processing stays in the browser.
- **Freelance Rate Calculator** (/freelance-rate-calculator): Work out the hourly and day rate you need to reach a target income. Processing stays in the browser.
- **EOQ Calculator** (/eoq-calculator): Calculate the economic order quantity that minimises ordering and holding costs. Processing stays in the browser.
- **Depreciation Calculator** (/depreciation-calculator): Build a straight-line or double-declining balance depreciation schedule. Processing stays in the browser.
- **Word Wrap** (/word-wrap): Wrap long lines at a chosen width without splitting words. Processing stays in the browser.
- **Whitespace Visualizer** (/whitespace-visualizer): Show spaces, tabs, line breaks and invisible characters in text. Processing stays in the browser.
- **Unicode Normalizer** (/unicode-normalizer): Convert text to NFC, NFD, NFKC or NFKD Unicode normalization form. Processing stays in the browser.
- **Text Repeater** (/text-repeater): Repeat text any number of times with a separator. Processing stays in the browser.
- **Text Cleaner** (/text-cleaner): Trim lines, collapse spaces, drop empty lines and remove invisible characters. Processing stays in the browser.
- **Text Analyzer** (/text-analyzer): Count words, sentences, paragraphs and unique words, with reading time. Processing stays in the browser.
- **Strip HTML Tags** (/strip-html-tags): Remove HTML tags, scripts and comments and decode entities to plain text. Processing stays in the browser.
- **Smart Quotes To Straight** (/smart-quotes-to-straight): Replace curly quotes and primes with straight ASCII quotes. Processing stays in the browser.
- **Slug Generator** (/slug-generator): Turn titles into URL-friendly slugs, one per line. Processing stays in the browser.
- **ROT13** (/rot13): Encode or decode text with the ROT13 letter-rotation cipher. Processing stays in the browser.
- **Reverse Text** (/reverse-text): Reverse text by characters, words or lines. Processing stays in the browser.
- **Repeated Phrase Finder** (/repeated-phrase-finder): Find word sequences that repeat in your text. Processing stays in the browser.
- **Remove Diacritics** (/remove-diacritics): Strip accents and diacritics from letters (é to e, ñ to n, ß to ss). Processing stays in the browser.
- **Palindrome Checker** (/palindrome-checker): Check whether words or phrases read the same backwards. Processing stays in the browser.
- **NATO Phonetic Alphabet** (/nato-phonetic-alphabet): Spell text with the NATO phonetic alphabet (Alfa, Bravo, Charlie). Processing stays in the browser.
- **Morse Code Translator** (/morse-code-translator): Translate text to Morse code and Morse code back to text. Processing stays in the browser.
- **Markdown TOC Generator** (/markdown-toc-generator): Build a linked table of contents from Markdown headings. Processing stays in the browser.
- **Markdown Link Extractor** (/markdown-link-extractor): List every link in a Markdown document. Processing stays in the browser.
- **Markdown Table Generator** (/markdown-table-generator): Turn CSV, TSV or pipe-separated rows into a Markdown table. Processing stays in the browser.
- **Letter Frequency** (/letter-frequency): Count how often each letter and digit appears. Processing stays in the browser.
- **Duplicate Word Finder** (/duplicate-word-finder): Find repeated words and accidental doubles like 'the the'. Processing stays in the browser.
- **HTML Entity Decoder** (/html-entity-decoder): Decode HTML entities like &amp;, &#39; and &eacute; to characters. Processing stays in the browser.
- **URL Decoder** (/url-decoder): Decode percent-encoded URLs and query strings. Processing stays in the browser.
- **UTM Remover** (/utm-remover): Strip utm_source, utm_medium and other UTM parameters from links. Processing stays in the browser.
- **Tracking Link Cleaner** (/tracking-link-cleaner): Remove UTM, fbclid, gclid and other tracking parameters from links. Processing stays in the browser.
- **Query String Parser** (/query-string-parser): Parse a URL or query string into readable JSON. Processing stays in the browser.
- **Query String Builder** (/query-string-builder): Build an encoded query string from key=value lines or JSON. Processing stays in the browser.
- **Text To Binary** (/text-to-binary): Convert text to binary (8-bit UTF-8 bytes). Processing stays in the browser.
- **Text To Octal** (/text-to-octal): Convert text to octal UTF-8 byte values. Processing stays in the browser.
- **Text To Hex** (/text-to-hex): Convert text to hexadecimal UTF-8 bytes. Processing stays in the browser.
- **Text To ASCII Codes** (/text-to-ascii-codes): Convert each character to its ASCII or Unicode code number. Processing stays in the browser.
- **Hex To Text** (/hex-to-text): Decode hexadecimal bytes back to UTF-8 text. Processing stays in the browser.
- **Base64 Decoder** (/base64-decoder): Decode Base64 or Base64URL to text. Processing stays in the browser.
- **Base32 Codec** (/base32-codec): Encode text to Base32 (RFC 4648) or decode Base32. Processing stays in the browser.
- **Base58 Base85 Codec** (/base58-base85-codec): Encode and decode Base58 (Bitcoin alphabet) and Ascii85. Processing stays in the browser.
- **Unicode Escape Converter** (/unicode-escape-converter): Escape text to \uXXXX sequences or unescape them back. Processing stays in the browser.
- **Unicode Code Points** (/unicode-code-points): List the Unicode code point of every character. Processing stays in the browser.
- **Unicode Character Inspector** (/unicode-character-inspector): Inspect each character's code point, UTF-8 and UTF-16 bytes and category. Processing stays in the browser.
- **String Escaper** (/string-escaper): Escape or unescape strings for JSON, JavaScript, HTML, SQL, CSV and URLs. Processing stays in the browser.
- **Regex Escape** (/regex-escape): Escape special characters so text matches literally in a regular expression. Processing stays in the browser.
- **CSS Minifier** (/css-minifier): Minify CSS by removing comments and whitespace. Processing stays in the browser.
- **SQL Minifier** (/sql-minifier): Minify SQL by stripping comments and collapsing whitespace. Processing stays in the browser.
- **HTML Minifier** (/html-minifier): Minify HTML by removing comments and whitespace between tags. Processing stays in the browser.
- **JSON To TypeScript** (/json-to-typescript): Generate TypeScript interfaces from a JSON sample. Processing stays in the browser.
- **Git Branch Name Generator** (/git-branch-name-generator): Turn issue titles into clean git branch names. Processing stays in the browser.
- **Semver Parser** (/semver-parser): Parse a semantic version into major, minor, patch, pre-release and build. Processing stays in the browser.
- **Chmod Calculator** (/chmod-calculator): Convert between octal (755) and symbolic (rwxr-xr-x) file permissions. Processing stays in the browser.
- **Punycode Converter** (/punycode-converter): Convert international domain names to Punycode (xn--) and back. Processing stays in the browser.
- **Common Ports Reference** (/common-ports-reference): Look up common TCP and UDP port numbers and their services. Processing stays in the browser.
- **TSV To CSV** (/tsv-to-csv): Convert tab-separated values to CSV. Processing stays in the browser.
- **CSV To TSV** (/csv-to-tsv): Convert CSV to tab-separated values. Processing stays in the browser.
- **CSV Delimiter Converter** (/csv-delimiter-converter): Change a CSV's delimiter between comma, semicolon, tab and pipe. Processing stays in the browser.
- **CSV Transpose** (/csv-transpose): Swap the rows and columns of a CSV. Processing stays in the browser.
- **CSV Duplicate Rows** (/csv-duplicate-rows): Remove or list duplicate rows in a CSV. Processing stays in the browser.
- **CSV Random Sample** (/csv-random-sample): Pick a random sample of rows from a CSV. Processing stays in the browser.
- **CSV Missing Values** (/csv-missing-values): Count empty and missing values in each CSV column. Processing stays in the browser.
- **CSV Cleaner** (/csv-cleaner): Trim cells, drop empty rows and columns and remove duplicate rows. Processing stays in the browser.
- **CSV Formatter** (/csv-formatter): Re-format CSV with consistent quoting or as an aligned text table. Processing stays in the browser.
- **CSV Analyzer** (/csv-analyzer): Profile a CSV: row and column counts, types, unique and missing values. Processing stays in the browser.
- **CSV Sort Filter** (/csv-sort-filter): Sort CSV rows by a column and filter rows containing text. Processing stays in the browser.
- **CSV Split Column** (/csv-split-column): Split one CSV column into several by a separator. Processing stays in the browser.
- **CSV Merge Columns** (/csv-merge-columns): Combine two or more CSV columns into one. Processing stays in the browser.
- **CSV To SQL** (/csv-to-sql): Generate SQL INSERT statements (and CREATE TABLE) from CSV. Processing stays in the browser.
- **JSON To SQL** (/json-to-sql): Generate SQL INSERT statements from a JSON array of objects. Processing stays in the browser.
- **SQL IN Clause Generator** (/sql-in-clause-generator): Turn a list of values into a SQL IN (...) clause. Processing stays in the browser.
- **JSON To CSV** (/json-to-csv): Convert a JSON array of objects to CSV. Processing stays in the browser.
- **CSV JSON Converter** (/csv-json-converter): Convert CSV to JSON objects or arrays, or JSON back to CSV. Processing stays in the browser.
- **JSON Flatten** (/json-flatten): Flatten nested JSON into a single level with dotted keys. Processing stays in the browser.
- **JSON Unflatten** (/json-unflatten): Rebuild nested JSON from dotted keys like a.b.c. Processing stays in the browser.
- **JSON String Escape** (/json-string-escape): Escape text so it can be placed inside a JSON string. Processing stays in the browser.
- **JSON String Unescape** (/json-string-unescape): Turn an escaped JSON string back into plain text. Processing stays in the browser.
- **JSON Minifier** (/json-minifier): Minify JSON by removing all whitespace. Processing stays in the browser.
- **JSON Sort Keys** (/json-sort-keys): Sort the keys of JSON objects alphabetically, at every level. Processing stays in the browser.
- **JSON Validator** (/json-validator): Check whether JSON is valid and find the line and column of errors. Processing stays in the browser.
- **JSON To XML** (/json-to-xml): Convert JSON to XML. Processing stays in the browser.
- **NDJSON Converter** (/ndjson-converter): Convert between a JSON array and newline-delimited JSON (NDJSON, JSON Lines). Processing stays in the browser.
- **JSON Schema Generator** (/json-schema-generator): Generate a JSON Schema (draft 2020-12) from sample JSON. Processing stays in the browser.
- **Frequency Counter** (/frequency-counter): Count how often each line, word or character appears. Processing stays in the browser.
- **Dotenv INI Converter** (/dotenv-ini-converter): Convert .env files to INI and INI files to .env. Processing stays in the browser.
- **Length Converter** (/length-converter): Convert between metres, feet, inches, miles, kilometres and more. Processing stays in the browser.
- **Weight Converter** (/weight-converter): Convert between kilograms, pounds, ounces, grams, stone and more. Processing stays in the browser.
- **Temperature Converter** (/temperature-converter): Convert between Celsius, Fahrenheit and Kelvin. Processing stays in the browser.
- **Volume Converter** (/volume-converter): Convert between litres, gallons, cups, millilitres and more. Processing stays in the browser.
- **Area Converter** (/area-converter): Convert between square metres, square feet, acres, hectares and more. Processing stays in the browser.
- **Speed Converter** (/speed-converter): Convert between km/h, mph, m/s, knots and more. Processing stays in the browser.
- **Data Size Converter** (/data-size-converter): Convert between bytes, KB, MB, GB, TB and binary KiB, MiB and GiB. Processing stays in the browser.
- **Cooking Converter** (/cooking-converter): Convert cups, tablespoons, teaspoons, millilitres and grams for recipes. Processing stays in the browser.
- **Number Base Converter** (/number-base-converter): Convert numbers between binary, octal, decimal, hex and any base from 2 to 36. Processing stays in the browser.
- **Number To Words** (/number-to-words): Spell out numbers in English words, cheque style and as ordinals. Processing stays in the browser.
- **Big Number Calculator** (/big-number-calculator): Add, subtract, multiply, divide and raise huge integers exactly. Processing stays in the browser.
- **Bitwise Calculator** (/bitwise-calculator): Compute AND, OR, XOR, NOT and bit shifts in decimal, hex and binary. Processing stays in the browser.
- **Fraction Calculator** (/fraction-calculator): Add, subtract, multiply and divide fractions and mixed numbers. Processing stays in the browser.
- **Exponent Root Calculator** (/exponent-root-calculator): Calculate powers, nth roots, square and cube roots. Processing stays in the browser.
- **Probability Calculator** (/probability-calculator): Calculate and, or, not and either-or probabilities of two independent events. Processing stays in the browser.
- **Aspect Ratio Calculator** (/aspect-ratio-calculator): Find an aspect ratio and resize while keeping proportions. Processing stays in the browser.
- **DPI Print Size Calculator** (/dpi-print-size-calculator): Work out the print size of an image from its pixels and DPI. Processing stays in the browser.
- **Running Pace Calculator** (/running-pace-calculator): Calculate running pace per km and mile, speed and race finish times. Processing stays in the browser.
- **Speed Distance Time** (/speed-distance-time): Solve for speed, distance or time from the other two. Processing stays in the browser.
- **Duration Calculator** (/duration-calculator): Find the time between two clock times, minus breaks. Processing stays in the browser.
- **Sleep Calculator** (/sleep-calculator): Find bedtimes or wake-up times that line up with 90-minute sleep cycles. Processing stays in the browser.
- **Day Of Week Finder** (/day-of-week-finder): Find which day of the week any date falls on. Processing stays in the browser.
- **Week Number** (/week-number): Find the ISO 8601 week number of any date. Processing stays in the browser.
- **Add Subtract Days** (/add-subtract-days): Add or subtract days, weeks, months, years or business days from a date. Processing stays in the browser.
- **Date Difference Calculator** (/date-difference-calculator): Count the days, weeks, months and weekdays between two dates. Processing stays in the browser.
- **Age Calculator** (/age-calculator): Calculate exact age in years, months and days, and days to the next birthday. Processing stays in the browser.
- **Unix Timestamp Converter** (/unix-timestamp-converter): Convert Unix timestamps to dates and dates to Unix time. Processing stays in the browser.
- **Final Grade Calculator** (/final-grade-calculator): Find the score you need on a final exam to reach a target grade. Processing stays in the browser.
- **Unit Price Comparison** (/unit-price-comparison): Compare price per unit to find the best value. Processing stays in the browser.
- **UUID Generator** (/uuid-generator): Generate random v4 or time-ordered v7 UUIDs. Processing stays in the browser.
- **NanoID Generator** (/nanoid-generator): Generate compact, URL-safe NanoIDs with a custom length and alphabet. Processing stays in the browser.
- **Random String Generator** (/random-string-generator): Generate secure random strings from letters, digits and symbols. Processing stays in the browser.
- **Random Hex Generator** (/random-hex-generator): Generate random hexadecimal strings for keys, tokens and test data. Processing stays in the browser.
- **Random Bytes Generator** (/random-bytes-generator): Generate cryptographically secure random bytes as hex, Base64 or arrays. Processing stays in the browser.
- **Random Number Generator** (/random-number-generator): Generate random numbers in a range, with decimals, sorting and no repeats. Processing stays in the browser.
- **Dice Roller** (/dice-roller): Roll dice using notation like 2d6+3, d20 or 4d6kh3. Processing stays in the browser.
- **Backup Codes Generator** (/backup-codes-generator): Generate unique one-time backup codes for account recovery. Processing stays in the browser.
- **Random IP MAC Generator** (/random-ip-mac-generator): Generate random public or private IPv4, IPv6 and MAC addresses for testing. Processing stays in the browser.
- **Random Color Generator** (/random-color-generator): Generate random colours as HEX, RGB or HSL. Processing stays in the browser.
- **Random Name Generator** (/random-name-generator): Generate random first and last names for test data and placeholders. Processing stays in the browser.
- **Lorem Ipsum Generator** (/lorem-ipsum-generator): Generate lorem ipsum placeholder paragraphs, sentences or words. Processing stays in the browser.
- **Random Picker** (/random-picker): Pick one or more random items from a list. Processing stays in the browser.
- **Random Team Generator** (/random-team-generator): Split a list of names into random, balanced teams. Processing stays in the browser.
- **JWT Decoder** (/jwt-decoder): Decode a JSON Web Token's header and payload without sending it anywhere. Processing stays in the browser.
- **JWT Expiry Inspector** (/jwt-expiry-inspector): Check whether a JWT has expired and when it was issued and becomes valid. Processing stays in the browser.
- **Luhn Card Validator** (/luhn-card-validator): Check card and ID numbers with the Luhn checksum and detect the card brand. Processing stays in the browser.
- **Hash Identifier** (/hash-identifier): Guess which algorithm produced a hash from its length and format. Processing stays in the browser.
- **Homoglyph Detector** (/homoglyph-detector): Find look-alike Unicode characters and mixed scripts used in spoofing. Processing stays in the browser.
- **Text Redactor** (/text-redactor): Redact emails, phone numbers, card numbers, IPs, URLs and custom words. Processing stays in the browser.
- **Security Headers Analyzer** (/security-headers-analyzer): Check pasted HTTP response headers for missing or weak security headers. Processing stays in the browser.
- **Suspicious URL Analyzer** (/suspicious-url-analyzer): Spot phishing warning signs in a URL without opening it. Processing stays in the browser.
- **Email Header Analyzer** (/email-header-analyzer): Read raw email headers: SPF, DKIM, DMARC results and the delivery path. Processing stays in the browser.
- **IBAN Validator** (/iban-validator): Validate IBANs with the country length and mod-97 check digits. Processing stays in the browser.
- **Currency Formatter** (/currency-formatter): Format an amount in any currency across locales. Processing stays in the browser.
- **Amount In Words** (/amount-in-words): Write a money amount in words for cheques and invoices. Processing stays in the browser.
- **Regex Tester** (/regex-tester): Test a regular expression and see every match and capture group. Processing stays in the browser.
- **Regex Match Extractor** (/regex-match-extractor): Extract every regex match or capture group from text. Processing stays in the browser.
- **Regex Splitter** (/regex-splitter): Split text wherever a regular expression matches. Processing stays in the browser.
- **Regex Explainer** (/regex-explainer): Explain a regular expression token by token in plain English. Processing stays in the browser.
- **Regex Pattern Library** (/regex-pattern-library): Browse ready-made regular expressions for emails, URLs, dates, IPs and more. Processing stays in the browser.
- **User Agent Parser** (/user-agent-parser): Parse a user agent string into browser, OS, device and engine. Processing stays in the browser.
- **Cron Expression Helper** (/cron-expression-helper): Explain a cron expression in plain English and list its next run times. Processing stays in the browser.
- **Semver Calculator** (/semver-calculator): Sort and compare versions and check which satisfy a range like ^1.2.0. Processing stays in the browser.
- **Conventional Commit Builder** (/conventional-commit-builder): Build a Conventional Commits message with type, scope, body and footers. Processing stays in the browser.
- **CSS Specificity Calculator** (/css-specificity-calculator): Calculate and compare the specificity of CSS selectors. Processing stays in the browser.
- **Subnet Calculator** (/subnet-calculator): Calculate network, broadcast, host range and masks for an IPv4 subnet. Processing stays in the browser.
- **Subnet Splitter** (/subnet-splitter): Split an IPv4 network into smaller subnets. Processing stays in the browser.
- **UTM Link Builder** (/utm-link-builder): Build campaign URLs with utm_source, utm_medium and utm_campaign. Processing stays in the browser.
- **AI Token Counter** (/ai-token-counter): Estimate how many LLM tokens a text uses. Processing stays in the browser.
- **Docker Run To Compose** (/docker-run-to-compose): Convert a docker run command to a docker-compose.yml service. Processing stays in the browser.
- **Curl Generator** (/curl-generator): Build a curl command from a method, URL, headers and body. Processing stays in the browser.
- **HTTPie Command Generator** (/httpie-command-generator): Build an HTTPie command from a method, URL, headers and body. Processing stays in the browser.
- **Axios Code Generator** (/axios-code-generator): Generate JavaScript axios request code from a method, URL, headers and body. Processing stays in the browser.
- **HTML Table Generator** (/html-table-generator): Turn CSV or TSV into a clean, accessible HTML table. Processing stays in the browser.
- **CSS Formatter** (/css-formatter): Beautify CSS with consistent indentation and one declaration per line. Processing stays in the browser.
- **SQL Formatter** (/sql-formatter): Format SQL with keywords on new lines and consistent indentation. Processing stays in the browser.
- **Redirect Rule Generator** (/redirect-rule-generator): Generate redirect rules for Nginx, Apache, Netlify, Vercel, Next.js and Cloudflare. Processing stays in the browser.
- **README Generator** (/readme-generator): Generate a README.md with description, features, install, usage and license. Processing stays in the browser.
- **PX REM EM Converter** (/px-rem-em-converter): Convert between px, rem, em, pt and percent. Processing stays in the browser.
- **Golden Ratio Calculator** (/golden-ratio-calculator): Split a length by the golden ratio (φ ≈ 1.618). Processing stays in the browser.
- **Grid Snap Calculator** (/grid-snap-calculator): Snap a value to the nearest grid step, up or down. Processing stays in the browser.
- **Viewport Unit Calculator** (/viewport-unit-calculator): Convert pixels to vw, vh, vmin and vmax for a viewport size. Processing stays in the browser.
- **Responsive Font Calculator** (/responsive-font-calculator): Create a fluid font size with CSS clamp() between two viewports. Processing stays in the browser.
- **CSS Clamp Generator** (/css-clamp-generator): Generate a CSS clamp() for fluid spacing or sizes between two viewports. Processing stays in the browser.
- **Type Scale Generator** (/type-scale-generator): Generate a modular type scale from a base size and ratio. Processing stays in the browser.
- **Spacing Scale Generator** (/spacing-scale-generator): Generate a consistent spacing scale (linear, doubling or Fibonacci). Processing stays in the browser.
- **Contrast Checker** (/contrast-checker): Check WCAG colour contrast between text and background colours. Processing stays in the browser.
- **Color Converter** (/color-converter): Convert colours between HEX, RGB, HSL, HSV, CMYK and OKLCH. Processing stays in the browser.
- **Color Mixer** (/color-mixer): Mix two colours in any proportion. Processing stays in the browser.
- **Color Temperature Converter** (/color-temperature-converter): Convert a colour temperature in kelvin to an RGB and HEX colour. Processing stays in the browser.
- **Palette Generator** (/palette-generator): Generate complementary, analogous, triadic and tonal palettes from one colour. Processing stays in the browser.
- **Statistics Calculator** (/statistics-calculator): Calculate mean, median, mode, standard deviation, quartiles and more. Processing stays in the browser.
- **Percentile Calculator** (/percentile-calculator): Find percentiles of a data set or the percentile rank of a value. Processing stays in the browser.
- **Linear Regression Calculator** (/linear-regression-calculator): Fit a least-squares line to x, y data and get the equation and R². Processing stays in the browser.
- **Normal Distribution Calculator** (/normal-distribution-calculator): Find z-scores and probabilities for a normal distribution. Processing stays in the browser.
- **GPA Calculator** (/gpa-calculator): Calculate your GPA from letter grades and credit hours. Processing stays in the browser.
- **CSV Validator** (/csv-validator): Check CSV for broken quotes, ragged rows and bad headers. Processing stays in the browser.
- **CSV Pivot Table** (/csv-pivot-table): Summarise CSV data with a pivot table (sum, count, average, min, max). Processing stays in the browser.
- **Mock JSON Generator** (/mock-json-generator): Generate realistic fake JSON records from a simple schema. Processing stays in the browser.
- **Mock CSV Generator** (/mock-csv-generator): Generate realistic fake CSV rows from a simple schema. Processing stays in the browser.
- **Mock Data Generator** (/mock-data-generator): Generate fake test data as JSON, CSV, NDJSON or SQL. Processing stays in the browser.
- **SQL Insert Generator** (/sql-insert-generator): Generate SQL INSERT statements from CSV, TSV, JSON or a Markdown table. Processing stays in the browser.
- **Table Format Converter** (/table-format-converter): Convert tables between CSV, TSV, JSON, Markdown, HTML and ASCII. Processing stays in the browser.
- **HTML Table To CSV** (/html-table-to-csv): Extract tables from HTML and convert them to CSV. Processing stays in the browser.
- **Weeks In A Year** (/weeks-in-a-year): Find how many ISO weeks, days and weekdays a year has. Processing stays in the browser.
- **Todays Date** (/todays-date): See today's date in several formats, with day of year and week number. Processing stays in the browser.
- **Working Days Calculator** (/working-days-calculator): Count working days between two dates, excluding weekends and holidays. Processing stays in the browser.
- **Due Date Calculator** (/due-date-calculator): Estimate a pregnancy due date from the last period and cycle length. Processing stays in the browser.
- **Shoe Size Converter** (/shoe-size-converter): Convert shoe sizes between US, UK, EU and centimetres. Processing stays in the browser.
- **Resistor Color Code** (/resistor-color-code): Find a resistor's value and tolerance from its colour bands. Processing stays in the browser.
- **Relative Time Calculator** (/relative-time-calculator): Show how long ago or how far away a date is, like '3 days ago'. Processing stays in the browser.
- **Calorie Calculator** (/calorie-calculator): Estimate daily calorie needs (BMR and TDEE) for maintenance, loss or gain. Processing stays in the browser.
- **Body Fat Calculator** (/body-fat-calculator): Estimate body fat percentage with the U.S. Navy tape method. Processing stays in the browser.
- **Shape Area Volume** (/shape-area-volume): Calculate area, perimeter, volume and surface area of common shapes. Processing stays in the browser.
- **Date Format Converter** (/date-format-converter): Convert a date into ISO 8601, US, European, Unix, Excel and other formats. Processing stays in the browser.
- **Time Zone Converter** (/time-zone-converter): Convert a time between any two time zones, with daylight saving handled. Processing stays in the browser.
- **PST To CST** (/pst-to-cst): Convert Pacific Time (PST/PDT) to Central Time (CST/CDT). Processing stays in the browser.
- **EST To UTC** (/est-to-utc): Convert Eastern Time (EST/EDT) to UTC. Processing stays in the browser.
- **Scientific Calculator** (/scientific-calculator): Evaluate expressions with trig, logs, powers, roots, factorials and constants. Processing stays in the browser.
- **Basic Calculator** (/basic-calculator): A simple calculator for everyday arithmetic, one expression per line. Processing stays in the browser.
- **Transliterator** (/transliterator): Transliterate Cyrillic and Greek text to Latin letters. Processing stays in the browser.
- **Ratio Calculator** (/ratio-calculator): Simplify ratios, scale them and split an amount in a given ratio. Processing stays in the browser.
- **Proportion Calculator** (/proportion-calculator): Solve A/B = C/D for the missing value. Processing stays in the browser.
- **Prime Checker** (/prime-checker): Check whether a number is prime and see its prime factors. Processing stays in the browser.
- **Linear Equation Solver** (/linear-equation-solver): Solve linear equations in one variable, like 3x + 5 = 20. Processing stays in the browser.
- **SWOT Analysis** (/swot-analysis): Build a SWOT analysis with TOWS strategy prompts, ready to copy as Markdown. Processing stays in the browser.
- **Privacy Policy Generator** (/privacy-policy-generator): Generate a starter privacy policy for a website or app. Processing stays in the browser.
- **NDA Generator** (/nda-generator): Generate a mutual or one-way non-disclosure agreement draft. Processing stays in the browser.
- **Short Video Safe Zones** (/short-video-safe-zones): Find the safe area for text and faces in TikTok, Reels and Shorts videos. Processing stays in the browser.
- **Box Shadow Generator** (/box-shadow-generator): Design CSS box shadows with a live preview. Processing stays in the browser.
- **Text Shadow Generator** (/text-shadow-generator): Create CSS text shadows with a live preview. Processing stays in the browser.
- **Border Radius Generator** (/border-radius-generator): Set each corner's radius and copy the CSS border-radius. Processing stays in the browser.
- **Dashed Border Generator** (/dashed-border-generator): Create dashed borders with custom dash length, gap and corner radius. Processing stays in the browser.
- **CSS Triangle Generator** (/css-triangle-generator): Make pure-CSS triangles pointing in any direction. Processing stays in the browser.
- **CSS Gradient Generator** (/css-gradient-generator): Build linear, radial and conic CSS gradients with up to four colours. Processing stays in the browser.
- **Gradient Text Generator** (/gradient-text-generator): Fill text with a CSS gradient using background-clip. Processing stays in the browser.
- **Mesh Gradient Generator** (/mesh-gradient-generator): Create soft mesh gradients from layered radial gradients. Processing stays in the browser.
- **CSS Pattern Generator** (/css-pattern-generator): Generate dot, grid, stripe, checkerboard and zigzag CSS background patterns. Processing stays in the browser.
- **CSS Noise Generator** (/css-noise-generator): Add a film-grain noise texture to any background with CSS. Processing stays in the browser.
- **Noise Texture Generator** (/noise-texture-generator): Generate tileable SVG noise textures for backgrounds. Processing stays in the browser.
- **Background Generator** (/background-generator): Generate aurora, sunset, spotlight and wave CSS backgrounds. Processing stays in the browser.
- **Glassmorphism Generator** (/glassmorphism-generator): Create frosted-glass CSS cards with backdrop blur. Processing stays in the browser.
- **Neumorphism Generator** (/neumorphism-generator): Generate soft-UI neumorphic shadows for flat, concave, convex and pressed shapes. Processing stays in the browser.
- **Neo Brutalism Generator** (/neo-brutalism-generator): Create bold neo-brutalist boxes and buttons with hard shadows. Processing stays in the browser.
- **CSS Button Generator** (/css-button-generator): Design CSS buttons with hover and focus styles. Processing stays in the browser.
- **Scrollbar Styler** (/scrollbar-styler): Style scrollbars with CSS for Chrome, Edge, Safari and Firefox. Processing stays in the browser.
- **Clip Path Maker** (/clip-path-maker): Clip elements into triangles, stars, hexagons and custom polygons. Processing stays in the browser.
- **CSS Loader Generator** (/css-loader-generator): Create pure-CSS loading spinners, dots, bars and pulses. Processing stays in the browser.
- **CSS Keyframes Generator** (/css-keyframes-generator): Generate CSS @keyframes animations like fade, slide, bounce and shake. Processing stays in the browser.
- **Cubic Bezier Editor** (/cubic-bezier-editor): Design custom CSS easing curves with cubic-bezier(). Processing stays in the browser.
- **CSS Grid Generator** (/css-grid-generator): Generate CSS grid layouts with columns, rows and gaps. Processing stays in the browser.
- **Flexbox Playground** (/flexbox-playground): Experiment with flexbox direction, wrap, justify, align and gap. Processing stays in the browser.
- **SVG Blob Generator** (/svg-blob-generator): Generate random organic SVG blob shapes. Processing stays in the browser.
- **CSS Blob Generator** (/css-blob-generator): Make organic blob shapes with pure CSS border-radius. Processing stays in the browser.
- **SVG Wave Generator** (/svg-wave-generator): Generate layered SVG wave dividers for page sections. Processing stays in the browser.
- **Pattern Generator** (/pattern-generator): Create seamless SVG patterns of circles, squares, lines and waves. Processing stays in the browser.
- **CSS Filter From Color** (/css-filter-from-color): Find the CSS filter that turns a black icon into any colour. Processing stays in the browser.
- **Dark Mode Palette Generator** (/dark-mode-palette-generator): Generate light and dark theme CSS variables from a brand colour. Processing stays in the browser.
- **WAV To MP3** (/wav-to-mp3): Convert WAV audio to MP3 in your browser. Files stay on this device. Processing stays in the browser.
- **OGG To MP3** (/ogg-to-mp3): Convert OGG and Opus audio to MP3 in your browser. Files stay on this device. Processing stays in the browser.
- **M4A To MP3** (/m4a-to-mp3): Convert M4A and AAC audio to MP3 in your browser. Files stay on this device. Processing stays in the browser.
- **MP3 To WAV** (/mp3-to-wav): Convert MP3 audio to uncompressed WAV in your browser. Files stay on this device. Processing stays in the browser.
- **MP4 To WebM** (/mp4-to-webm): Convert MP4 video to WebM in your browser. Files stay on this device. Processing stays in the browser.
- **MOV To MP4** (/mov-to-mp4): Convert MOV video to MP4 in your browser. Files stay on this device. Processing stays in the browser.
- **WebM To MP4** (/webm-to-mp4): Convert WebM video to MP4 in your browser. Files stay on this device. Processing stays in the browser.
- **Text Diff** (/text-diff): Compare two texts line by line and see what was added or removed. Processing stays in the browser.
- **Diff Checker** (/diff-checker): Find the differences between two pieces of text or code. Processing stays in the browser.
- **JSON Diff** (/json-diff): Compare two JSON documents and list added, removed and changed values by path. Processing stays in the browser.
- **CSV Diff** (/csv-diff): Compare two CSV files row by row or by a key column. Processing stays in the browser.
- **Markdown Diff** (/markdown-diff): Compare two Markdown documents and see the changed lines and words. Processing stays in the browser.
- **CSV Join** (/csv-join): Join two CSV files on a shared column (inner, left, right or full join). Processing stays in the browser.
- **Mail Merge** (/mail-merge): Fill a text template with each row of CSV data. Processing stays in the browser.
- **PST Time Now** (/pst-time-now): See the current time in Pacific Time (PST/PDT), live. Processing stays in the browser.
- **EST Time Now** (/est-time-now): See the current time in Eastern Time (EST/EDT), live. Processing stays in the browser.
- **CST Time Now** (/cst-time-now): See the current time in Central Time (CST/CDT), live. Processing stays in the browser.
- **World Clock** (/world-clock): Live clocks for cities around the world; add any time zone. Processing stays in the browser.
- **Countdown Timer** (/countdown-timer): A simple countdown timer with pause, resume and an alarm beep. Processing stays in the browser.
- **Event Countdown** (/event-countdown): Count down the days, hours, minutes and seconds to any event. Processing stays in the browser.
- **Pomodoro Timer** (/pomodoro-timer): A pomodoro focus timer with short and long breaks. Processing stays in the browser.
- **Encrypt Text** (/encrypt-text): Encrypt text with a passphrase using AES-256-GCM, entirely in your browser. Processing stays in the browser.
- **Decrypt Text** (/decrypt-text): Decrypt text that was encrypted with the Encrypt Text tool. Processing stays in the browser.
- **JWT Generator** (/jwt-generator): Create and sign HS256, HS384 or HS512 JSON Web Tokens. Processing stays in the browser.
- **Key Pair Generator** (/key-pair-generator): Generate RSA, ECDSA or Ed25519 key pairs as PEM or JWK. Processing stays in the browser.
- **RSA Key Generator** (/rsa-key-generator): Generate RSA public/private key pairs (2048, 3072 or 4096-bit) in PEM. Processing stays in the browser.
- **SSH Key Fingerprint** (/ssh-key-fingerprint): Get the SHA256 fingerprint of SSH public keys. Processing stays in the browser.
- **PEM DER Converter** (/pem-der-converter): Convert between PEM and DER (Base64 or hex) for certificates and keys. Processing stays in the browser.
- **JWK PEM Converter** (/jwk-pem-converter): Convert keys between JWK and PEM (RSA, EC and Ed25519). Processing stays in the browser.
- **Encrypted Share Link** (/encrypted-share-link): Create a link that carries an encrypted message only the passphrase can open. Processing stays in the browser.
- **CSP Generator** (/csp-generator): Build a Content-Security-Policy header with safe defaults. Processing stays in the browser.
- **JSON5 To JSON** (/json5-to-json): Convert JSON5 (comments, trailing commas, single quotes) to strict JSON. Processing stays in the browser.
- **YAML JSON Converter** (/yaml-json-converter): Convert YAML to JSON and JSON to YAML. Processing stays in the browser.
- **TOML JSON Converter** (/toml-json-converter): Convert TOML to JSON and JSON to TOML. Processing stays in the browser.
- **JSONPath Tester** (/jsonpath-tester): Test JSONPath expressions against your JSON. Processing stays in the browser.
- **XML To JSON** (/xml-to-json): Convert XML to JSON with attributes and repeated elements handled. Processing stays in the browser.
- **XML Validator** (/xml-validator): Check that XML is well-formed and find the line and column of errors. Processing stays in the browser.
- **XPath Tester** (/xpath-tester): Test XPath expressions against XML. Processing stays in the browser.
- **Markdown To HTML** (/markdown-to-html): Convert Markdown to clean HTML. Processing stays in the browser.
- **Markdown Formatter** (/markdown-formatter): Tidy Markdown: consistent list markers, heading spacing and numbering. Processing stays in the browser.
- **Markdown Editor** (/markdown-editor): Write Markdown with a live preview. Your draft is saved in this browser only. Processing stays in the browser.
- **Timestamp Converter** (/timestamp-converter): Convert Unix timestamps to readable dates and dates to timestamps. Processing stays in the browser.
- **Resolution Calculator** (/resolution-calculator): Calculate aspect ratio, megapixels and pixel density for a screen resolution. Processing stays in the browser.
- **Matrix Calculator** (/matrix-calculator): Add, subtract, multiply, transpose and invert matrices and find determinants. Processing stays in the browser.
- **Printable Calendar** (/printable-calendar): Generate a printable monthly or yearly calendar. Processing stays in the browser.
- **Scientific Calculator Pro** (/scientific-calculator-pro): A scientific calculator with variables, constants and multi-line worksheets. Processing stays in the browser.
- **Cash Flow Forecast** (/cash-flow-forecast): Forecast monthly cash flow and runway from income, expenses and growth. Processing stays in the browser.
- **Business Model Canvas** (/business-model-canvas): Fill in the nine blocks of a Business Model Canvas and export it as Markdown. Processing stays in the browser.
- **Email Signature Generator** (/email-signature-generator): Create a clean HTML email signature for Gmail, Outlook and Apple Mail. Processing stays in the browser.
- **Browser Info** (/browser-info): See your browser, screen, preferences and supported features. Nothing is sent anywhere. Processing stays in the browser.
- **Keyboard Event Inspector** (/keyboard-event-inspector): Press any key to see its key, code, keyCode, location and modifiers. Processing stays in the browser.
- **CSV Splitter** (/csv-splitter): Split a large CSV into smaller files by rows or number of parts. Processing stays in the browser.
- **WebP To PNG** (/webp-to-png): Convert WebP images to PNG in your browser. Files stay on this device. Processing stays in the browser.
- **WebP To JPG** (/webp-to-jpg): Convert WebP images to JPG in your browser. Files stay on this device. Processing stays in the browser.
- **PNG To WebP** (/png-to-webp): Convert PNG images to WebP in your browser. Files stay on this device. Processing stays in the browser.
- **PNG To JPG** (/png-to-jpg): Convert PNG images to JPG in your browser. Files stay on this device. Processing stays in the browser.
- **JPG To WebP** (/jpg-to-webp): Convert JPG images to WebP in your browser. Files stay on this device. Processing stays in the browser.
- **JPG To PNG** (/jpg-to-png): Convert JPG images to PNG in your browser. Files stay on this device. Processing stays in the browser.
- **BMP To PNG** (/bmp-to-png): Convert BMP images to PNG in your browser. Files stay on this device. Processing stays in the browser.
- **GIF To PNG** (/gif-to-png): Convert GIF images to PNG in your browser. Files stay on this device. Processing stays in the browser.
- **GIF To JPG** (/gif-to-jpg): Convert GIF images to JPG in your browser. Files stay on this device. Processing stays in the browser.
- **AVIF To PNG** (/avif-to-png): Convert AVIF images to PNG in your browser. Files stay on this device. Processing stays in the browser.
- **AVIF To JPG** (/avif-to-jpg): Convert AVIF images to JPG in your browser. Files stay on this device. Processing stays in the browser.
- **Image Converter** (/image-converter): Convert images between PNG, JPG and WebP in your browser. Processing stays in the browser.
- **Grayscale Image** (/grayscale-image): Turn photos black and white with adjustable intensity. Processing stays in the browser.
- **Sepia Filter** (/sepia-filter): Give photos a warm, antique sepia tone. Processing stays in the browser.
- **Invert Colors** (/invert-colors): Invert the colours of an image to make a negative. Processing stays in the browser.
- **Solarize Image** (/solarize-image): Apply a solarize effect that inverts bright tones. Processing stays in the browser.
- **Posterize Image** (/posterize-image): Reduce an image to a few colour levels for a poster look. Processing stays in the browser.
- **Threshold Image** (/threshold-image): Convert an image to pure black and white at a brightness threshold. Processing stays in the browser.
- **Gamma Correction** (/gamma-correction): Brighten or darken midtones with gamma correction. Processing stays in the browser.
- **Hue Shift** (/hue-shift): Rotate the colours of an image around the colour wheel. Processing stays in the browser.
- **Colorize Image** (/colorize-image): Tint an image with any colour. Processing stays in the browser.
- **Duotone Effect** (/duotone-effect): Map an image to two colours for a bold duotone look. Processing stays in the browser.
- **Vignette Effect** (/vignette-effect): Darken the edges of a photo with a vignette. Processing stays in the browser.
- **Film Grain** (/film-grain): Add natural film grain noise to a photo. Processing stays in the browser.
- **Blur Image** (/blur-image): Blur an image with an adjustable radius. Processing stays in the browser.
- **Sharpen Image** (/sharpen-image): Sharpen blurry photos with an unsharp mask. Processing stays in the browser.
- **Emboss Effect** (/emboss-effect): Give an image a raised, embossed look. Processing stays in the browser.
- **Edge Detection** (/edge-detection): Find edges in an image with the Sobel operator. Processing stays in the browser.
- **Pixel Art Effect** (/pixel-art-effect): Turn a photo into retro pixel art. Processing stays in the browser.
- **Photo To Sketch** (/photo-to-sketch): Turn a photo into a pencil sketch. Processing stays in the browser.
- **Image Dithering** (/image-dithering): Dither images to a few colours with Floyd-Steinberg error diffusion. Processing stays in the browser.
- **Image Filters** (/image-filters): Apply photo filter presets like vintage, warm, cool, noir and vivid. Processing stays in the browser.
- **Make Image Square** (/make-image-square): Make any image square by padding or cropping. Processing stays in the browser.
- **Rounded Corners** (/rounded-corners): Round the corners of an image with a transparent background. Processing stays in the browser.
- **Image Rotator** (/image-rotator): Rotate images by 90, 180 or 270 degrees. Processing stays in the browser.
- **Image Flipper** (/image-flipper): Flip images horizontally or vertically. Processing stays in the browser.
- **Remove White Background** (/remove-white-background): Make the white background of an image transparent. Processing stays in the browser.
- **Remove Solid Background** (/remove-solid-background): Remove a solid-colour background from an image. Processing stays in the browser.
- **Replace Color** (/replace-color): Replace one colour in an image with another. Processing stays in the browser.
- **Image To Base64** (/image-to-base64): Convert an image to a Base64 data URL, CSS, HTML or Markdown snippet. Processing stays in the browser.
- **Image Dimensions** (/image-dimensions): Check an image's width, height, aspect ratio, megapixels and file size. Processing stays in the browser.
- **Image Histogram** (/image-histogram): See the brightness and RGB histograms of an image and check its exposure. Processing stays in the browser.
- **Image To ASCII** (/image-to-ascii): Convert a picture into ASCII art text. Processing stays in the browser.
- **Reverse Audio** (/reverse-audio): Play any audio file backwards. Processing stays in the browser.
- **Normalize Audio** (/normalize-audio): Raise or lower audio so its loudest peak hits a target level. Processing stays in the browser.
- **Audio Volume** (/audio-volume): Make audio louder or quieter by a set number of decibels. Processing stays in the browser.
- **Volume Booster** (/volume-booster): Boost quiet audio without harsh clipping. Processing stays in the browser.
- **Audio Fade** (/audio-fade): Add fade-in and fade-out to the start and end of audio. Processing stays in the browser.
- **Audio Trimmer** (/audio-trimmer): Cut audio to a start and end time. Processing stays in the browser.
- **Ringtone Maker** (/ringtone-maker): Cut a 30-second ringtone from any song with a fade-out. Processing stays in the browser.
- **Remove Silence** (/remove-silence): Cut silent gaps out of recordings, podcasts and voice notes. Processing stays in the browser.
- **Audio Speed Changer** (/audio-speed-changer): Speed up or slow down audio (pitch changes with speed). Processing stays in the browser.
- **Slowed Reverb Maker** (/slowed-reverb-maker): Make slowed + reverb versions of songs. Processing stays in the browser.
- **Nightcore Maker** (/nightcore-maker): Make nightcore versions: faster and higher-pitched. Processing stays in the browser.
- **8D Audio Converter** (/8d-audio-converter): Turn songs into 8D audio that circles around your head. Processing stays in the browser.
- **Audio Equalizer** (/audio-equalizer): Boost or cut bass, mids and treble. Processing stays in the browser.
- **Vocal Remover** (/vocal-remover): Remove centre-panned vocals to make a karaoke track. Processing stays in the browser.
- **Voice Changer** (/voice-changer): Change your voice: chipmunk, deep, robot, telephone, echo or cave. Processing stays in the browser.
- **Audio To WAV** (/audio-to-wav): Convert MP3, M4A, OGG, FLAC and other audio to WAV. Processing stays in the browser.
- **Audio To MP3** (/audio-to-mp3): Convert WAV, M4A, OGG, FLAC and other audio to MP3. Processing stays in the browser.
- **FLAC To MP3** (/flac-to-mp3): Convert lossless FLAC files to MP3. Processing stays in the browser.
- **Audio Inspector** (/audio-inspector): See an audio file's duration, sample rate, channels, peak, RMS and loudness. Processing stays in the browser.
- **Loudness Meter** (/loudness-meter): Measure integrated loudness (LUFS) and the gain needed for Spotify, Apple Music and broadcast. Processing stays in the browser.
- **BPM Detector** (/bpm-detector): Detect the tempo (BPM) of a song. Processing stays in the browser.
- **Tone Generator** (/tone-generator): Generate sine, square, sawtooth and triangle tones at any frequency. Processing stays in the browser.
- **Noise Generator** (/noise-generator): Generate white, pink or brown noise for focus, sleep or testing. Processing stays in the browser.
- **Binaural Beats** (/binaural-beats): Generate binaural beats for focus, relaxation or sleep. Processing stays in the browser.
- **Frequency Sweep** (/frequency-sweep): Generate a sine sweep (chirp) to test speakers and hearing. Processing stays in the browser.
- **DTMF Tone Generator** (/dtmf-tone-generator): Generate telephone touch-tone (DTMF) sounds for any number. Processing stays in the browser.
- **Metronome** (/metronome): Generate a metronome click track at any tempo and time signature. Processing stays in the browser.
- **Speaker Test** (/speaker-test): Test your left and right speakers or headphones. Processing stays in the browser.
- **Reverse PDF Pages** (/reverse-pdf-pages): Reverse the page order of a PDF. Processing stays in the browser.
- **Remove PDF Page Ranges** (/remove-pdf-page-ranges): Delete pages or page ranges from a PDF. Processing stays in the browser.
- **Extract Odd Even Pages** (/extract-odd-even-pages): Keep only the odd or the even pages of a PDF. Processing stays in the browser.
- **Reorder PDF Pages** (/reorder-pdf-pages): Rearrange PDF pages into any order. Processing stays in the browser.
- **Resize PDF To A4** (/resize-pdf-to-a4): Fit every page of a PDF onto A4 paper. Processing stays in the browser.
- **Resize PDF To Letter** (/resize-pdf-to-letter): Fit every page of a PDF onto US Letter paper. Processing stays in the browser.
- **Resize PDF Pages** (/resize-pdf-pages): Change the page size of a PDF to A4, Letter, Legal, A3, A5 or Tabloid. Processing stays in the browser.
- **Split PDF By Size** (/split-pdf-by-size): Split a large PDF into files under a size limit, for email attachments. Processing stays in the browser.
- **Split PDF Spreads** (/split-pdf-spreads): Split two-page scanned spreads into single pages. Processing stays in the browser.
- **PDF N-Up** (/pdf-n-up): Print 2, 4, 6 or 9 PDF pages on one sheet. Processing stays in the browser.
- **PDF Booklet** (/pdf-booklet): Arrange a PDF as a printable, foldable booklet. Processing stays in the browser.
- **PDF Bates Numbering** (/pdf-bates-numbering): Add Bates numbers to every page of a PDF for legal documents. Processing stays in the browser.
- **PDF Date Stamp** (/pdf-date-stamp): Stamp a date (and optional label and page numbers) on every PDF page. Processing stays in the browser.
- **Watermark PDF** (/watermark-pdf): Add a diagonal text watermark to every page of a PDF. Processing stays in the browser.
- **Remove PDF Metadata** (/remove-pdf-metadata): Strip the author, title, software and dates from a PDF. Processing stays in the browser.
- **PDF Metadata Editor** (/pdf-metadata-editor): Edit a PDF's title, author, subject, keywords, creator and producer. Processing stays in the browser.
- **PDF Version Checker** (/pdf-version-checker): Check the PDF version, linearization and incremental updates of PDF files. Processing stays in the browser.
- **PDF Form Fields Inspector** (/pdf-form-fields-inspector): List every form field in a PDF with its type, value and options. Processing stays in the browser.
- **PDF Link Extractor** (/pdf-link-extractor): Extract every web link from a PDF. Processing stays in the browser.
- **PDF Annotations Exporter** (/pdf-annotations-exporter): Export comments, highlights and notes from a PDF as text. Processing stays in the browser.
- **PDF Attachment Extractor** (/pdf-attachment-extractor): Extract files embedded inside a PDF. Processing stays in the browser.
- **PDF Size Analyzer** (/pdf-size-analyzer): See what makes a PDF large: images, fonts or page content. Processing stays in the browser.
- **PDF Font Inspector** (/pdf-font-inspector): List the fonts in a PDF and whether they are embedded. Processing stays in the browser.
- **PDF Color Space Inspector** (/pdf-color-space-inspector): Check whether a PDF uses RGB, CMYK, grayscale or spot colours. Processing stays in the browser.
- **PDF Structure Inspector** (/pdf-structure-inspector): Inspect a PDF's pages, sizes, objects, forms, bookmarks, tags and metadata. Processing stays in the browser.
- **PDF Accessibility Checker** (/pdf-accessibility-checker): Check a PDF for common accessibility problems. Processing stays in the browser.
- **PDF Word Counter** (/pdf-word-counter): Count the words, characters and pages in PDF files. Processing stays in the browser.
- **Search Multiple PDFs** (/search-multiple-pdfs): Search for a word or phrase across many PDF files at once. Processing stays in the browser.
- **Remove Blank PDF Pages** (/remove-blank-pdf-pages): Find and delete blank pages from a PDF. Processing stays in the browser.
- **PNG To PDF** (/png-to-pdf): Combine PNG images into a PDF. Processing stays in the browser.
- **JPG To PDF** (/jpg-to-pdf): Combine JPG photos into a PDF. Processing stays in the browser.
- **CSV To PDF** (/csv-to-pdf): Turn a CSV spreadsheet into a printable PDF table. Processing stays in the browser.
- **Text To PDF** (/text-to-pdf): Convert a plain-text file to a PDF. Processing stays in the browser.
- **Markdown To PDF** (/markdown-to-pdf): Convert a Markdown file to a clean, readable PDF. Processing stays in the browser.
- **Auto White Balance** (/auto-white-balance): Remove colour casts from photos automatically. Processing stays in the browser.
- **Levels And Curves Editor** (/levels-curves-editor): Set black point, white point, gamma and output range. Processing stays in the browser.
- **LUT Color Grading** (/lut-color-grading): Apply film-style colour grades to photos. Processing stays in the browser.
- **Image Denoise** (/image-denoise): Reduce noise and speckles with a median filter. Processing stays in the browser.
- **Chroma Key Remover** (/chroma-key-remover): Remove green-screen or blue-screen backgrounds. Processing stays in the browser.
- **Image Effects** (/image-effects): Apply one-click effects like sketch, pixel art and vintage. Processing stays in the browser.
- **Circle Crop** (/circle-crop): Crop an image into a circle with a transparent background. Processing stays in the browser.
- **Image Border Frame** (/image-border-frame): Add a coloured border or frame around an image. Processing stays in the browser.
- **Polaroid Frame Maker** (/polaroid-frame-maker): Put a photo in an instant-film style frame. Processing stays in the browser.
- **Image Resizer** (/image-resizer): Resize images by percentage, maximum side or exact size. Processing stays in the browser.
- **Image Compressor** (/image-compressor): Compress JPG, PNG and WebP images by re-encoding them with a lower quality. Processing stays in the browser.
- **Web Image Optimizer** (/web-image-optimizer): Resize and compress images for the web in one step. Processing stays in the browser.
- **Strip Image Metadata** (/strip-image-metadata): Remove EXIF, GPS and other metadata from photos. Processing stays in the browser.
- **EXIF Remover** (/exif-remover): Delete EXIF data, including GPS location, from photos. Processing stays in the browser.
- **Dominant Color Extractor** (/dominant-color-extractor): Find the main colours in an image with their share of pixels. Processing stays in the browser.
- **Palette From Image** (/palette-from-image): Generate a colour palette from a photo as CSS, JSON or Tailwind. Processing stays in the browser.
- **Image Metadata Viewer** (/image-metadata-viewer): View EXIF, GPS and text metadata inside JPG, PNG and WebP files. Processing stays in the browser.
- **EXIF Viewer** (/exif-viewer): Read camera, lens, exposure and GPS EXIF data from photos. Processing stays in the browser.
- **Image Cropper** (/image-cropper): Crop images to an exact aspect ratio such as 1:1, 16:9 or 4:5. Processing stays in the browser.
- **Add Background To Image** (/add-background-to-image): Fill transparent areas of a PNG with a solid colour. Processing stays in the browser.
- **Mac Window Frame** (/mac-window-frame): Wrap screenshots in a macOS-style window with traffic-light buttons. Processing stays in the browser.
- **Windows Window Frame** (/windows-window-frame): Wrap screenshots in a Windows-style window with minimise, maximise and close buttons. Processing stays in the browser.
- **Browser Mockup** (/browser-mockup): Put a screenshot inside a browser window with an address bar. Processing stays in the browser.
- **Phone Mockup** (/phone-mockup): Place a screenshot inside a phone or tablet frame. Processing stays in the browser.
- **Laptop Mockup** (/laptop-mockup): Place a screenshot on a laptop screen. Processing stays in the browser.
- **Split Image In Half** (/split-image-in-half): Cut an image into left and right or top and bottom halves. Processing stays in the browser.
- **Social Image Resizer** (/social-image-resizer): Resize images to exact Instagram, Facebook, X, LinkedIn, YouTube and Pinterest sizes. Processing stays in the browser.
- **Profile Picture Maker** (/profile-picture-maker): Make round or square profile pictures with an optional coloured ring. Processing stays in the browser.
- **Color Blindness Simulator** (/color-blindness-simulator): See how an image looks with protanopia, deuteranopia, tritanopia or achromatopsia. Processing stays in the browser.
- **PNG To ICO** (/png-to-ico): Convert PNG images to Windows ICO icons with several sizes. Processing stays in the browser.
- **Image To ICO** (/image-to-ico): Convert JPG, PNG or WebP images to ICO icon files. Processing stays in the browser.
- **Favicon Generator** (/favicon-generator): Make a favicon.ico with 16, 32 and 48 pixel sizes from any image. Processing stays in the browser.
- **BCRYPT Generator** (/bcrypt-generator): Hash passwords with bcrypt or check a password against a bcrypt hash. Processing stays in the browser.
- **ARGON2 Hash** (/argon2-hash): Hash passwords with Argon2id, Argon2i or Argon2d, or verify an Argon2 hash. Processing stays in the browser.
- **SSH Key Generator** (/ssh-key-generator): Generate Ed25519 or RSA SSH key pairs in your browser. Processing stays in the browser.
- **Csr Generator** (/csr-generator): Create a certificate signing request and private key for TLS certificates. Processing stays in the browser.
- **Certificate Decoder** (/certificate-decoder): Decode PEM certificates and CSRs: subject, issuer, dates, SANs and fingerprints. Processing stays in the browser.
- **Crypto Recipe Workbench** (/crypto-recipe-workbench): Chain encode, decode, hash and XOR steps, one per line, like a recipe. Processing stays in the browser.
- **Curl Converter** (/curl-converter): Convert cURL commands to fetch, axios, Python requests, Go or PHP. Processing stays in the browser.
- **Typescript To Javascript** (/typescript-to-javascript): Strip TypeScript types and get plain JavaScript. Processing stays in the browser.
- **Javascript Minifier** (/javascript-minifier): Remove whitespace and comments from JavaScript. Processing stays in the browser.
- **Javascript Formatter** (/javascript-formatter): Format JavaScript and TypeScript with Prettier. Processing stays in the browser.
- **ASCII Art Banner** (/ascii-art-banner): Turn text into large ASCII art banners. Processing stays in the browser.
- **Color Gamut Checker** (/color-gamut-checker): Check whether colours fit in sRGB, Display P3 and Rec. 2020. Processing stays in the browser.
- **RSS Feed Viewer** (/rss-feed-viewer): Read RSS and Atom feeds as a clean list of titles, dates and links. Processing stays in the browser.
- **SVG Optimizer** (/svg-optimizer): Shrink SVG files by removing editor metadata, comments and extra precision. Processing stays in the browser.
- **SVG Inspector** (/svg-inspector): Inspect SVG size, viewBox, elements, colours and security risks. Processing stays in the browser.
- **SVG Path Editor** (/svg-path-editor): Scale, move and round SVG path data and get its bounds. Processing stays in the browser.
- **SVG Sprite Builder** (/svg-sprite-builder): Combine SVG icons into one sprite with <symbol> elements. Processing stays in the browser.
- **SVG To PNG** (/svg-to-png): Convert SVG to PNG at any scale. Processing stays in the browser.
- **SVG To React Component** (/svg-to-react-component): Convert an SVG file into a React component in TypeScript or JavaScript. Processing stays in the browser.
- **SVG To JPG** (/svg-to-jpg): Convert SVG to JPG with a background colour. Processing stays in the browser.
- **SVG To WEBP** (/svg-to-webp): Convert SVG to WebP images. Processing stays in the browser.
- **File Checksum** (/file-checksum): Compute CRC32, SHA-1, SHA-256, SHA-384 and SHA-512 checksums of files. Processing stays in the browser.
- **EPUB To Text** (/epub-to-text): Extract the text of an EPUB e-book in reading order. Processing stays in the browser.
- **Office Metadata Remover** (/office-metadata-remover): Remove author, company and revision metadata from DOCX, XLSX and PPTX files. Processing stays in the browser.
- **GPX KML GEOJSON Converter** (/gpx-kml-geojson-converter): Convert GPS tracks between GPX, KML and GeoJSON. Processing stays in the browser.
- **GEOJSON Viewer** (/geojson-viewer): Summarise GeoJSON, GPX or KML files and preview them as an SVG map. Processing stays in the browser.
- **Audio Tempo Changer** (/audio-tempo-changer): Speed up or slow down audio without changing its pitch. Processing stays in the browser.
- **Audio Pitch Shifter** (/audio-pitch-shifter): Raise or lower the pitch of audio while keeping its length. Processing stays in the browser.
- **Audio Joiner** (/audio-joiner): Join several audio files into one track, with an optional gap or crossfade. Processing stays in the browser.
- **Audio Mixer** (/audio-mixer): Mix several audio tracks into one, with a volume for each. Processing stays in the browser.
- **Audio Waveform Image** (/audio-waveform-image): Turn an audio file into a waveform PNG image. Processing stays in the browser.
- **Audio Spectrogram** (/audio-spectrogram): Render a spectrogram image showing frequencies over time. Processing stays in the browser.
- **Audio To OPUS** (/audio-to-opus): Convert audio to small, high-quality Opus files. Processing stays in the browser.
- **Audio Tag Editor** (/audio-tag-editor): Edit MP3 ID3 tags: title, artist, album, year, track, genre and cover art. Processing stays in the browser.
- **Trim Video** (/trim-video): Cut a video to a start and end time. Processing stays in the browser.
- **Crop Video** (/crop-video): Crop a video to 16:9, 9:16, 1:1, 4:5 or custom edges. Processing stays in the browser.
- **Rotate Flip Video** (/rotate-flip-video): Rotate a video 90°, 180° or 270°, or mirror it. Processing stays in the browser.
- **Resize Video** (/resize-video): Scale videos down to 1080p, 720p, 480p or 360p. Processing stays in the browser.
- **Mute Video** (/mute-video): Remove the sound from a video. Processing stays in the browser.
- **Video Volume Booster** (/video-volume-booster): Make a quiet video louder, or turn it down. Processing stays in the browser.
- **Video Speed Changer** (/video-speed-changer): Speed up or slow down a video from 0.25× to 4×. Processing stays in the browser.
- **Video Looper** (/video-looper): Repeat a video or a section of it several times. Processing stays in the browser.
- **Add Text To Video** (/add-text-to-video): Burn a caption or title into a video. Processing stays in the browser.
- **Compress Video** (/compress-video): Make video files smaller by lowering the resolution and bitrate. Processing stays in the browser.
- **Video Merger** (/video-merger): Join several videos into one file. Processing stays in the browser.
- **Images To Video** (/images-to-video): Turn photos into a slideshow video with fades and music. Processing stays in the browser.
- **Audiogram Video Maker** (/audiogram-video-maker): Turn audio into a video with animated level bars for social media. Processing stays in the browser.
- **Video Frame Extractor** (/video-frame-extractor): Save frames from a video as PNG or JPG images. Processing stays in the browser.
- **Video Thumbnail Grid** (/video-thumbnail-grid): Make a contact-sheet image of evenly spaced video frames. Processing stays in the browser.
- **Video Metadata** (/video-metadata): Show duration, resolution, bitrate, container and codecs of a video file. Processing stays in the browser.
- **Images To GIF** (/images-to-gif): Turn a set of images into an animated GIF. Processing stays in the browser.
- **GIF Maker** (/gif-maker): Make animated GIFs from photos or screenshots. Processing stays in the browser.
- **JPG To GIF** (/jpg-to-gif): Convert JPG photos to GIF images. Processing stays in the browser.
- **PNG To GIF** (/png-to-gif): Convert PNG images to GIF. Processing stays in the browser.
- **GIF Frame Extractor** (/gif-frame-extractor): Split an animated GIF into PNG frames. Processing stays in the browser.
- **GIF Speed Changer** (/gif-speed-changer): Speed up or slow down an animated GIF without losing quality. Processing stays in the browser.
- **GIF Resizer Optimizer** (/gif-resizer-optimizer): Resize animated GIFs and shrink them by reducing colours or frames. Processing stays in the browser.
- **Add Text To GIF** (/add-text-to-gif): Add a meme-style caption to every frame of a GIF. Processing stays in the browser.
- **Extract Audio From Video** (/extract-audio-from-video): Pull the soundtrack out of a video as an MP3 file. Processing stays in the browser.
- **Stitch Screenshots Vertical** (/stitch-screenshots-vertical): Join screenshots top to bottom into one tall image. Processing stays in the browser.
- **Stitch Images Horizontal** (/stitch-images-horizontal): Join images side by side into one wide image. Processing stays in the browser.
- **Photo Collage Maker** (/photo-collage-maker): Arrange photos in a grid collage. Processing stays in the browser.
- **Contact Sheet** (/contact-sheet): Make a contact sheet of many images with their file names. Processing stays in the browser.
- **Image Splitter** (/image-splitter): Split an image into a grid of tiles, for example for Instagram grids. Processing stays in the browser.
- **Poster Splitter** (/poster-splitter): Split a large image into printable pages with an overlap for gluing. Processing stays in the browser.
- **Batch Image Resizer** (/batch-image-resizer): Resize many images at once by size or percentage. Processing stays in the browser.
- **Batch Image Converter** (/batch-image-converter): Convert many images to PNG, JPG or WebP at once. Processing stays in the browser.
- **Batch Image Compressor** (/batch-image-compressor): Compress many images at once. Processing stays in the browser.
- **Batch Image Rotate** (/batch-image-rotate): Rotate or flip many images at once. Processing stays in the browser.
- **Batch Crop To Ratio** (/batch-crop-to-ratio): Crop many images to the same aspect ratio. Processing stays in the browser.
- **Batch Image Transform** (/batch-image-transform): Apply a chain of filters to many images, like grayscale then resize. Processing stays in the browser.
- **Compress Image To Size** (/compress-image-to-size): Compress an image to a target size such as 100 KB. Processing stays in the browser.
- **Image Overlay** (/image-overlay): Layer one image over another with opacity and blend modes. Processing stays in the browser.
- **Add Logo To Image** (/add-logo-to-image): Put your logo on a photo in any corner. Processing stays in the browser.
- **Image Watermark** (/image-watermark): Watermark images with text or a logo, single or tiled. Processing stays in the browser.
- **Add Text To Image** (/add-text-to-image): Write text on an image with outline, colour and position. Processing stays in the browser.
- **Add Caption To Image** (/add-caption-to-image): Add a caption bar above or below a photo. Processing stays in the browser.
- **Meme Generator** (/meme-generator): Make classic memes with top and bottom text. Processing stays in the browser.
- **Image DPI Changer** (/image-dpi-changer): Change the DPI stored in PNG and JPG files without resampling. Processing stays in the browser.
- **Image Steganography** (/image-steganography): Hide a secret text message inside an image, or reveal one. Processing stays in the browser.
- **App Icon Generator** (/app-icon-generator): Generate iOS, Android and web app icons from one image. Processing stays in the browser.
- **Passport Photo Maker** (/passport-photo-maker): Make passport and visa photos at the right size, with a 6×4 print sheet. Processing stays in the browser.
- **Image To SVG Tracer** (/image-to-svg-tracer): Convert logos, icons and pixel art into SVG vector files. Processing stays in the browser.
- **Signature Extractor** (/signature-extractor): Turn a photo of a signature into a clean transparent PNG. Processing stays in the browser.
- **Screenshot Studio** (/screenshot-studio): Make screenshots look polished with a gradient background, padding, rounded corners and shadow. Processing stays in the browser.
- **PDF To PNG** (/pdf-to-png): Convert PDF pages to PNG images. Processing stays in the browser.
- **PDF To JPG** (/pdf-to-jpg): Convert PDF pages to JPG images. Processing stays in the browser.
- **PDF To WEBP** (/pdf-to-webp): Convert PDF pages to WebP images. Processing stays in the browser.
- **PDF To Images** (/pdf-to-images): Turn every PDF page into PNG, JPG or WebP images. Processing stays in the browser.
- **PDF To Long Image** (/pdf-to-long-image): Stack PDF pages into one tall image. Processing stays in the browser.
- **Rasterize PDF** (/rasterize-pdf): Flatten a PDF so every page becomes an image. Processing stays in the browser.
- **PDF Scan Effect** (/pdf-scan-effect): Make a PDF look like it was printed and scanned. Processing stays in the browser.
- **PDF To Markdown** (/pdf-to-markdown): Convert PDF text to Markdown with headings and lists. Processing stays in the browser.
- **PDF To HTML** (/pdf-to-html): Convert a PDF to clean, semantic HTML. Processing stays in the browser.
- **PDF To CSV** (/pdf-to-csv): Extract tables from a PDF into a CSV file. Processing stays in the browser.
- **PDF Table Extractor** (/pdf-table-extractor): Pull tables out of PDFs as CSV for Excel or Sheets. Processing stays in the browser.
- **PDF To EPUB** (/pdf-to-epub): Convert a text PDF into a reflowable EPUB e-book. Processing stays in the browser.
- **PDF To DOCX** (/pdf-to-docx): Convert PDF text to an editable Word document. Processing stays in the browser.
- **PDF To PPTX** (/pdf-to-pptx): Turn PDF pages into PowerPoint slides. Processing stays in the browser.
- **Redact PDF** (/redact-pdf): Permanently black out words, emails and phone numbers in a PDF. Processing stays in the browser.
- **Protect PDF** (/protect-pdf): Add a password to a PDF with AES encryption. Processing stays in the browser.
- **Unlock PDF** (/unlock-pdf): Remove the password from a PDF you can open. Processing stays in the browser.
- **Change PDF Password** (/change-pdf-password): Change or remove the password of a PDF. Processing stays in the browser.
- **Restrict PDF Permissions** (/restrict-pdf-permissions): Block printing, copying or editing of a PDF while keeping it open to read. Processing stays in the browser.
- **Sign PDF** (/sign-pdf): Place your signature image on a PDF. Processing stays in the browser.
- **PDF Letterhead Overlay** (/pdf-letterhead-overlay): Put your letterhead PDF behind every page of a document. Processing stays in the browser.
- **PDF Bookmarks Editor** (/pdf-bookmarks-editor): Add a bookmark outline to a PDF. Processing stays in the browser.
- **Split PDF By Bookmarks** (/split-pdf-by-bookmarks): Split a PDF into one file per top-level bookmark. Processing stays in the browser.
- **PDF Page Organizer** (/pdf-page-organizer): Reorder, rotate and delete PDF pages in one step. Processing stays in the browser.
- **HTML To PDF** (/html-to-pdf): Convert an HTML file to a PDF using your browser's layout. Processing stays in the browser.
- **DOCX To PDF** (/docx-to-pdf): Convert Word documents to PDF in your browser. Processing stays in the browser.
- **PPTX To PDF** (/pptx-to-pdf): Convert PowerPoint slide text into a PDF handout. Processing stays in the browser.
- **HEIC To PDF** (/heic-to-pdf): Combine iPhone HEIC photos into a PDF. Processing stays in the browser.
- **HEIC To JPG** (/heic-to-jpg): Convert iPhone HEIC photos to JPG. Processing stays in the browser.
- **HEIC To PNG** (/heic-to-png): Convert HEIC photos to lossless PNG. Processing stays in the browser.
- **HEIC To WEBP** (/heic-to-webp): Convert HEIC photos to WebP. Processing stays in the browser.
- **Social Image Maker** (/social-image-maker): Design Open Graph, Instagram, X, LinkedIn and YouTube images with a headline and brand. Processing stays in the browser.
- **Quote Card Maker** (/quote-card-maker): Turn a quote into a shareable image card with the author's name. Processing stays in the browser.
- **Business Card Maker** (/business-card-maker): Design a print-ready business card at 300 DPI. Processing stays in the browser.
- **Text Favicon** (/text-favicon): Make a favicon from letters or an emoji, as PNG and favicon.ico. Processing stays in the browser.
- **Placeholder Image Generator** (/placeholder-image-generator): Create placeholder images of any size as PNG, JPG or SVG. Processing stays in the browser.
- **Invoice Generator** (/invoice-generator): Create a professional invoice with line items, discount and tax, ready to print or download. Processing stays in the browser.
- **Label Sheet Printer** (/label-sheet-printer): Print address labels on Avery sheets as a ready-to-print PDF. Processing stays in the browser.
- **Gantt Chart Maker** (/gantt-chart-maker): Type tasks with dates and durations and get a Gantt chart as SVG or PNG. Processing stays in the browser.
- **Browser Fingerprint Viewer** (/browser-fingerprint-viewer): See what your browser reveals to every website it visits. Processing stays in the browser.
- **Pixel Art Editor** (/pixel-art-editor): Draw pixel art on a grid with pen, fill and eyedropper, and export a crisp PNG. Processing stays in the browser.
- **Font Preview** (/font-preview): Preview text in installed fonts or font files you load, at several sizes. Processing stays in the browser.
- **Font Pairing** (/font-pairing): Try heading and body font combinations with a type scale and copy the CSS. Processing stays in the browser.
- **Word Cloud Generator** (/word-cloud-generator): Turn text into a word cloud where frequent words are bigger. Processing stays in the browser.
- **Typing Speed Test** (/typing-speed-test): Measure your typing speed in words per minute and your accuracy. Processing stays in the browser.
- **Rich Text To Markdown** (/rich-text-to-markdown): Paste formatted text from Docs, Word or the web and get clean Markdown. Processing stays in the browser.
- **CSS Playground** (/css-playground): Write HTML and CSS and see the result live in a sandboxed preview. Processing stays in the browser.
- **Virtual Piano** (/virtual-piano): Play the piano with your mouse, touch screen or computer keyboard. Processing stays in the browser.
- **Text To Speech** (/text-to-speech): Read text aloud with your device's voices, with speed and pitch control. Processing stays in the browser.
- **Sound Level Meter** (/sound-level-meter): Measure noise with your microphone and see the level in decibels. Processing stays in the browser.
- **Hearing Test** (/hearing-test): Check which frequencies you can hear in each ear, using headphones. Processing stays in the browser.
- **Guitar Tuner** (/guitar-tuner): Tune guitar, bass or ukulele with your microphone. Processing stays in the browser.
- **Drum Machine** (/drum-machine): Program beats on a 16-step sequencer with synthesized drums. Processing stays in the browser.
- **Image Viewer** (/image-viewer): View images with zoom, pan, rotate and flip, and browse several at once. Processing stays in the browser.
- **Image Compare** (/image-compare): Compare two images with a slider, side by side, blinking or a difference map. Processing stays in the browser.
- **BASE64 To Image** (/base64-to-image): Paste a Base64 string or data URL to preview and download the image. Processing stays in the browser.
- **Read PDF Aloud** (/read-pdf-aloud): Listen to a PDF read aloud with the current paragraph highlighted. Processing stays in the browser.
- **Link In Bio Builder** (/link-in-bio-builder): Build a simple link-in-bio page as a single HTML file you can host anywhere. Processing stays in the browser.
- **EXIF Editor** (/exif-editor): Edit the description, artist, copyright and dates stored in a JPG photo. Processing stays in the browser.
- **Ideal Weight Calculator** (/ideal-weight-calculator): Estimate ideal body weight from height with the Devine, Robinson, Miller and Hamwi formulas. Processing stays in the browser.
- **Italic Text Generator** (/italic-text-generator): Turn text into 𝘪𝘵𝘢𝘭𝘪𝘤 Unicode letters you can paste anywhere. Processing stays in the browser.
- **Small Caps Generator** (/small-caps-generator): Convert text to sᴍᴀʟʟ ᴄᴀᴘs Unicode letters. Processing stays in the browser.
- **Strikethrough Text** (/strikethrough-text): Cross out text with s̶t̶r̶i̶k̶e̶t̶h̶r̶o̶u̶g̶h̶ that works in any app. Processing stays in the browser.
- **Upside Down Text** (/upside-down-text): Flip text upside down: ʇxǝʇ uʍop ǝpısdn. Processing stays in the browser.
- **Line Break Formatter** (/line-break-formatter): Keep line breaks and paragraph spacing in Instagram, LinkedIn and TikTok captions. Processing stays in the browser.
- **Instagram Post Image** (/instagram-post-image): Resize photos to Instagram's 1080×1080 post size. Processing stays in the browser.
- **Instagram Story Image** (/instagram-story-image): Fit photos to Instagram and TikTok's 1080×1920 story size. Processing stays in the browser.
- **LinkedIn Banner Image** (/linkedin-banner-image): Make a 1584×396 LinkedIn profile banner from any photo. Processing stays in the browser.
- **LinkedIn Post Image** (/linkedin-post-image): Resize images to LinkedIn's 1200×627 link and post size. Processing stays in the browser.
- **Open Graph Image Maker** (/open-graph-image-maker): Resize images to the 1200×630 Open Graph size used by link previews. Processing stays in the browser.
- **Pinterest Pin Image** (/pinterest-pin-image): Fit images to Pinterest's 1000×1500 pin size. Processing stays in the browser.
- **X Header Image** (/x-header-image): Make a 1500×500 X (Twitter) header from any photo. Processing stays in the browser.
- **X Post Image** (/x-post-image): Resize images to X's 1600×900 in-feed size. Processing stays in the browser.
- **Youtube Banner Image** (/youtube-banner-image): Make a 2560×1440 YouTube channel banner, safe area included. Processing stays in the browser.
- **Youtube Thumbnail Image** (/youtube-thumbnail-image): Resize images to YouTube's 1280×720 thumbnail size. Processing stays in the browser.
- **Instagram Carousel Splitter** (/instagram-carousel-splitter): Split a wide panorama into seamless Instagram carousel slides. Processing stays in the browser.
- **Batch Image Processor** (/batch-image-processor): Run a chain of image filters on many images at once. Processing stays in the browser.
- **Checksum File Tool** (/checksum-file-tool): Verify downloads by computing CRC32 and SHA checksums. Processing stays in the browser.
- **File Type Detector** (/file-type-detector): Find out what a file really is from its contents, not its extension. Processing stays in the browser.
- **File Inspector** (/file-inspector): Inspect a file's type, size, hash, entropy and first bytes. Processing stays in the browser.
- **Hex Viewer** (/hex-viewer): View any file as a hex dump with offsets and ASCII. Processing stays in the browser.
- **BOM Remover** (/bom-remover): Remove or add the byte order mark (BOM) in text files. Processing stays in the browser.
- **Line Ending Converter** (/line-ending-converter): Convert line endings between Windows (CRLF), Unix (LF) and old Mac (CR). Processing stays in the browser.
- **Text Encoding Converter** (/text-encoding-converter): Convert text files between UTF-8, UTF-16, Windows-1252, Latin-1 and other encodings. Processing stays in the browser.
- **Gzip Tool** (/gzip-tool): Compress files to .gz or decompress gzip files. Processing stays in the browser.
- **File Splitter Joiner** (/file-splitter-joiner): Split large files into parts and join them back. Processing stays in the browser.
- **Dummy File Generator** (/dummy-file-generator): Create files of any size for upload and storage testing. Processing stays in the browser.
- **File Compare** (/file-compare): Compare two files: text line diff or binary byte comparison. Processing stays in the browser.
- **Duplicate File Finder** (/duplicate-file-finder): Find identical files by content hash, whatever their names. Processing stays in the browser.
- **Batch File Rename** (/batch-file-rename): Rename many files with patterns, numbering and find/replace. Processing stays in the browser.
- **ZIP Browser** (/zip-browser): Look inside ZIP files and extract only the files you need. Processing stays in the browser.
- **Encrypted ZIP Creator** (/encrypted-zip-creator): Create AES-256 password-protected ZIP files. Processing stays in the browser.
- **Torrent File Inspector** (/torrent-file-inspector): Read a .torrent file: name, files, size, trackers and magnet link. Processing stays in the browser.
- **Plist Viewer** (/plist-viewer): View XML and binary Apple property lists as readable JSON. Processing stays in the browser.
- **PE ELF Inspector** (/pe-elf-inspector): Inspect Windows .exe/.dll and Linux ELF binaries. Processing stays in the browser.
- **APK Inspector** (/apk-inspector): Read an Android APK's package name, version, SDKs and permissions. Processing stays in the browser.
- **ICS Calendar Tool** (/ics-calendar-tool): Read .ics calendar files as a list and CSV, or create an event file. Processing stays in the browser.
- **VCF Contacts Converter** (/vcf-contacts-converter): Convert vCard contacts to CSV, or CSV to vCard. Processing stays in the browser.
- **EML Viewer** (/eml-viewer): Open .eml email files: headers, body, attachments and authentication. Processing stays in the browser.
- **Outlook MSG Viewer** (/outlook-msg-viewer): Open Outlook .msg files without Outlook. Processing stays in the browser.
- **ODT Viewer** (/odt-viewer): Read OpenDocument text (.odt) files and save them as HTML. Processing stays in the browser.
- **DOCX Viewer** (/docx-viewer): Read Word .docx files in the browser and save them as HTML or Markdown. Processing stays in the browser.
- **Notebook Viewer** (/notebook-viewer): View Jupyter .ipynb notebooks with outputs, and export HTML or Python. Processing stays in the browser.
- **MIME Type Lookup** (/mime-type-lookup): Find the MIME type of a file extension, or the extensions of a MIME type. Processing stays in the browser.
- **Folder Size Analyzer** (/folder-size-analyzer): Find which folders and file types take up the most space, without uploading anything. Processing stays in the browser.
- **Folder Tree Generator** (/folder-tree-generator): Turn a folder into a text tree for READMEs, docs and support tickets. Processing stays in the browser.
- **Folder Overview** (/folder-overview): Summarise a folder: file counts, sizes, types, largest files and structure. Processing stays in the browser.
- **QR Code Generator** (/qr-code-generator): Make QR codes for links, text, Wi-Fi, email, phone and contacts. Processing stays in the browser.
- **Signature Generator** (/signature-generator): Draw or type a signature and download it as a transparent PNG. Processing stays in the browser.
- **Add Image To PDF** (/add-image-to-pdf): Place an image or logo on PDF pages. Processing stays in the browser.
- **Combine PDF And Images** (/combine-pdf-and-images): Merge PDFs and images into one PDF in any order. Processing stays in the browser.
- **PDF Header Footer** (/pdf-header-footer): Add headers and footers with page numbers, dates and file names. Processing stays in the browser.
- **Add PDF Page Numbers** (/add-pdf-page-numbers): Number PDF pages in any corner, with Roman numerals or 'Page X of Y'. Processing stays in the browser.
- **Add PDF Margins** (/add-pdf-margins): Add white space around every PDF page for binding or notes. Processing stays in the browser.
- **Crop PDF** (/crop-pdf): Trim the edges of PDF pages. Processing stays in the browser.
- **Delete PDF Pages** (/delete-pdf-pages): Delete selected pages from a PDF. Processing stays in the browser.
- **Extract PDF Pages** (/extract-pdf-pages): Pull chosen pages out of a PDF into a new file. Processing stays in the browser.
- **Duplicate PDF Pages** (/duplicate-pdf-pages): Repeat pages in a PDF, after themselves or at the end. Processing stays in the browser.
- **Insert Blank PDF Pages** (/insert-blank-pdf-pages): Insert blank pages anywhere in a PDF. Processing stays in the browser.
- **Interleave PDF Scans** (/interleave-pdf-scans): Merge separately scanned front and back pages into one double-sided PDF. Processing stays in the browser.
- **Fill PDF Form** (/fill-pdf-form): Fill in PDF form fields and optionally flatten them. Processing stays in the browser.
- **PDF Editor** (/pdf-editor): Add text and notes anywhere on PDF pages. Processing stays in the browser.
- **Extract PDF Images** (/extract-pdf-images): Save the images embedded in a PDF at full resolution. Processing stays in the browser.
- **Compress PDF** (/compress-pdf): Make PDFs smaller, losslessly or by downsampling pages. Processing stays in the browser.
- **Compress PDF To Size** (/compress-pdf-to-size): Shrink a PDF under a target size, like 1 MB for email. Processing stays in the browser.
- **Grayscale PDF** (/grayscale-pdf): Convert a colour PDF to black and white for printing. Processing stays in the browser.
- **Invert PDF Colors** (/invert-pdf-colors): Invert PDF colours for a dark reading mode or night printing. Processing stays in the browser.
- **Compare Pdfs** (/compare-pdfs): Find text differences between two PDF versions, page by page. Processing stays in the browser.
- **OCR PDF** (/ocr-pdf): Make scanned PDFs searchable with OCR, entirely in your browser. Processing stays in the browser.
- **Image To Text** (/image-to-text): Extract text from images and screenshots with OCR. Processing stays in the browser.
- **Receipt Scanner** (/receipt-scanner): Read receipts with OCR and export the items and total to CSV. Processing stays in the browser.
- **Parquet Viewer** (/parquet-viewer): Open Apache Parquet files: schema, row groups and rows, with CSV and JSON export. Processing stays in the browser.
- **Tip Calculator** (/tip-calculator): Work out the tip, the total and each person's share of a bill. Processing stays in the browser.
- **Simple Interest Calculator** (/simple-interest-calculator): Calculate simple interest and the total amount from principal, rate and time. Processing stays in the browser.
- **Savings Goal Calculator** (/savings-goal-calculator): Find the monthly deposit needed to reach a savings goal by a target date. Processing stays in the browser.
- **Salary Converter** (/salary-converter): Convert pay between hourly, daily, weekly, bi-weekly, monthly and annual amounts. Processing stays in the browser.
- **Rule of 72 Calculator** (/rule-of-72): Estimate how many years an investment takes to double at a given annual return. Processing stays in the browser.
- **ROI Calculator** (/roi-calculator): Calculate return on investment, net gain and annualized ROI. Processing stays in the browser.
- **ROAS Calculator** (/roas-calculator): Calculate return on ad spend and the break-even ROAS for your margin. Processing stays in the browser.
- **Profit Margin Calculator** (/profit-margin-calculator): Calculate profit, profit margin and markup from cost and revenue. Processing stays in the browser.
- **Payback Period Calculator** (/payback-period-calculator): Find how long an investment takes to pay back, with an optional discounted payback. Processing stays in the browser.
- **NPV and IRR Calculator** (/npv-irr-calculator): Calculate net present value and internal rate of return from a list of cash flows. Processing stays in the browser.
- **Net Worth Calculator** (/net-worth-calculator): Add up assets and liabilities to calculate your net worth. Processing stays in the browser.
- **Mortgage Calculator** (/mortgage-calculator): Estimate monthly mortgage payments, including property tax and insurance. Processing stays in the browser.
- **EMI Calculator** (/emi-calculator): Calculate the monthly EMI, total interest and total payment for a loan. Processing stays in the browser.
- **SIP Calculator** (/sip-calculator): Estimate the future value of a monthly systematic investment plan. Processing stays in the browser.
- **VAT and Sales Tax Calculator** (/vat-sales-tax-calculator): Add VAT or sales tax to a net price, or remove it from a gross price. Processing stays in the browser.
- **SaaS Metrics Calculator** (/saas-metrics-calculator): Calculate ARR, ARPU, churn, LTV, LTV:CAC and CAC payback for a subscription business. Processing stays in the browser.
- **Revenue Calculator** (/revenue-calculator): Calculate gross and net revenue, gross profit and margin from price and units sold. Processing stays in the browser.
- **Simple Bill Generator** (/simple-bill-generator): Create an itemized bill with discount, tax, due date and amount due, then print, save as PDF or download HTML/CSV. Processing stays in the browser.
- **Receipt Generator** (/receipt-generator): Make a payment receipt with items, tax, amount paid, payment method, change given and balance due. Processing stays in the browser.
- **Quote Generator** (/quote-generator): Build a price quote with line items, discount, tax, shipping and a valid-until date, with an acceptance signature line. Processing stays in the browser.
- **Purchase Order Generator** (/purchase-order-generator): Create a purchase order with buyer, vendor, ship-to address, delivery date, items, tax, shipping and PO total. Processing stays in the browser.
- **Proforma Invoice** (/proforma-invoice): Prepare a proforma invoice with seller, buyer, ship-to, items, tax, shipping and a validity date before the final invoice. Processing stays in the browser.
- **Packing Slip Generator** (/packing-slip-generator): Make a packing slip listing SKUs with ordered, shipped and backordered quantities and no prices. Processing stays in the browser.
- **Credit Note Generator** (/credit-note-generator): Issue a credit note against an original invoice with credited items, tax, a reason and the total credit. Processing stays in the browser.
- **Timesheet To Invoice** (/timesheet-to-invoice): Turn timesheet rows (date, task, hours, rate) into an invoice with total hours, tax, discount and amount due. Processing stays in the browser.
- **Uppercase** (/uppercase): Convert text to UPPERCASE instantly, with full Unicode support, copy and .txt download. Processing stays in the browser.
- **Lowercase** (/lowercase): Convert text to lowercase instantly, with full Unicode support, copy and .txt download. Processing stays in the browser.
- **Title Case** (/title-case): Convert text to Title Case with minor words lowercased and acronyms such as NASA kept intact. Processing stays in the browser.
- **Sentence Case** (/sentence-case): Convert text to Sentence case, capitalising the first letter of each sentence and the pronoun I. Processing stays in the browser.
- **Camel Case** (/camel-case): Convert words, snake_case or kebab-case names to camelCase, one identifier per line. Processing stays in the browser.
- **Pascal Case** (/pascal-case): Convert words, snake_case or camelCase names to PascalCase, one identifier per line. Processing stays in the browser.
- **Snake Case** (/snake-case): Convert words, camelCase or kebab-case names to snake_case, one identifier per line. Processing stays in the browser.
- **Kebab Case** (/kebab-case): Convert words, camelCase or snake_case names to kebab-case, one identifier per line. Processing stays in the browser.
- **Constant Case** (/constant-case): Convert words or identifiers to CONSTANT_CASE (screaming snake case), one per line. Processing stays in the browser.
- **Dot Case** (/dot-case): Convert words or identifiers to dot.case, handy for config keys and translation keys. Processing stays in the browser.
- **Path Case** (/path-case): Convert words or identifiers to path/case, separating words with forward slashes. Processing stays in the browser.
- **Sort Lines** (/sort-lines): Sort lines alphabetically, naturally, numerically or by length, ascending or descending. Processing stays in the browser.
- **Shuffle Lines** (/shuffle-lines): Randomly reorder lines with an unbiased Fisher-Yates shuffle. Processing stays in the browser.
- **Reverse Lines** (/reverse-lines): Flip the order of lines so the last line comes first, optionally reversing each line's characters. Processing stays in the browser.
- **Remove Duplicate Lines** (/remove-duplicate-lines): Delete repeated lines and keep the first or last copy, with case and whitespace options. Processing stays in the browser.
- **Remove Empty Lines** (/remove-empty-lines): Strip blank lines from text, or collapse runs of blank lines into one. Processing stays in the browser.
- **Trim Whitespace** (/trim-whitespace): Remove leading and/or trailing spaces and tabs from every line. Processing stays in the browser.
- **Remove Extra Spaces** (/remove-extra-spaces): Collapse repeated spaces into one while keeping line breaks. Processing stays in the browser.
- **Line Numbers** (/line-numbers): Add line numbers to text with a custom start, step, separator and padding. Processing stays in the browser.
- **Add Prefix Suffix** (/add-prefix-suffix): Add text to the start and/or end of every line, such as quotes, commas or bullet marks. Processing stays in the browser.
- **Character Counter** (/character-counter): Count characters with and without spaces, plus letters, digits, words and bytes, against an optional limit. Processing stays in the browser.
- **Sentence Counter** (/sentence-counter): Count sentences and see average, longest and shortest sentence length. Processing stays in the browser.
- **Paragraph Counter** (/paragraph-counter): Count paragraphs separated by blank lines or single line breaks, with words per paragraph. Processing stays in the browser.
- **Line Counter** (/line-counter): Count total, non-empty, empty and unique lines, plus line lengths. Processing stays in the browser.
- **Reading Time Calculator** (/reading-time-calculator): Estimate how long text takes to read silently or aloud at a speed you choose. Processing stays in the browser.
- **Fancy Text Generator** (/fancy-text-generator): Turn plain text into bold, italic, script, bubble, small caps, fullwidth and other Unicode styles you can paste anywhere. Processing stays in the browser.
- **Caption Formatter** (/caption-formatter): Format social media captions with kept line breaks, tidy hashtags and per-platform length and preview limits. Processing stays in the browser.
- **Hashtag Suggester** (/hashtag-suggester): Suggest hashtags from your post text by ranking its keywords and phrases. Processing stays in the browser.
- **Email Subject Tester** (/email-subject-tester): Score an email subject line for length, truncation, spam words, caps, punctuation and emoji. Processing stays in the browser.
- **Emoji Picker** (/emoji-picker): Search and copy emoji by name or keyword, with skin tones, code points and HTML entities. Processing stays in the browser.
- **Extract URLs** (/extract-urls): Pull every link out of text, with options to dedupe, sort, strip query strings or list domains only. Processing stays in the browser.
- **Extract Phone Numbers** (/extract-phone-numbers): Find phone numbers in text, skipping dates and decimals, and export them as a clean list. Processing stays in the browser.
- **Extract Numbers** (/extract-numbers): Extract every number from text, including decimals, negatives and scientific notation, with sum and average. Processing stays in the browser.
- **Extract Mentions** (/extract-mentions): List every @mention in text while skipping email addresses and URLs. Processing stays in the browser.
- **Extract Hashtags** (/extract-hashtags): List every #hashtag in text in any script, skipping URL fragments and HTML entities. Processing stays in the browser.
- **SERP Snippet Preview** (/serp-snippet-preview): Preview how a page title, URL and meta description appear in search results on desktop and mobile, with pixel-width truncation. Processing stays in the browser.
- **Open Graph Preview** (/open-graph-preview): Paste page HTML to preview Facebook, X, LinkedIn and Slack link cards and list missing Open Graph tags. Processing stays in the browser.
- **Schema Markup Generator** (/schema-markup-generator): Generate validated JSON-LD for articles, products, FAQs, organizations, breadcrumbs and events. Processing stays in the browser.
- **VAT Number Validator** (/vat-number-validator): Check VAT numbers for 31 European countries by format and check digit, offline, one at a time or in bulk. Processing stays in the browser.
- **Percentage Calculator** (/percentage-calculator): Work out X% of Y, what percent X is of Y, and percentage increase or decrease. Processing stays in the browser.
- **BMI Calculator** (/bmi-calculator): Calculate body mass index in metric or imperial units and see the weight category. Processing stays in the browser.
- **Fuel Cost Calculator** (/fuel-cost-calculator): Estimate the fuel used and cost of a trip, one way or return, split between passengers. Processing stays in the browser.
- **Electricity Cost Calculator** (/electricity-cost-calculator): Estimate the energy use and running cost of an appliance per day, month and year. Processing stays in the browser.
- **Ohm's Law Calculator** (/ohms-law): Solve voltage, current, resistance and power from any two known values. Processing stays in the browser.
- **Average Calculator** (/average-calculator): Find the mean, median, mode, range, sum and count of a list of numbers. Processing stays in the browser.
- **Weighted Average Calculator** (/weighted-average-calculator): Calculate a weighted average from value and weight pairs, such as grades and credits. Processing stays in the browser.
- **Standard Deviation Calculator** (/standard-deviation-calculator): Calculate sample and population standard deviation and variance for a list of numbers. Processing stays in the browser.
- **Rounding Calculator** (/rounding-calculator): Round numbers to decimal places, significant figures or a multiple, with several rounding modes. Processing stays in the browser.
- **Scientific Notation Converter** (/scientific-notation): Convert numbers to and from scientific and engineering notation exactly. Processing stays in the browser.
- **Significant Figures Calculator** (/significant-figures): Count the significant figures in a number and round it to a chosen number of them. Processing stays in the browser.
- **EAN-13 Barcode Generator** (/ean-13-barcode): Create EAN-13 barcodes with an automatic check digit and download them as SVG or PNG. Processing stays in the browser.
- **UPC-A Barcode Generator** (/upc-a-barcode): Create UPC-A barcodes with an automatic check digit and download them as SVG or PNG. Processing stays in the browser.
- **vCard QR Code Generator** (/vcard-qr-code): Turn contact details into a vCard QR code that phones can save as a contact. Processing stays in the browser.
- **Percentage Change Calculator** (/percentage-change-calculator): Find the percentage increase or decrease between two values, plus the percentage difference. Processing stays in the browser.
- **Circle Calculator** (/circle-calculator): Calculate a circle's radius, diameter, circumference and area from any one of them. Processing stays in the browser.
- **GCD and LCM Calculator** (/gcd-lcm-calculator): Find the greatest common divisor and least common multiple of two or more whole numbers. Processing stays in the browser.
- **Factorial Calculator** (/factorial-calculator): Calculate n! exactly for whole numbers up to 5000, with digit and trailing-zero counts. Processing stays in the browser.
- **Modulo Calculator** (/modulo-calculator): Calculate a mod n with floored, truncated and Euclidean conventions for any whole numbers. Processing stays in the browser.
- **Logarithm Calculator** (/logarithm-calculator): Calculate the logarithm of a number in any base, plus natural log, log10 and log2. Processing stays in the browser.
- **Quadratic Equation Solver** (/quadratic-equation-solver): Solve ax² + bx + c = 0 for real or complex roots, with the discriminant and vertex. Processing stays in the browser.
- **Permutation and Combination Calculator** (/permutation-combination): Calculate nPr, nCr and arrangements with repetition exactly, even for large n. Processing stays in the browser.
