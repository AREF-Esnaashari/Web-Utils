export interface ToolFaqEntry {
    question: string;
    answer: string;
}

export interface ToolErrorEntry {
    title: string;
    description: string;
}

export interface ToolSeoContent {
    /** Human name used in headings, e.g. "JSON Formatter". */
    toolName: string;
    /** Canonical path this content describes, e.g. "/view/json". Used for the FAQPage schema URL. */
    pagePath: string;
    /** 2-4 sentence answer to "what is this and who is it for". */
    what: string;
    /** 3-6 short imperative steps. */
    steps: string[];
    errors: ToolErrorEntry[];
    faqs: ToolFaqEntry[];
    /** hrefs from lib/constants/tools.ts to cross-link. */
    relatedHrefs: string[];
    /** Overrides the default "stays in the browser" note for tools that do talk to a server. */
    privacy?: string;
}

// Below-the-fold SEO/how-to content for each tool page, keyed by its canonical
// path. Kept separate from the page components so the copy can be reviewed
// and updated without touching the tool UI itself.
export const TOOL_SEO_CONTENT: Record<string, ToolSeoContent> = {
    "/ideal-weight-calculator": {
        toolName: "Ideal Weight Calculator",
        pagePath: "/ideal-weight-calculator",
        what: "Estimate ideal body weight from height with the Devine, Robinson, Miller and Hamwi formulas.",
        steps: [
            "Choose metric or imperial and your sex.",
            "Enter your height.",
            "Compare the four formulas and the healthy BMI range."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each formula adds a fixed weight per inch above 5 feet to a base weight; the healthy range uses BMI 18.5 to 24.9." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: [],
    },
    "/italic-text-generator": {
        toolName: "Italic Text Generator",
        pagePath: "/italic-text-generator",
        what: "Turn text into 𝘪𝘵𝘢𝘭𝘪𝘤 Unicode letters you can paste anywhere.",
        steps: [
            "Type or paste your text.",
            "Copy the styled result.",
            "Paste it into your bio, post or message."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Letters are swapped for their Mathematical Italic Unicode code points, which display in bios and posts where formatting is not allowed." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/strikethrough-text","/upside-down-text"],
    },
    "/small-caps-generator": {
        toolName: "Small Caps Generator",
        pagePath: "/small-caps-generator",
        what: "Convert text to sᴍᴀʟʟ ᴄᴀᴘs Unicode letters.",
        steps: [
            "Type or paste your text.",
            "Copy the styled result.",
            "Paste it into your bio, post or message."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each lowercase letter is replaced by its small-capital Unicode equivalent; digits and punctuation stay as they are." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/upside-down-text","/italic-text-generator"],
    },
    "/strikethrough-text": {
        toolName: "Strikethrough Text",
        pagePath: "/strikethrough-text",
        what: "Cross out text with s̶t̶r̶i̶k̶e̶t̶h̶r̶o̶u̶g̶h̶ that works in any app.",
        steps: [
            "Type or paste your text.",
            "Copy the styled result.",
            "Paste it into your bio, post or message."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A combining overlay character is added after every letter, so the line shows wherever Unicode text does." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/italic-text-generator","/small-caps-generator"],
    },
    "/upside-down-text": {
        toolName: "Upside Down Text",
        pagePath: "/upside-down-text",
        what: "Flip text upside down: ʇxǝʇ uʍop ǝpısdn.",
        steps: [
            "Type or paste your text.",
            "Copy the styled result.",
            "Paste it into your bio, post or message."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Letters are mapped to rotated look-alike Unicode characters and the order is reversed so it reads correctly when turned over." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/small-caps-generator","/strikethrough-text"],
    },
    "/line-break-formatter": {
        toolName: "Line Break Formatter",
        pagePath: "/line-break-formatter",
        what: "Keep line breaks and paragraph spacing in Instagram, LinkedIn and TikTok captions.",
        steps: [
            "Paste your caption.",
            "Choose the mode.",
            "Copy and paste into the app."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Social apps drop empty lines, so each paragraph gap gets one invisible Braille blank character that the apps keep." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/yaml-formatter","/json-formatter"],
    },
    "/instagram-post-image": {
        toolName: "Instagram Post Image",
        pagePath: "/instagram-post-image",
        what: "Resize photos to Instagram's 1080×1080 post size.",
        steps: [
            "Choose an image.",
            "Pick crop or fit and check the preview.",
            "Download at the exact pixel size."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cropped or padded to the slot's aspect ratio and resampled to its exact pixel dimensions." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/x-post-image","/youtube-banner-image"],
    },
    "/instagram-story-image": {
        toolName: "Instagram Story Image",
        pagePath: "/instagram-story-image",
        what: "Fit photos to Instagram and TikTok's 1080×1920 story size.",
        steps: [
            "Choose an image.",
            "Pick crop or fit and check the preview.",
            "Download at the exact pixel size."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cropped or padded to the slot's aspect ratio and resampled to its exact pixel dimensions." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/youtube-banner-image","/youtube-thumbnail-image"],
    },
    "/linkedin-banner-image": {
        toolName: "LinkedIn Banner Image",
        pagePath: "/linkedin-banner-image",
        what: "Make a 1584×396 LinkedIn profile banner from any photo.",
        steps: [
            "Choose an image.",
            "Pick crop or fit and check the preview.",
            "Download at the exact pixel size."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cropped or padded to the slot's aspect ratio and resampled to its exact pixel dimensions." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/youtube-thumbnail-image","/folder-size-analyzer"],
    },
    "/linkedin-post-image": {
        toolName: "LinkedIn Post Image",
        pagePath: "/linkedin-post-image",
        what: "Resize images to LinkedIn's 1200×627 link and post size.",
        steps: [
            "Choose an image.",
            "Pick crop or fit and check the preview.",
            "Download at the exact pixel size."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cropped or padded to the slot's aspect ratio and resampled to its exact pixel dimensions." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/folder-size-analyzer","/folder-tree-generator"],
    },
    "/open-graph-image-maker": {
        toolName: "Open Graph Image Maker",
        pagePath: "/open-graph-image-maker",
        what: "Resize images to the 1200×630 Open Graph size used by link previews.",
        steps: [
            "Choose an image.",
            "Pick crop or fit and check the preview.",
            "Download at the exact pixel size."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cropped or padded to the slot's aspect ratio and resampled to its exact pixel dimensions." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/folder-tree-generator","/folder-overview"],
    },
    "/pinterest-pin-image": {
        toolName: "Pinterest Pin Image",
        pagePath: "/pinterest-pin-image",
        what: "Fit images to Pinterest's 1000×1500 pin size.",
        steps: [
            "Choose an image.",
            "Pick crop or fit and check the preview.",
            "Download at the exact pixel size."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cropped or padded to the slot's aspect ratio and resampled to its exact pixel dimensions." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/folder-overview","/markdown-preview"],
    },
    "/x-header-image": {
        toolName: "X Header Image",
        pagePath: "/x-header-image",
        what: "Make a 1500×500 X (Twitter) header from any photo.",
        steps: [
            "Choose an image.",
            "Pick crop or fit and check the preview.",
            "Download at the exact pixel size."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cropped or padded to the slot's aspect ratio and resampled to its exact pixel dimensions." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/markdown-preview","/svg-viewer"],
    },
    "/x-post-image": {
        toolName: "X Post Image",
        pagePath: "/x-post-image",
        what: "Resize images to X's 1600×900 in-feed size.",
        steps: [
            "Choose an image.",
            "Pick crop or fit and check the preview.",
            "Download at the exact pixel size."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cropped or padded to the slot's aspect ratio and resampled to its exact pixel dimensions." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/svg-viewer","/qr-code-generator"],
    },
    "/youtube-banner-image": {
        toolName: "Youtube Banner Image",
        pagePath: "/youtube-banner-image",
        what: "Make a 2560×1440 YouTube channel banner, safe area included.",
        steps: [
            "Choose an image.",
            "Pick crop or fit and check the preview.",
            "Download at the exact pixel size."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cropped or padded to the slot's aspect ratio and resampled to its exact pixel dimensions." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/qr-code-generator","/signature-generator"],
    },
    "/youtube-thumbnail-image": {
        toolName: "Youtube Thumbnail Image",
        pagePath: "/youtube-thumbnail-image",
        what: "Resize images to YouTube's 1280×720 thumbnail size.",
        steps: [
            "Choose an image.",
            "Pick crop or fit and check the preview.",
            "Download at the exact pixel size."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cropped or padded to the slot's aspect ratio and resampled to its exact pixel dimensions." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/signature-generator","/instagram-post-image"],
    },
    "/instagram-carousel-splitter": {
        toolName: "Instagram Carousel Splitter",
        pagePath: "/instagram-carousel-splitter",
        what: "Split a wide panorama into seamless Instagram carousel slides.",
        steps: [
            "Choose a wide image.",
            "Set the number of slides.",
            "Upload the slides in order as one carousel post."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cut into equal-width tiles so the slides line up when swiped." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/batch-image-processor"],
    },
    "/batch-image-processor": {
        toolName: "Batch Image Processor",
        pagePath: "/batch-image-processor",
        what: "Run a chain of image filters on many images at once.",
        steps: [
            "Choose the images.",
            "Write the filter steps.",
            "Download the processed images."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each step is one of the site's pixel filters, applied in order to every image." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/instagram-carousel-splitter"],
    },
    "/checksum-file-tool": {
        toolName: "Checksum File Tool",
        pagePath: "/checksum-file-tool",
        what: "Verify downloads by computing CRC32 and SHA checksums.",
        steps: [
            "Choose files.",
            "Paste the published checksum.",
            "See whether it matches."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Hashes come from WebCrypto and a CRC32 table; files never leave the browser." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: [],
    },
    "/file-type-detector": {
        toolName: "File Type Detector",
        pagePath: "/file-type-detector",
        what: "Find out what a file really is from its contents, not its extension.",
        steps: [
            "Choose files.",
            "Press Run.",
            "Compare the detected type with the extension."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The first bytes are matched against more than 40 file signatures, with a text sniff for plain-text formats." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/file-splitter-joiner","/dummy-file-generator"],
    },
    "/file-inspector": {
        toolName: "File Inspector",
        pagePath: "/file-inspector",
        what: "Inspect a file's type, size, hash, entropy and first bytes.",
        steps: [
            "Choose a file.",
            "Set the options.",
            "Download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The file is read locally to report its signature, SHA-256, byte entropy, line endings and a hex dump of the start." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/dummy-file-generator","/file-compare"],
    },
    "/hex-viewer": {
        toolName: "Hex Viewer",
        pagePath: "/hex-viewer",
        what: "View any file as a hex dump with offsets and ASCII.",
        steps: [
            "Choose a file.",
            "Pick the offset and length.",
            "Read or download the dump."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Bytes are printed in hexadecimal with their offset and printable ASCII beside them." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/file-compare","/duplicate-file-finder"],
    },
    "/bom-remover": {
        toolName: "BOM Remover",
        pagePath: "/bom-remover",
        what: "Remove or add the byte order mark (BOM) in text files.",
        steps: [
            "Choose text files.",
            "Pick remove or add.",
            "Download the fixed files."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "UTF-8 BOMs are stripped; UTF-16 and UTF-32 BOMs are removed and the text converted to UTF-8." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/duplicate-file-finder","/batch-file-rename"],
    },
    "/line-ending-converter": {
        toolName: "Line Ending Converter",
        pagePath: "/line-ending-converter",
        what: "Convert line endings between Windows (CRLF), Unix (LF) and old Mac (CR).",
        steps: [
            "Choose text files.",
            "Pick the line ending.",
            "Download the converted files."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every CRLF, LF and CR is replaced by the chosen ending; a UTF-8 BOM is kept if present." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/batch-file-rename","/zip-browser"],
    },
    "/text-encoding-converter": {
        toolName: "Text Encoding Converter",
        pagePath: "/text-encoding-converter",
        what: "Convert text files between UTF-8, UTF-16, Windows-1252, Latin-1 and other encodings.",
        steps: [
            "Choose a text file.",
            "Pick the source and target encodings.",
            "Download the converted file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser's TextDecoder reads the source encoding; the text is written in the target encoding, and characters it cannot hold are reported." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/zip-browser","/encrypted-zip-creator"],
    },
    "/gzip-tool": {
        toolName: "Gzip Tool",
        pagePath: "/gzip-tool",
        what: "Compress files to .gz or decompress gzip files.",
        steps: [
            "Choose files.",
            "Pick compress or decompress.",
            "Download the results."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Gzip runs in the browser with fflate; compressed files keep their original name inside." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/encrypted-zip-creator","/file-type-detector"],
    },
    "/file-splitter-joiner": {
        toolName: "File Splitter Joiner",
        pagePath: "/file-splitter-joiner",
        what: "Split large files into parts and join them back.",
        steps: [
            "Choose a file to split, or all its .001, .002… parts to join.",
            "Set the part size.",
            "Download the parts or the joined file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Parts are exact byte slices numbered .001, .002…; joining sorts them by number and reports a SHA-256 so you can verify the result." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/file-type-detector","/file-inspector"],
    },
    "/dummy-file-generator": {
        toolName: "Dummy File Generator",
        pagePath: "/dummy-file-generator",
        what: "Create files of any size for upload and storage testing.",
        steps: [
            "Set the size and content.",
            "Press Run (no input file is needed; choose any file to start).",
            "Download the file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The bytes are generated in the browser; random content comes from crypto.getRandomValues." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/file-inspector","/hex-viewer"],
    },
    "/file-compare": {
        toolName: "File Compare",
        pagePath: "/file-compare",
        what: "Compare two files: text line diff or binary byte comparison.",
        steps: [
            "Choose two files.",
            "Press Run.",
            "Read the differences."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Identical files are detected by SHA-256; text files get a line diff and binary files the first differing offset with hex context." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/hex-viewer","/bom-remover"],
    },
    "/duplicate-file-finder": {
        toolName: "Duplicate File Finder",
        pagePath: "/duplicate-file-finder",
        what: "Find identical files by content hash, whatever their names.",
        steps: [
            "Choose many files.",
            "Press Run.",
            "Review the duplicate groups and the CSV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every file is hashed with SHA-256; files with the same hash are byte-for-byte identical." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/bom-remover","/line-ending-converter"],
    },
    "/batch-file-rename": {
        toolName: "Batch File Rename",
        pagePath: "/batch-file-rename",
        what: "Rename many files with patterns, numbering and find/replace.",
        steps: [
            "Choose the files.",
            "Write the pattern and options.",
            "Download a ZIP of renamed files."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each name is built from the pattern, cleaned of invalid characters and de-duplicated; the files are returned in a ZIP." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/line-ending-converter","/text-encoding-converter"],
    },
    "/zip-browser": {
        toolName: "ZIP Browser",
        pagePath: "/zip-browser",
        what: "Look inside ZIP files and extract only the files you need.",
        steps: [
            "Choose a ZIP.",
            "Read the tree; enter a pattern to extract.",
            "Download the matching files."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The archive is unpacked in memory with fflate and shown as a folder tree with sizes." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-encoding-converter","/gzip-tool"],
    },
    "/encrypted-zip-creator": {
        toolName: "Encrypted ZIP Creator",
        pagePath: "/encrypted-zip-creator",
        what: "Create AES-256 password-protected ZIP files.",
        steps: [
            "Choose files.",
            "Type a strong password twice.",
            "Download the encrypted ZIP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Files are deflated and encrypted with AES-256 in WinZip AE-2 format (PBKDF2 key, HMAC-SHA1 check); open them with 7-Zip, WinZip or Keka." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/gzip-tool","/file-splitter-joiner"],
    },
    "/torrent-file-inspector": {
        toolName: "Torrent File Inspector",
        pagePath: "/torrent-file-inspector",
        what: "Read a .torrent file: name, files, size, trackers and magnet link.",
        steps: [
            "Choose a .torrent file.",
            "Press Run.",
            "Copy the magnet link or review the files."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The bencoded metadata is parsed locally and the info hash is the SHA-1 of the info dictionary." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/plist-viewer","/pe-elf-inspector"],
    },
    "/plist-viewer": {
        toolName: "Plist Viewer",
        pagePath: "/plist-viewer",
        what: "View XML and binary Apple property lists as readable JSON.",
        steps: [
            "Choose a .plist file.",
            "Press Run.",
            "Read or download the JSON."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Both bplist00 binary and XML plists are decoded; data blobs are shortened and dates shown in ISO format." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pe-elf-inspector","/apk-inspector"],
    },
    "/pe-elf-inspector": {
        toolName: "PE ELF Inspector",
        pagePath: "/pe-elf-inspector",
        what: "Inspect Windows .exe/.dll and Linux ELF binaries.",
        steps: [
            "Choose an executable.",
            "Press Run.",
            "Review architecture, sections and security flags."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Headers are parsed in the browser: machine type, sections, entry point and hardening such as ASLR, DEP, NX, PIE and RELRO." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/apk-inspector","/ics-calendar-tool"],
    },
    "/apk-inspector": {
        toolName: "APK Inspector",
        pagePath: "/apk-inspector",
        what: "Read an Android APK's package name, version, SDKs and permissions.",
        steps: [
            "Choose an .apk file.",
            "Press Run.",
            "Review the manifest and permissions."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The APK is unzipped and its binary AndroidManifest.xml decoded into readable XML." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/ics-calendar-tool","/vcf-contacts-converter"],
    },
    "/ics-calendar-tool": {
        toolName: "ICS Calendar Tool",
        pagePath: "/ics-calendar-tool",
        what: "Read .ics calendar files as a list and CSV, or create an event file.",
        steps: [
            "Choose .ics files, or switch to create.",
            "Fill in the event if creating.",
            "Download the CSV or .ics."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "iCalendar text is unfolded and VEVENT fields read; created events follow RFC 5545 with UTC times." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/vcf-contacts-converter","/eml-viewer"],
    },
    "/vcf-contacts-converter": {
        toolName: "VCF Contacts Converter",
        pagePath: "/vcf-contacts-converter",
        what: "Convert vCard contacts to CSV, or CSV to vCard.",
        steps: [
            "Choose a .vcf or .csv file.",
            "Press Run.",
            "Download the converted contacts."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "vCards are parsed for name, organisation, emails, phones, address and notes; CSV columns are matched by header name." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/eml-viewer","/outlook-msg-viewer"],
    },
    "/eml-viewer": {
        toolName: "EML Viewer",
        pagePath: "/eml-viewer",
        what: "Open .eml email files: headers, body, attachments and authentication.",
        steps: [
            "Choose an .eml file.",
            "Press Run.",
            "Read the message and download attachments."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "MIME parts are decoded (base64, quoted-printable, encoded words); scripts are removed from the HTML copy." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/outlook-msg-viewer","/odt-viewer"],
    },
    "/outlook-msg-viewer": {
        toolName: "Outlook MSG Viewer",
        pagePath: "/outlook-msg-viewer",
        what: "Open Outlook .msg files without Outlook.",
        steps: [
            "Choose a .msg file.",
            "Press Run.",
            "Read the message and save attachments."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The OLE compound file is read in the browser and the MAPI properties for sender, recipients, subject, body and attachments extracted." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/odt-viewer","/docx-viewer"],
    },
    "/odt-viewer": {
        toolName: "ODT Viewer",
        pagePath: "/odt-viewer",
        what: "Read OpenDocument text (.odt) files and save them as HTML.",
        steps: [
            "Choose an .odt file.",
            "Press Run.",
            "Read the text or download HTML."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "content.xml is unzipped and its headings, paragraphs, lists, tables and links converted to HTML." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/docx-viewer","/notebook-viewer"],
    },
    "/docx-viewer": {
        toolName: "DOCX Viewer",
        pagePath: "/docx-viewer",
        what: "Read Word .docx files in the browser and save them as HTML or Markdown.",
        steps: [
            "Choose a .docx file.",
            "Press Run.",
            "Read it or download HTML/Markdown."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The document's paragraphs, headings, lists, tables and links are converted to Markdown and HTML." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/notebook-viewer","/mime-type-lookup"],
    },
    "/notebook-viewer": {
        toolName: "Notebook Viewer",
        pagePath: "/notebook-viewer",
        what: "View Jupyter .ipynb notebooks with outputs, and export HTML or Python.",
        steps: [
            "Choose a notebook.",
            "Press Run.",
            "Download the HTML view or the .py script."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Cells and saved outputs (text, images, HTML without scripts) are rendered; nothing is executed." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/mime-type-lookup","/torrent-file-inspector"],
    },
    "/mime-type-lookup": {
        toolName: "MIME Type Lookup",
        pagePath: "/mime-type-lookup",
        what: "Find the MIME type of a file extension, or the extensions of a MIME type.",
        steps: [
            "Type extensions or a MIME type.",
            "Press Run.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A built-in table of more than 140 common types is searched in both directions." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/torrent-file-inspector","/plist-viewer"],
    },
    "/folder-size-analyzer": {
        toolName: "Folder Size Analyzer",
        pagePath: "/folder-size-analyzer",
        what: "Find which folders and file types take up the most space, without uploading anything.",
        steps: [
            "Choose a folder.",
            "Skip folders like node_modules if needed.",
            "Review the largest folders and files."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Only the names and sizes the browser reports are used; file contents are never read." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/svg-viewer","/qr-code-generator"],
    },
    "/folder-tree-generator": {
        toolName: "Folder Tree Generator",
        pagePath: "/folder-tree-generator",
        what: "Turn a folder into a text tree for READMEs, docs and support tickets.",
        steps: [
            "Choose a folder.",
            "Set depth, sizes and style.",
            "Copy or download the tree."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Paths from the folder picker are built into a sorted tree drawn with box characters or ASCII." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/qr-code-generator","/signature-generator"],
    },
    "/folder-overview": {
        toolName: "Folder Overview",
        pagePath: "/folder-overview",
        what: "Summarise a folder: file counts, sizes, types, largest files and structure.",
        steps: [
            "Choose a folder.",
            "Skip folders you do not care about.",
            "Read the overview."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Sizes are totalled per folder and per extension from the folder picker's file list." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/signature-generator","/instagram-post-image"],
    },
    "/json-formatter": {
        toolName: "JSON Formatter",
        pagePath: "/json-formatter",
        what: "Format, validate and minify JSON with exact error positions.",
        steps: [
            "Paste JSON.",
            "Choose format or minify.",
            "Press Run and copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser's JSON parser validates the text; errors show the line, column and a caret under the problem." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/line-break-formatter","/xml-formatter"],
    },
    "/xml-formatter": {
        toolName: "XML Formatter",
        pagePath: "/xml-formatter",
        what: "Format, validate and minify XML.",
        steps: [
            "Paste XML.",
            "Choose format or minify.",
            "Press Run."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Tags are checked for balance and well-formedness, then re-indented one element per line." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-formatter","/yaml-formatter"],
    },
    "/yaml-formatter": {
        toolName: "YAML Formatter",
        pagePath: "/yaml-formatter",
        what: "Format and validate YAML, or convert it to JSON.",
        steps: [
            "Paste YAML.",
            "Pick the output.",
            "Press Run."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "js-yaml parses every document in the stream and reports the line and column of syntax errors." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/xml-formatter","/line-break-formatter"],
    },
    "/markdown-preview": {
        toolName: "Markdown Preview",
        pagePath: "/markdown-preview",
        what: "Write Markdown and see GitHub-flavoured output live.",
        steps: [
            "Type Markdown on the left.",
            "See the rendered result on the right.",
            "Copy the Markdown."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "react-markdown with GitHub-flavoured Markdown renders tables, task lists and code; raw HTML is skipped for safety." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/linkedin-post-image","/open-graph-image-maker"],
    },
    "/svg-viewer": {
        toolName: "SVG Viewer",
        pagePath: "/svg-viewer",
        what: "Preview SVG code safely and inspect its size, colours and elements.",
        steps: [
            "Paste or open an SVG.",
            "Change the background and zoom.",
            "Read the inspection report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The SVG is shown through an image element so embedded scripts never run, and its structure is analysed." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/open-graph-image-maker","/pinterest-pin-image"],
    },
    "/qr-code-generator": {
        toolName: "QR Code Generator",
        pagePath: "/qr-code-generator",
        what: "Make QR codes for links, text, Wi-Fi, email, phone and contacts.",
        steps: [
            "Choose the content type.",
            "Fill in the details and style.",
            "Download PNG or SVG."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The ZXing encoder builds the QR matrix with the chosen error correction, drawn as crisp SVG." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pinterest-pin-image","/x-header-image"],
    },
    "/signature-generator": {
        toolName: "Signature Generator",
        pagePath: "/signature-generator",
        what: "Draw or type a signature and download it as a transparent PNG.",
        steps: [
            "Draw with a mouse, pen or finger, or type your name.",
            "Pick the ink colour.",
            "Download the cropped PNG."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Strokes are drawn on a canvas with pressure-sensitive width and exported with a transparent background." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/x-header-image","/x-post-image"],
    },
    "/add-image-to-pdf": {
        toolName: "Add Image To PDF",
        pagePath: "/add-image-to-pdf",
        what: "Place an image or logo on PDF pages.",
        steps: [
            "Choose the PDF and an image.",
            "Pick the pages and position.",
            "Download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The PNG or JPG is embedded once and drawn on each chosen page with pdf-lib." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/duplicate-pdf-pages","/insert-blank-pdf-pages"],
    },
    "/combine-pdf-and-images": {
        toolName: "Combine PDF And Images",
        pagePath: "/combine-pdf-and-images",
        what: "Merge PDFs and images into one PDF in any order.",
        steps: [
            "Choose PDFs and images in order.",
            "Pick how images fill their pages.",
            "Download the combined PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "PDF pages are copied as they are and every image becomes its own page." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/insert-blank-pdf-pages","/interleave-pdf-scans"],
    },
    "/pdf-header-footer": {
        toolName: "PDF Header Footer",
        pagePath: "/pdf-header-footer",
        what: "Add headers and footers with page numbers, dates and file names.",
        steps: [
            "Choose a PDF.",
            "Type the header and footer; use {page}, {pages}, {date}, {file}.",
            "Download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text is drawn with a standard PDF font at the top and bottom margin of every chosen page." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/interleave-pdf-scans","/fill-pdf-form"],
    },
    "/add-pdf-page-numbers": {
        toolName: "Add PDF Page Numbers",
        pagePath: "/add-pdf-page-numbers",
        what: "Number PDF pages in any corner, with Roman numerals or 'Page X of Y'.",
        steps: [
            "Choose a PDF.",
            "Pick the position and format.",
            "Download the numbered PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Numbers are drawn on each page; 'outside' alternates left and right for printed books." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/fill-pdf-form","/pdf-editor"],
    },
    "/add-pdf-margins": {
        toolName: "Add PDF Margins",
        pagePath: "/add-pdf-margins",
        what: "Add white space around every PDF page for binding or notes.",
        steps: [
            "Choose a PDF.",
            "Set the margin.",
            "Download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each page's media box is enlarged on every side, so the content keeps its size and gains margins." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-editor","/extract-pdf-images"],
    },
    "/crop-pdf": {
        toolName: "Crop PDF",
        pagePath: "/crop-pdf",
        what: "Trim the edges of PDF pages.",
        steps: [
            "Choose a PDF.",
            "Set how much to trim from each edge.",
            "Download the cropped PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The crop box is moved in by the amounts given; optionally the media box too so the page itself is smaller." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/extract-pdf-images","/compress-pdf"],
    },
    "/delete-pdf-pages": {
        toolName: "Delete PDF Pages",
        pagePath: "/delete-pdf-pages",
        what: "Delete selected pages from a PDF.",
        steps: [
            "Choose a PDF.",
            "List the pages to delete.",
            "Download the shorter PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "All pages except the listed ones are copied into a new PDF." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/compress-pdf","/compress-pdf-to-size"],
    },
    "/extract-pdf-pages": {
        toolName: "Extract PDF Pages",
        pagePath: "/extract-pdf-pages",
        what: "Pull chosen pages out of a PDF into a new file.",
        steps: [
            "Choose a PDF.",
            "List the pages.",
            "Download the extracted pages."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The selected pages are copied in order into a new PDF, or into one file each." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/compress-pdf-to-size","/compare-pdfs"],
    },
    "/duplicate-pdf-pages": {
        toolName: "Duplicate PDF Pages",
        pagePath: "/duplicate-pdf-pages",
        what: "Repeat pages in a PDF, after themselves or at the end.",
        steps: [
            "Choose a PDF.",
            "Pick the pages and copies.",
            "Download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The chosen pages are copied again at the insertion point, keeping their content and size." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/compare-pdfs","/add-image-to-pdf"],
    },
    "/insert-blank-pdf-pages": {
        toolName: "Insert Blank PDF Pages",
        pagePath: "/insert-blank-pdf-pages",
        what: "Insert blank pages anywhere in a PDF.",
        steps: [
            "Choose a PDF.",
            "Pick where and how many.",
            "Download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Empty pages the size of the neighbouring page are inserted at the chosen index." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/add-image-to-pdf","/combine-pdf-and-images"],
    },
    "/interleave-pdf-scans": {
        toolName: "Interleave PDF Scans",
        pagePath: "/interleave-pdf-scans",
        what: "Merge separately scanned front and back pages into one double-sided PDF.",
        steps: [
            "Choose the fronts PDF, then the backs PDF.",
            "Say whether the backs are reversed.",
            "Download the combined PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pages alternate front, back, front, back; reversing the backs matches how a flipped paper stack is scanned." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/combine-pdf-and-images","/pdf-header-footer"],
    },
    "/fill-pdf-form": {
        toolName: "Fill PDF Form",
        pagePath: "/fill-pdf-form",
        what: "Fill in PDF form fields and optionally flatten them.",
        steps: [
            "Choose a fillable PDF and run once to list its fields.",
            "Enter Field = value lines.",
            "Run again and download the filled PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text fields, checkboxes, dropdowns and radio groups are set through pdf-lib's AcroForm API; flattening makes them permanent." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-header-footer","/add-pdf-page-numbers"],
    },
    "/pdf-editor": {
        toolName: "PDF Editor",
        pagePath: "/pdf-editor",
        what: "Add text and notes anywhere on PDF pages.",
        steps: [
            "Choose a PDF.",
            "Add one line per text item.",
            "Download the edited PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each line places text at a position given as a percentage of the page, using a standard PDF font." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/add-pdf-page-numbers","/add-pdf-margins"],
    },
    "/extract-pdf-images": {
        toolName: "Extract PDF Images",
        pagePath: "/extract-pdf-images",
        what: "Save the images embedded in a PDF at full resolution.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Download the images (a ZIP for more than 12)."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "JPEG images are copied out unchanged; Flate-compressed RGB, grey and CMYK images are converted to PNG." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/add-pdf-margins","/crop-pdf"],
    },
    "/compress-pdf": {
        toolName: "Compress PDF",
        pagePath: "/compress-pdf",
        what: "Make PDFs smaller, losslessly or by downsampling pages.",
        steps: [
            "Choose a PDF.",
            "Pick the level.",
            "Download the smaller PDF if it shrank."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Lossless mode repacks objects into compressed streams; lossy modes re-render pages as JPEG. No file is produced if it would not be smaller." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/crop-pdf","/delete-pdf-pages"],
    },
    "/compress-pdf-to-size": {
        toolName: "Compress PDF To Size",
        pagePath: "/compress-pdf-to-size",
        what: "Shrink a PDF under a target size, like 1 MB for email.",
        steps: [
            "Choose a PDF.",
            "Enter the target size.",
            "Download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A lossless repack is tried first, then pages are rendered at falling DPI and JPEG quality until the file fits." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/delete-pdf-pages","/extract-pdf-pages"],
    },
    "/grayscale-pdf": {
        toolName: "Grayscale PDF",
        pagePath: "/grayscale-pdf",
        what: "Convert a colour PDF to black and white for printing.",
        steps: [
            "Choose a PDF.",
            "Pick the resolution.",
            "Download the greyscale PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pages are rendered with pdf.js and converted to luminance before being saved; text becomes part of the image." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/invert-pdf-colors"],
    },
    "/invert-pdf-colors": {
        toolName: "Invert PDF Colors",
        pagePath: "/invert-pdf-colors",
        what: "Invert PDF colours for a dark reading mode or night printing.",
        steps: [
            "Choose a PDF.",
            "Pick the resolution.",
            "Download the inverted PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every rendered pixel's red, green and blue values are inverted and the pages saved as images." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/grayscale-pdf"],
    },
    "/compare-pdfs": {
        toolName: "Compare Pdfs",
        pagePath: "/compare-pdfs",
        what: "Find text differences between two PDF versions, page by page.",
        steps: [
            "Choose the old PDF, then the new one.",
            "Press Run.",
            "Read the changes per page."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text is extracted from both PDFs with pdf.js and each page compared with a line diff; images and layout are not compared." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/insert-blank-pdf-pages","/interleave-pdf-scans"],
    },
    "/ocr-pdf": {
        toolName: "OCR PDF",
        pagePath: "/ocr-pdf",
        what: "Make scanned PDFs searchable with OCR, entirely in your browser.",
        steps: [
            "Choose a scanned PDF or image.",
            "Press Run and wait while each page is read.",
            "Download the searchable PDF and text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Tesseract OCR (WebAssembly, served from this site) reads each page and an invisible text layer is placed over the scan so it can be searched and copied." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-to-text","/receipt-scanner"],
    },
    "/image-to-text": {
        toolName: "Image To Text",
        pagePath: "/image-to-text",
        what: "Extract text from images and screenshots with OCR.",
        steps: [
            "Choose images.",
            "Pick the layout.",
            "Copy or download the text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Images are upscaled and contrast-enhanced, then Tesseract's LSTM model recognises English text locally." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/receipt-scanner","/ocr-pdf"],
    },
    "/receipt-scanner": {
        toolName: "Receipt Scanner",
        pagePath: "/receipt-scanner",
        what: "Read receipts with OCR and export the items and total to CSV.",
        steps: [
            "Photograph receipts flat and well lit.",
            "Choose the photos.",
            "Check the total and download the CSV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Tesseract reads the receipt locally; the merchant, date, line items, subtotal, tax and total are parsed from the text." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/ocr-pdf","/image-to-text"],
    },
    "/parquet-viewer": {
        toolName: "Parquet Viewer",
        pagePath: "/parquet-viewer",
        what: "Open Apache Parquet files: schema, row groups and rows, with CSV and JSON export.",
        steps: [
            "Choose a .parquet file.",
            "Pick which rows to read.",
            "Read the table or download CSV/JSON."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "hyparquet reads the footer metadata and only the requested rows, decoding Snappy and GZIP pages in the browser." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: [],
    },
    "/social-image-maker": {
        toolName: "Social Image Maker",
        pagePath: "/social-image-maker",
        what: "Design Open Graph, Instagram, X, LinkedIn and YouTube images with a headline and brand.",
        steps: [
            "Fill in the text and pick the colours.",
            "Watch the live preview.",
            "Download the image."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is drawn on a canvas at the exact pixel size of the chosen platform, with the headline sized to fit." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/quote-card-maker","/business-card-maker"],
    },
    "/quote-card-maker": {
        toolName: "Quote Card Maker",
        pagePath: "/quote-card-maker",
        what: "Turn a quote into a shareable image card with the author's name.",
        steps: [
            "Fill in the text and pick the colours.",
            "Watch the live preview.",
            "Download the image."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The quote is wrapped and scaled to fit the card, drawn on a canvas with a large quotation mark and the author line." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/business-card-maker","/text-favicon"],
    },
    "/business-card-maker": {
        toolName: "Business Card Maker",
        pagePath: "/business-card-maker",
        what: "Design a print-ready business card at 300 DPI.",
        steps: [
            "Enter your name, title and contact details.",
            "Pick the size, layout and colours.",
            "Download the PNG and print it."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The card is drawn at 1050 × 600 px (3.5 × 2 in) or 85 × 55 mm, both at 300 DPI, so it prints sharply." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-favicon","/placeholder-image-generator"],
    },
    "/text-favicon": {
        toolName: "Text Favicon",
        pagePath: "/text-favicon",
        what: "Make a favicon from letters or an emoji, as PNG and favicon.ico.",
        steps: [
            "Type one to three letters or an emoji.",
            "Pick the shape and colours.",
            "Download the PNG and favicon.ico."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The letters are drawn centred on the shape at each size; the ICO bundles 16, 32 and 48 px PNG versions." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/placeholder-image-generator","/invoice-generator"],
    },
    "/placeholder-image-generator": {
        toolName: "Placeholder Image Generator",
        pagePath: "/placeholder-image-generator",
        what: "Create placeholder images of any size as PNG, JPG or SVG.",
        steps: [
            "Set the width, height and label.",
            "Pick the colours.",
            "Download PNG, JPG or SVG."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A solid image of the given size is drawn with its dimensions written in the middle, or exported as a tiny SVG." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/invoice-generator","/label-sheet-printer"],
    },
    "/invoice-generator": {
        toolName: "Invoice Generator",
        pagePath: "/invoice-generator",
        what: "Create a professional invoice with line items, discount and tax, ready to print or download.",
        steps: [
            "Enter your business and the client.",
            "Add line items, tax and discount.",
            "Print or download the invoice."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Totals are computed with exact decimal maths in the browser, and the invoice is rendered as a printable page." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/label-sheet-printer","/gantt-chart-maker"],
    },
    "/label-sheet-printer": {
        toolName: "Label Sheet Printer",
        pagePath: "/label-sheet-printer",
        what: "Print address labels on Avery sheets as a ready-to-print PDF.",
        steps: [
            "Type the addresses, separated by blank lines.",
            "Pick the Avery template and skip any used labels.",
            "Download the PDF and print at actual size."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each label is placed at the template's exact positions in points, and the text is shrunk to fit inside the label." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/gantt-chart-maker","/browser-fingerprint-viewer"],
    },
    "/gantt-chart-maker": {
        toolName: "Gantt Chart Maker",
        pagePath: "/gantt-chart-maker",
        what: "Type tasks with dates and durations and get a Gantt chart as SVG or PNG.",
        steps: [
            "List tasks as name, start date, end date or days.",
            "Add an optional group to colour them.",
            "Download the chart as SVG or PNG."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Tasks are placed on a day scale with one bar per task, coloured by group, and drawn as SVG." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/browser-fingerprint-viewer","/pixel-art-editor"],
    },
    "/browser-fingerprint-viewer": {
        toolName: "Browser Fingerprint Viewer",
        pagePath: "/browser-fingerprint-viewer",
        what: "See what your browser reveals to every website it visits.",
        steps: [
            "Open the page.",
            "Review the signals in each group.",
            "Compare with other browsers or private mode."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The page reads the same values trackers use (user agent, screen, time zone, canvas and WebGL rendering, fonts) and estimates how identifying they are together." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pixel-art-editor","/font-preview"],
    },
    "/pixel-art-editor": {
        toolName: "Pixel Art Editor",
        pagePath: "/pixel-art-editor",
        what: "Draw pixel art on a grid with pen, fill and eyedropper, and export a crisp PNG.",
        steps: [
            "Choose a canvas size.",
            "Draw with the pen, fill and eyedropper.",
            "Export a PNG at 1×, 8× or 16×."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pixels are stored in a grid and exported with nearest-neighbour scaling so edges stay sharp." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/font-preview","/font-pairing"],
    },
    "/font-preview": {
        toolName: "Font Preview",
        pagePath: "/font-preview",
        what: "Preview text in installed fonts or font files you load, at several sizes.",
        steps: [
            "Type the sample text.",
            "Load font files or type an installed font name.",
            "Compare them at several sizes."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Font files are loaded with the FontFace API straight from your disk and never uploaded." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/font-pairing","/word-cloud-generator"],
    },
    "/font-pairing": {
        toolName: "Font Pairing",
        pagePath: "/font-pairing",
        what: "Try heading and body font combinations with a type scale and copy the CSS.",
        steps: [
            "Pick a suggested pair or choose two fonts.",
            "Set the scale and body size.",
            "Copy the CSS."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Heading sizes follow a modular scale: the body size multiplied by the ratio once, twice and three times." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/word-cloud-generator","/typing-speed-test"],
    },
    "/word-cloud-generator": {
        toolName: "Word Cloud Generator",
        pagePath: "/word-cloud-generator",
        what: "Turn text into a word cloud where frequent words are bigger.",
        steps: [
            "Paste your text.",
            "Pick the number of words, colours and shape.",
            "Download the PNG."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Words are counted without common stop words and placed largest first along a spiral, skipping spots that would overlap." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/typing-speed-test","/rich-text-to-markdown"],
    },
    "/typing-speed-test": {
        toolName: "Typing Speed Test",
        pagePath: "/typing-speed-test",
        what: "Measure your typing speed in words per minute and your accuracy.",
        steps: [
            "Pick 30, 60 or 120 seconds.",
            "Start typing the text shown.",
            "See your WPM and accuracy."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "WPM counts correctly typed characters divided by five per minute; accuracy is correct keystrokes over all keystrokes." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/rich-text-to-markdown","/css-playground"],
    },
    "/rich-text-to-markdown": {
        toolName: "Rich Text To Markdown",
        pagePath: "/rich-text-to-markdown",
        what: "Paste formatted text from Docs, Word or the web and get clean Markdown.",
        steps: [
            "Paste rich text into the left box.",
            "Check the Markdown on the right.",
            "Copy it."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The pasted HTML is converted to Markdown headings, lists, links, bold, italics and tables in the browser." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-playground","/virtual-piano"],
    },
    "/css-playground": {
        toolName: "CSS Playground",
        pagePath: "/css-playground",
        what: "Write HTML and CSS and see the result live in a sandboxed preview.",
        steps: [
            "Edit the HTML.",
            "Edit the CSS.",
            "Watch the preview update."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The code is rendered in a sandboxed iframe with scripts disabled, refreshed as you type." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/virtual-piano","/text-to-speech"],
    },
    "/virtual-piano": {
        toolName: "Virtual Piano",
        pagePath: "/virtual-piano",
        what: "Play the piano with your mouse, touch screen or computer keyboard.",
        steps: [
            "Click or tap the keys, or use your keyboard.",
            "Change the octave and sound.",
            "Play."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each key starts Web Audio oscillators at the equal-tempered frequency with a short attack and release." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-to-speech","/sound-level-meter"],
    },
    "/text-to-speech": {
        toolName: "Text To Speech",
        pagePath: "/text-to-speech",
        what: "Read text aloud with your device's voices, with speed and pitch control.",
        steps: [
            "Type or paste text.",
            "Choose a voice, speed and pitch.",
            "Press Speak."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser's Speech Synthesis API reads the text sentence by sentence with the voices installed on your device." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/sound-level-meter","/hearing-test"],
    },
    "/sound-level-meter": {
        toolName: "Sound Level Meter",
        pagePath: "/sound-level-meter",
        what: "Measure noise with your microphone and see the level in decibels.",
        steps: [
            "Press Start and allow the microphone.",
            "Watch the level, minimum, average and maximum.",
            "Adjust the calibration if you have a reference meter."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The microphone signal's RMS level in dBFS is shifted by a calibration offset to estimate sound pressure level." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/hearing-test","/guitar-tuner"],
    },
    "/hearing-test": {
        toolName: "Hearing Test",
        pagePath: "/hearing-test",
        what: "Check which frequencies you can hear in each ear, using headphones.",
        steps: [
            "Put on headphones and set a comfortable volume.",
            "Answer whether you hear each tone.",
            "Read your results for both ears."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pure tones from 250 Hz to 15 kHz are played to one ear at a time, getting louder until you hear them." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/guitar-tuner","/drum-machine"],
    },
    "/guitar-tuner": {
        toolName: "Guitar Tuner",
        pagePath: "/guitar-tuner",
        what: "Tune guitar, bass or ukulele with your microphone.",
        steps: [
            "Pick the tuning.",
            "Press Start and play one string.",
            "Tighten or loosen until the needle is centred."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Autocorrelation finds the pitch of the microphone signal and the nearest string's target note is shown in cents." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/drum-machine","/image-viewer"],
    },
    "/drum-machine": {
        toolName: "Drum Machine",
        pagePath: "/drum-machine",
        what: "Program beats on a 16-step sequencer with synthesized drums.",
        steps: [
            "Click steps to turn drums on or off.",
            "Set the tempo and swing.",
            "Press Play."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Kick, snare, claps, hats and toms are synthesized with Web Audio oscillators and filtered noise, scheduled ahead for tight timing." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-viewer","/image-compare"],
    },
    "/image-viewer": {
        toolName: "Image Viewer",
        pagePath: "/image-viewer",
        what: "View images with zoom, pan, rotate and flip, and browse several at once.",
        steps: [
            "Drop one or more images.",
            "Zoom with the wheel, drag to pan.",
            "Use the arrow keys to browse."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Images are shown from local object URLs; zoom, rotation and flipping are CSS transforms, so nothing is re-encoded." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-compare","/base64-to-image"],
    },
    "/image-compare": {
        toolName: "Image Compare",
        pagePath: "/image-compare",
        what: "Compare two images with a slider, side by side, blinking or a difference map.",
        steps: [
            "Drop the before and after images.",
            "Pick a comparison mode.",
            "Drag the slider or read the difference score."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The difference map compares every pixel's colour and highlights changes in red, with the share of changed pixels." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/base64-to-image","/read-pdf-aloud"],
    },
    "/base64-to-image": {
        toolName: "BASE64 To Image",
        pagePath: "/base64-to-image",
        what: "Paste a Base64 string or data URL to preview and download the image.",
        steps: [
            "Paste Base64 or a data: URL.",
            "Check the preview and type.",
            "Download the image."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The Base64 is decoded in the browser and the file type is detected from its first bytes." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/read-pdf-aloud","/social-image-maker"],
    },
    "/read-pdf-aloud": {
        toolName: "Read PDF Aloud",
        pagePath: "/read-pdf-aloud",
        what: "Listen to a PDF read aloud with the current paragraph highlighted.",
        steps: [
            "Choose a text-based PDF.",
            "Pick a voice and speed.",
            "Press Play, or click a paragraph to start there."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "pdf.js extracts the text into paragraphs and the browser's speech synthesis reads them one after another." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/social-image-maker","/quote-card-maker"],
    },
    "/link-in-bio-builder": {
        toolName: "Link In Bio Builder",
        pagePath: "/link-in-bio-builder",
        what: "Build a simple link-in-bio page as a single HTML file you can host anywhere.",
        steps: [
            "Enter your name, bio and links.",
            "Pick the theme and accent.",
            "Press Run and save the HTML as index.html."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A self-contained HTML page with your links is generated; host it on GitHub Pages, Netlify or any static host." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: [],
    },
    "/exif-editor": {
        toolName: "EXIF Editor",
        pagePath: "/exif-editor",
        what: "Edit the description, artist, copyright and dates stored in a JPG photo.",
        steps: [
            "Choose a JPG photo.",
            "Fill in the fields to change; type - to clear one.",
            "Download the edited photo."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A new EXIF block is written into the JPG without re-encoding the image. GPS and other camera data are dropped; camera make, model and orientation are kept unless you remove them." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: [],
    },
    "/pdf-to-png": {
        toolName: "PDF To PNG",
        pagePath: "/pdf-to-png",
        what: "Convert PDF pages to PNG images.",
        steps: [
            "Choose a PDF.",
            "Pick the resolution and pages.",
            "Download the images (a ZIP for more than 12)."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "pdf.js renders each page in the browser at the chosen DPI and the canvas is encoded as an image." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-to-jpg","/pdf-to-webp"],
    },
    "/pdf-to-jpg": {
        toolName: "PDF To JPG",
        pagePath: "/pdf-to-jpg",
        what: "Convert PDF pages to JPG images.",
        steps: [
            "Choose a PDF.",
            "Pick the resolution and pages.",
            "Download the images (a ZIP for more than 12)."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "pdf.js renders each page in the browser at the chosen DPI and the canvas is encoded as an image." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-to-webp","/pdf-to-images"],
    },
    "/pdf-to-webp": {
        toolName: "PDF To WEBP",
        pagePath: "/pdf-to-webp",
        what: "Convert PDF pages to WebP images.",
        steps: [
            "Choose a PDF.",
            "Pick the resolution and pages.",
            "Download the images (a ZIP for more than 12)."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "pdf.js renders each page in the browser at the chosen DPI and the canvas is encoded as an image." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-to-images","/pdf-to-long-image"],
    },
    "/pdf-to-images": {
        toolName: "PDF To Images",
        pagePath: "/pdf-to-images",
        what: "Turn every PDF page into PNG, JPG or WebP images.",
        steps: [
            "Choose a PDF.",
            "Pick the resolution and pages.",
            "Download the images (a ZIP for more than 12)."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "pdf.js renders each page in the browser at the chosen DPI and the canvas is encoded as an image." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-to-long-image","/rasterize-pdf"],
    },
    "/pdf-to-long-image": {
        toolName: "PDF To Long Image",
        pagePath: "/pdf-to-long-image",
        what: "Stack PDF pages into one tall image.",
        steps: [
            "Choose a PDF.",
            "Pick the resolution and gap.",
            "Download the long image."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each page is rendered by pdf.js and drawn one below another on a single canvas." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/rasterize-pdf","/pdf-scan-effect"],
    },
    "/rasterize-pdf": {
        toolName: "Rasterize PDF",
        pagePath: "/rasterize-pdf",
        what: "Flatten a PDF so every page becomes an image.",
        steps: [
            "Choose a PDF.",
            "Pick the resolution.",
            "Download the flattened PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pages are rendered to images with pdf.js and placed into a new PDF with pdf-lib, which removes selectable text, forms and layers." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-scan-effect","/pdf-to-markdown"],
    },
    "/pdf-scan-effect": {
        toolName: "PDF Scan Effect",
        pagePath: "/pdf-scan-effect",
        what: "Make a PDF look like it was printed and scanned.",
        steps: [
            "Choose a PDF.",
            "Set the tilt, noise and colour.",
            "Download the scanned-look PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each rendered page is tilted slightly, toned like paper, softened and given film noise, then saved as a JPEG page." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-to-markdown","/pdf-to-html"],
    },
    "/pdf-to-markdown": {
        toolName: "PDF To Markdown",
        pagePath: "/pdf-to-markdown",
        what: "Convert PDF text to Markdown with headings and lists.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Copy or download the Markdown."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "pdf.js reads positioned text; lines are grouped, larger or bold lines become headings, bullets become lists and paragraphs are rejoined." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-to-html","/pdf-to-csv"],
    },
    "/pdf-to-html": {
        toolName: "PDF To HTML",
        pagePath: "/pdf-to-html",
        what: "Convert a PDF to clean, semantic HTML.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Download the HTML file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text is grouped into headings, paragraphs and lists from font sizes and positions, and written as readable HTML." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-to-csv","/pdf-table-extractor"],
    },
    "/pdf-to-csv": {
        toolName: "PDF To CSV",
        pagePath: "/pdf-to-csv",
        what: "Extract tables from a PDF into a CSV file.",
        steps: [
            "Choose a PDF with tables.",
            "Pick the pages.",
            "Download the CSV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Lines with several text runs are split into columns by clustering their x positions across the page." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-table-extractor","/pdf-to-epub"],
    },
    "/pdf-table-extractor": {
        toolName: "PDF Table Extractor",
        pagePath: "/pdf-table-extractor",
        what: "Pull tables out of PDFs as CSV for Excel or Sheets.",
        steps: [
            "Choose a PDF.",
            "Choose the pages with tables.",
            "Download the CSV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text positions from pdf.js are grouped into rows by baseline and into columns by shared left edges." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-to-epub","/pdf-to-docx"],
    },
    "/pdf-to-epub": {
        toolName: "PDF To EPUB",
        pagePath: "/pdf-to-epub",
        what: "Convert a text PDF into a reflowable EPUB e-book.",
        steps: [
            "Choose a text-based PDF.",
            "Set the title.",
            "Download the EPUB."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Headings split the text into chapters, which are written as XHTML files in an EPUB 3 package with a table of contents." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-to-docx","/pdf-to-pptx"],
    },
    "/pdf-to-docx": {
        toolName: "PDF To DOCX",
        pagePath: "/pdf-to-docx",
        what: "Convert PDF text to an editable Word document.",
        steps: [
            "Choose a text-based PDF.",
            "Press Run.",
            "Open the DOCX in Word, LibreOffice or Google Docs."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Headings, paragraphs and list items are detected from the PDF text and written as a Word document with heading styles." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-to-pptx","/redact-pdf"],
    },
    "/pdf-to-pptx": {
        toolName: "PDF To PPTX",
        pagePath: "/pdf-to-pptx",
        what: "Turn PDF pages into PowerPoint slides.",
        steps: [
            "Choose a PDF.",
            "Pick the resolution.",
            "Download the PPTX."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each page is rendered to an image and placed as a full-slide picture in a new PowerPoint file sized to the page." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/redact-pdf","/pdf-to-png"],
    },
    "/redact-pdf": {
        toolName: "Redact PDF",
        pagePath: "/redact-pdf",
        what: "Permanently black out words, emails and phone numbers in a PDF.",
        steps: [
            "Choose a PDF.",
            "List the words, and turn on email or phone redaction.",
            "Download the redacted PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Matches are located in the PDF text, every page is rendered to an image with black boxes over them, and the image pages replace the originals so no hidden text remains." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-to-png","/pdf-to-jpg"],
    },
    "/protect-pdf": {
        toolName: "Protect PDF",
        pagePath: "/protect-pdf",
        what: "Add a password to a PDF with AES encryption.",
        steps: [
            "Choose a PDF.",
            "Type a password twice and choose the permissions.",
            "Download the protected PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The file is encrypted with the PDF standard security handler (AES-128, revision 4) in the browser; the password never leaves this device." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/sign-pdf","/pdf-letterhead-overlay"],
    },
    "/unlock-pdf": {
        toolName: "Unlock PDF",
        pagePath: "/unlock-pdf",
        what: "Remove the password from a PDF you can open.",
        steps: [
            "Choose the protected PDF.",
            "Enter its password.",
            "Download the unlocked copy."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The password unlocks the file key, every string and stream is decrypted and the file is saved without encryption. Files with compressed object streams are rebuilt as images." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-letterhead-overlay","/pdf-bookmarks-editor"],
    },
    "/change-pdf-password": {
        toolName: "Change PDF Password",
        pagePath: "/change-pdf-password",
        what: "Change or remove the password of a PDF.",
        steps: [
            "Choose the PDF.",
            "Enter the current and new passwords.",
            "Download the updated PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The file is decrypted with the current password and encrypted again with the new one using AES-128." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-bookmarks-editor","/split-pdf-by-bookmarks"],
    },
    "/restrict-pdf-permissions": {
        toolName: "Restrict PDF Permissions",
        pagePath: "/restrict-pdf-permissions",
        what: "Block printing, copying or editing of a PDF while keeping it open to read.",
        steps: [
            "Choose a PDF.",
            "Set an owner password and choose what to block.",
            "Download the restricted PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The PDF is encrypted with an empty open password and permission flags; compliant viewers enforce the limits." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/split-pdf-by-bookmarks","/pdf-page-organizer"],
    },
    "/sign-pdf": {
        toolName: "Sign PDF",
        pagePath: "/sign-pdf",
        what: "Place your signature image on a PDF.",
        steps: [
            "Choose the PDF and your signature image (PNG or JPG).",
            "Pick the page and position.",
            "Download the signed PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The signature image is embedded and drawn on the chosen pages with pdf-lib, with an optional name and date line." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-page-organizer","/html-to-pdf"],
    },
    "/pdf-letterhead-overlay": {
        toolName: "PDF Letterhead Overlay",
        pagePath: "/pdf-letterhead-overlay",
        what: "Put your letterhead PDF behind every page of a document.",
        steps: [
            "Choose the document, then the letterhead PDF.",
            "Pick the pages and layer.",
            "Download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The letterhead's first page (and second page for later pages, if it has one) is embedded as a form XObject and drawn under each page's content." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/html-to-pdf","/docx-to-pdf"],
    },
    "/pdf-bookmarks-editor": {
        toolName: "PDF Bookmarks Editor",
        pagePath: "/pdf-bookmarks-editor",
        what: "Add a bookmark outline to a PDF.",
        steps: [
            "Choose a PDF.",
            "Write one bookmark per line, e.g. Chapter 1 | 3.",
            "Download the bookmarked PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The lines are parsed into a nested outline and written as the PDF's /Outlines tree, with the viewer set to show bookmarks." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/docx-to-pdf","/pptx-to-pdf"],
    },
    "/split-pdf-by-bookmarks": {
        toolName: "Split PDF By Bookmarks",
        pagePath: "/split-pdf-by-bookmarks",
        what: "Split a PDF into one file per top-level bookmark.",
        steps: [
            "Choose a PDF that has bookmarks.",
            "Press Run.",
            "Download the chapter PDFs."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "pdf.js resolves each top-level bookmark to its page, and pdf-lib copies the pages between bookmarks into separate files." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pptx-to-pdf","/heic-to-pdf"],
    },
    "/pdf-page-organizer": {
        toolName: "PDF Page Organizer",
        pagePath: "/pdf-page-organizer",
        what: "Reorder, rotate and delete PDF pages in one step.",
        steps: [
            "Choose a PDF.",
            "List the pages in the new order; add r, l or u to rotate and x to delete.",
            "Download the organised PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pages are copied in the order given, rotated by 90° (r), -90° (l) or 180° (u); pages not listed are dropped." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/heic-to-pdf","/protect-pdf"],
    },
    "/html-to-pdf": {
        toolName: "HTML To PDF",
        pagePath: "/html-to-pdf",
        what: "Convert an HTML file to a PDF using your browser's layout.",
        steps: [
            "Choose an .html file.",
            "Pick paper size, orientation and margin.",
            "Download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The HTML (with scripts removed) is laid out off-screen by the browser, captured as an image and cut into PDF pages." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/protect-pdf","/unlock-pdf"],
    },
    "/docx-to-pdf": {
        toolName: "DOCX To PDF",
        pagePath: "/docx-to-pdf",
        what: "Convert Word documents to PDF in your browser.",
        steps: [
            "Choose a .docx file.",
            "Pick paper size and margins.",
            "Download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The document's headings, paragraphs, lists and tables are converted to HTML, laid out by the browser and paged into a PDF." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/unlock-pdf","/change-pdf-password"],
    },
    "/pptx-to-pdf": {
        toolName: "PPTX To PDF",
        pagePath: "/pptx-to-pdf",
        what: "Convert PowerPoint slide text into a PDF handout.",
        steps: [
            "Choose a .pptx file.",
            "Pick the paper size.",
            "Download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each slide's title and text are read from the PPTX XML and laid out as one landscape page per slide." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/change-pdf-password","/restrict-pdf-permissions"],
    },
    "/heic-to-pdf": {
        toolName: "HEIC To PDF",
        pagePath: "/heic-to-pdf",
        what: "Combine iPhone HEIC photos into a PDF.",
        steps: [
            "Choose HEIC photos.",
            "Pick the page size.",
            "Download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser's own HEIC decoder reads each photo, which is embedded as a JPEG page. This needs Safari, or Chrome or Edge on a device with HEVC support." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/restrict-pdf-permissions","/sign-pdf"],
    },
    "/heic-to-jpg": {
        toolName: "HEIC To JPG",
        pagePath: "/heic-to-jpg",
        what: "Convert iPhone HEIC photos to JPG.",
        steps: [
            "Choose HEIC photos.",
            "Set the quality.",
            "Download the JPGs."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser's built-in HEIC decoder reads the photo and the canvas encodes JPG. Works in Safari, and in Chrome or Edge with HEVC support." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/heic-to-png","/heic-to-webp"],
    },
    "/heic-to-png": {
        toolName: "HEIC To PNG",
        pagePath: "/heic-to-png",
        what: "Convert HEIC photos to lossless PNG.",
        steps: [
            "Choose HEIC photos.",
            "Press Run.",
            "Download the PNGs."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the HEIC image and saves it as PNG. Works in Safari, and in Chrome or Edge with HEVC support." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/heic-to-webp","/heic-to-jpg"],
    },
    "/heic-to-webp": {
        toolName: "HEIC To WEBP",
        pagePath: "/heic-to-webp",
        what: "Convert HEIC photos to WebP.",
        steps: [
            "Choose HEIC photos.",
            "Set the quality.",
            "Download the WebP files."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the HEIC image and encodes WebP. Works in Safari, and in Chrome or Edge with HEVC support." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/heic-to-jpg","/heic-to-png"],
    },
    "/stitch-screenshots-vertical": {
        toolName: "Stitch Screenshots Vertical",
        pagePath: "/stitch-screenshots-vertical",
        what: "Join screenshots top to bottom into one tall image.",
        steps: [
            "Choose screenshots in order.",
            "Set the gap and background.",
            "Download the stitched image."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Images are scaled to the widest width and drawn one below another on a single canvas." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/stitch-images-horizontal","/photo-collage-maker"],
    },
    "/stitch-images-horizontal": {
        toolName: "Stitch Images Horizontal",
        pagePath: "/stitch-images-horizontal",
        what: "Join images side by side into one wide image.",
        steps: [
            "Choose images in order.",
            "Set the gap and background.",
            "Download the stitched image."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Images are scaled to the tallest height and placed left to right on one canvas." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/photo-collage-maker","/contact-sheet"],
    },
    "/photo-collage-maker": {
        toolName: "Photo Collage Maker",
        pagePath: "/photo-collage-maker",
        what: "Arrange photos in a grid collage.",
        steps: [
            "Choose 2 to 36 photos.",
            "Pick the size, gap and corners.",
            "Download the collage."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Photos are placed in an even grid, each cropped to fill its cell, on a canvas of the chosen size." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/contact-sheet","/image-splitter"],
    },
    "/contact-sheet": {
        toolName: "Contact Sheet",
        pagePath: "/contact-sheet",
        what: "Make a contact sheet of many images with their file names.",
        steps: [
            "Choose the images.",
            "Set the columns and thumbnail size.",
            "Download the sheet."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each image is fitted into a square thumbnail with its file name underneath, in a grid." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-splitter","/poster-splitter"],
    },
    "/image-splitter": {
        toolName: "Image Splitter",
        pagePath: "/image-splitter",
        what: "Split an image into a grid of tiles, for example for Instagram grids.",
        steps: [
            "Choose an image.",
            "Set the rows and columns.",
            "Download the tiles."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is divided into equal rectangles, each saved as its own file." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/poster-splitter","/batch-image-resizer"],
    },
    "/poster-splitter": {
        toolName: "Poster Splitter",
        pagePath: "/poster-splitter",
        what: "Split a large image into printable pages with an overlap for gluing.",
        steps: [
            "Choose a large image.",
            "Set the number of pages and overlap.",
            "Print each tile and glue them together."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cut into a grid; each tile extends into its neighbours by the overlap so the pages can be aligned." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/batch-image-resizer","/batch-image-converter"],
    },
    "/batch-image-resizer": {
        toolName: "Batch Image Resizer",
        pagePath: "/batch-image-resizer",
        what: "Resize many images at once by size or percentage.",
        steps: [
            "Choose the images.",
            "Set the options.",
            "Download the results (a ZIP for more than 12)."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every image is resampled with the browser's high-quality scaler and re-encoded." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/batch-image-converter","/batch-image-compressor"],
    },
    "/batch-image-converter": {
        toolName: "Batch Image Converter",
        pagePath: "/batch-image-converter",
        what: "Convert many images to PNG, JPG or WebP at once.",
        steps: [
            "Choose the images.",
            "Set the options.",
            "Download the results (a ZIP for more than 12)."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each image is decoded and re-encoded in the chosen format by the browser." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/batch-image-compressor","/batch-image-rotate"],
    },
    "/batch-image-compressor": {
        toolName: "Batch Image Compressor",
        pagePath: "/batch-image-compressor",
        what: "Compress many images at once.",
        steps: [
            "Choose the images.",
            "Set the options.",
            "Download the results (a ZIP for more than 12)."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Images are re-encoded at the chosen quality, and shrunk if larger than the maximum side; metadata is dropped." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/batch-image-rotate","/batch-crop-to-ratio"],
    },
    "/batch-image-rotate": {
        toolName: "Batch Image Rotate",
        pagePath: "/batch-image-rotate",
        what: "Rotate or flip many images at once.",
        steps: [
            "Choose the images.",
            "Set the options.",
            "Download the results (a ZIP for more than 12)."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each image is turned in quarter steps on a canvas, so there is no quality loss from interpolation." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/batch-crop-to-ratio","/batch-image-transform"],
    },
    "/batch-crop-to-ratio": {
        toolName: "Batch Crop To Ratio",
        pagePath: "/batch-crop-to-ratio",
        what: "Crop many images to the same aspect ratio.",
        steps: [
            "Choose the images.",
            "Set the options.",
            "Download the results (a ZIP for more than 12)."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The largest area with the ratio is cut from each image at the chosen anchor." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/batch-image-transform","/compress-image-to-size"],
    },
    "/batch-image-transform": {
        toolName: "Batch Image Transform",
        pagePath: "/batch-image-transform",
        what: "Apply a chain of filters to many images, like grayscale then resize.",
        steps: [
            "Choose the images.",
            "Set the options.",
            "Download the results (a ZIP for more than 12)."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each step names one of the site's pixel filters (grayscale, sepia, blur radius=3, crop-ratio ratio=16:9, resize maxSide=800 and more) and they run in order on every image." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/compress-image-to-size","/image-overlay"],
    },
    "/compress-image-to-size": {
        toolName: "Compress Image To Size",
        pagePath: "/compress-image-to-size",
        what: "Compress an image to a target size such as 100 KB.",
        steps: [
            "Choose an image.",
            "Enter the target size in KB.",
            "Download the compressed image."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A binary search finds the highest quality that fits; if even low quality is too big, the image is scaled down step by step." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-overlay","/add-logo-to-image"],
    },
    "/image-overlay": {
        toolName: "Image Overlay",
        pagePath: "/image-overlay",
        what: "Layer one image over another with opacity and blend modes.",
        steps: [
            "Choose the base image, then the overlay.",
            "Set size, opacity and blend.",
            "Download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The overlay is scaled, positioned and drawn with the chosen alpha and canvas blend mode." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/add-logo-to-image","/image-watermark"],
    },
    "/add-logo-to-image": {
        toolName: "Add Logo To Image",
        pagePath: "/add-logo-to-image",
        what: "Put your logo on a photo in any corner.",
        steps: [
            "Choose the photo, then the logo (PNG with transparency works best).",
            "Set size, position and opacity.",
            "Download the branded image."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The logo is scaled relative to the photo width and drawn at the chosen corner with a margin." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-watermark","/add-text-to-image"],
    },
    "/image-watermark": {
        toolName: "Image Watermark",
        pagePath: "/image-watermark",
        what: "Watermark images with text or a logo, single or tiled.",
        steps: [
            "Choose a photo (and optionally a logo as the second file).",
            "Type the text and pick the style.",
            "Download the watermarked image."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text (or the logo) is drawn semi-transparently at a corner, or repeated diagonally across the whole image." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/add-text-to-image","/add-caption-to-image"],
    },
    "/add-text-to-image": {
        toolName: "Add Text To Image",
        pagePath: "/add-text-to-image",
        what: "Write text on an image with outline, colour and position.",
        steps: [
            "Choose an image.",
            "Type the text and style it.",
            "Download the image."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text is wrapped to the image width and drawn on a canvas with an optional outline and box." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/add-caption-to-image","/meme-generator"],
    },
    "/add-caption-to-image": {
        toolName: "Add Caption To Image",
        pagePath: "/add-caption-to-image",
        what: "Add a caption bar above or below a photo.",
        steps: [
            "Choose a photo.",
            "Type the caption.",
            "Download the captioned image."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A solid bar is added above or below the photo and the caption is wrapped and centred inside it." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/meme-generator","/image-dpi-changer"],
    },
    "/meme-generator": {
        toolName: "Meme Generator",
        pagePath: "/meme-generator",
        what: "Make classic memes with top and bottom text.",
        steps: [
            "Choose an image.",
            "Type the top and bottom text.",
            "Download the meme."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text is drawn in a bold Impact-style font with a black outline, wrapped to fit the width." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-dpi-changer","/image-steganography"],
    },
    "/image-dpi-changer": {
        toolName: "Image DPI Changer",
        pagePath: "/image-dpi-changer",
        what: "Change the DPI stored in PNG and JPG files without resampling.",
        steps: [
            "Choose PNG or JPG images.",
            "Pick the DPI.",
            "Download the updated files."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Only the resolution field changes: the PNG pHYs chunk or the JPEG JFIF density. The pixels and quality stay the same." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-steganography","/app-icon-generator"],
    },
    "/image-steganography": {
        toolName: "Image Steganography",
        pagePath: "/image-steganography",
        what: "Hide a secret text message inside an image, or reveal one.",
        steps: [
            "Choose an image.",
            "Type a message (or switch to reveal).",
            "Download the PNG that carries the message."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The message is stored in the lowest bit of each red, green and blue value after a short header, which is invisible to the eye. Saving as JPG destroys it." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/app-icon-generator","/passport-photo-maker"],
    },
    "/app-icon-generator": {
        toolName: "App Icon Generator",
        pagePath: "/app-icon-generator",
        what: "Generate iOS, Android and web app icons from one image.",
        steps: [
            "Choose a square image of at least 1024 px.",
            "Set the background and padding.",
            "Download the ZIP of icons."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is drawn at every size iOS, Android and browsers ask for, plus a multi-size favicon.ico and a manifest snippet." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/passport-photo-maker","/image-to-svg-tracer"],
    },
    "/passport-photo-maker": {
        toolName: "Passport Photo Maker",
        pagePath: "/passport-photo-maker",
        what: "Make passport and visa photos at the right size, with a 6×4 print sheet.",
        steps: [
            "Choose a front-facing photo on a plain background.",
            "Pick the size and adjust zoom and position.",
            "Download the photo and the print sheet."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The photo is cropped to the official size at 600 DPI and tiled onto a 6×4 inch sheet for printing." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-to-svg-tracer","/stitch-screenshots-vertical"],
    },
    "/image-to-svg-tracer": {
        toolName: "Image To SVG Tracer",
        pagePath: "/image-to-svg-tracer",
        what: "Convert logos, icons and pixel art into SVG vector files.",
        steps: [
            "Choose a logo, icon or pixel-art image.",
            "Set colours and detail.",
            "Download the SVG."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Colours are reduced and runs of same-coloured pixels are merged into filled rectangles, grouped into one path per colour." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/stitch-screenshots-vertical","/stitch-images-horizontal"],
    },
    "/signature-extractor": {
        toolName: "Signature Extractor",
        pagePath: "/signature-extractor",
        what: "Turn a photo of a signature into a clean transparent PNG.",
        steps: [
            "Photograph or scan the signature on white paper.",
            "Adjust the threshold until the paper disappears.",
            "Download the transparent PNG."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pixels lighter than the threshold become transparent with a soft edge, the ink can be recoloured and the result is cropped to the signature." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/screenshot-studio"],
    },
    "/screenshot-studio": {
        toolName: "Screenshot Studio",
        pagePath: "/screenshot-studio",
        what: "Make screenshots look polished with a gradient background, padding, rounded corners and shadow.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The screenshot gets rounded corners and a soft shadow and is placed on a diagonal gradient with padding." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/signature-extractor"],
    },
    "/images-to-gif": {
        toolName: "Images To GIF",
        pagePath: "/images-to-gif",
        what: "Turn a set of images into an animated GIF.",
        steps: [
            "Choose images in playback order.",
            "Set the delay, size and colours.",
            "Download the animated GIF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each image is drawn to the same frame size, a shared 256-colour palette is built from all frames and the GIF is LZW-encoded in the browser." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/gif-maker","/jpg-to-gif"],
    },
    "/gif-maker": {
        toolName: "GIF Maker",
        pagePath: "/gif-maker",
        what: "Make animated GIFs from photos or screenshots.",
        steps: [
            "Choose the frames in order.",
            "Pick the speed and size.",
            "Download the GIF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Frames are scaled to one size, quantised to a common palette and encoded as a looping GIF, all on this device." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/jpg-to-gif","/png-to-gif"],
    },
    "/jpg-to-gif": {
        toolName: "JPG To GIF",
        pagePath: "/jpg-to-gif",
        what: "Convert JPG photos to GIF images.",
        steps: [
            "Choose JPG files.",
            "Pick the colour count.",
            "Download the GIFs."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each photo is reduced to a palette of up to 256 colours and saved as a GIF." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/png-to-gif","/gif-frame-extractor"],
    },
    "/png-to-gif": {
        toolName: "PNG To GIF",
        pagePath: "/png-to-gif",
        what: "Convert PNG images to GIF.",
        steps: [
            "Choose PNG files.",
            "Pick the background and colours.",
            "Download the GIFs."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Transparent areas are flattened onto the background colour and the image is saved with a palette of up to 256 colours." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/gif-frame-extractor","/gif-speed-changer"],
    },
    "/gif-frame-extractor": {
        toolName: "GIF Frame Extractor",
        pagePath: "/gif-frame-extractor",
        what: "Split an animated GIF into PNG frames.",
        steps: [
            "Choose an animated GIF.",
            "Press Run.",
            "Download the frames (a ZIP for more than 12)."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The GIF is decoded in the browser, applying each frame's disposal and transparency, and every full frame is saved as PNG." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/gif-speed-changer","/gif-resizer-optimizer"],
    },
    "/gif-speed-changer": {
        toolName: "GIF Speed Changer",
        pagePath: "/gif-speed-changer",
        what: "Speed up or slow down an animated GIF without losing quality.",
        steps: [
            "Choose a GIF.",
            "Enter a speed such as 50% or 200%.",
            "Download the new GIF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Only the frame delays in the GIF's control blocks are rewritten, so the pictures are untouched." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/gif-resizer-optimizer","/add-text-to-gif"],
    },
    "/gif-resizer-optimizer": {
        toolName: "GIF Resizer Optimizer",
        pagePath: "/gif-resizer-optimizer",
        what: "Resize animated GIFs and shrink them by reducing colours or frames.",
        steps: [
            "Choose a GIF.",
            "Set the width, colours and frames to keep.",
            "Download the smaller GIF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Frames are decoded, box-downscaled, optionally thinned (merging their delays) and re-encoded with a smaller palette." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/add-text-to-gif","/images-to-gif"],
    },
    "/add-text-to-gif": {
        toolName: "Add Text To GIF",
        pagePath: "/add-text-to-gif",
        what: "Add a meme-style caption to every frame of a GIF.",
        steps: [
            "Choose a GIF.",
            "Type the caption and pick the style.",
            "Download the captioned GIF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each decoded frame is drawn to a canvas, the outlined caption is painted on top and the frames are re-encoded with their original timing." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/images-to-gif","/gif-maker"],
    },
    "/extract-audio-from-video": {
        toolName: "Extract Audio From Video",
        pagePath: "/extract-audio-from-video",
        what: "Pull the soundtrack out of a video as an MP3 file.",
        steps: [
            "Choose a video.",
            "Pick the MP3 quality.",
            "Download the MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the video's audio track and an MP3 encoder (LAME) compresses it, all on this device." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: [],
    },
    "/trim-video": {
        toolName: "Trim Video",
        pagePath: "/trim-video",
        what: "Cut a video to a start and end time.",
        steps: [
            "Choose a video.",
            "Adjust the settings.",
            "Press Render video, then download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Only the chosen range is played and recorded. Rendering redraws each frame on a canvas while the video plays and records it with MediaRecorder, so it takes as long as the output." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/crop-video","/rotate-flip-video"],
    },
    "/crop-video": {
        toolName: "Crop Video",
        pagePath: "/crop-video",
        what: "Crop a video to 16:9, 9:16, 1:1, 4:5 or custom edges.",
        steps: [
            "Choose a video.",
            "Adjust the settings.",
            "Press Render video, then download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The chosen area of each frame is drawn to a canvas of that size. Rendering redraws each frame on a canvas while the video plays and records it with MediaRecorder, so it takes as long as the output." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/rotate-flip-video","/resize-video"],
    },
    "/rotate-flip-video": {
        toolName: "Rotate Flip Video",
        pagePath: "/rotate-flip-video",
        what: "Rotate a video 90°, 180° or 270°, or mirror it.",
        steps: [
            "Choose a video.",
            "Adjust the settings.",
            "Press Render video, then download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each frame is rotated and flipped on a canvas, swapping width and height for quarter turns. Rendering redraws each frame on a canvas while the video plays and records it with MediaRecorder, so it takes as long as the output." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/resize-video","/mute-video"],
    },
    "/resize-video": {
        toolName: "Resize Video",
        pagePath: "/resize-video",
        what: "Scale videos down to 1080p, 720p, 480p or 360p.",
        steps: [
            "Choose a video.",
            "Adjust the settings.",
            "Press Render video, then download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Frames are scaled so the longest side fits the chosen size, keeping the aspect ratio. Rendering redraws each frame on a canvas while the video plays and records it with MediaRecorder, so it takes as long as the output." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/mute-video","/video-volume-booster"],
    },
    "/mute-video": {
        toolName: "Mute Video",
        pagePath: "/mute-video",
        what: "Remove the sound from a video.",
        steps: [
            "Choose a video.",
            "Adjust the settings.",
            "Press Render video, then download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Only the picture is recorded, so the output has no audio track. Rendering redraws each frame on a canvas while the video plays and records it with MediaRecorder, so it takes as long as the output." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/video-volume-booster","/video-speed-changer"],
    },
    "/video-volume-booster": {
        toolName: "Video Volume Booster",
        pagePath: "/video-volume-booster",
        what: "Make a quiet video louder, or turn it down.",
        steps: [
            "Choose a video.",
            "Adjust the settings.",
            "Press Render video, then download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The audio runs through a Web Audio gain node; boosts pass a limiter at -1 dB so they do not clip. Rendering redraws each frame on a canvas while the video plays and records it with MediaRecorder, so it takes as long as the output." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/video-speed-changer","/video-looper"],
    },
    "/video-speed-changer": {
        toolName: "Video Speed Changer",
        pagePath: "/video-speed-changer",
        what: "Speed up or slow down a video from 0.25× to 4×.",
        steps: [
            "Choose a video.",
            "Adjust the settings.",
            "Press Render video, then download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The video plays at the chosen rate while it is recorded; the browser keeps the voice pitch unless you turn that off." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/video-looper","/add-text-to-video"],
    },
    "/video-looper": {
        toolName: "Video Looper",
        pagePath: "/video-looper",
        what: "Repeat a video or a section of it several times.",
        steps: [
            "Choose a video.",
            "Adjust the settings.",
            "Press Render video, then download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The section is played from the start again for each repeat and recorded as one continuous file." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/add-text-to-video","/compress-video"],
    },
    "/add-text-to-video": {
        toolName: "Add Text To Video",
        pagePath: "/add-text-to-video",
        what: "Burn a caption or title into a video.",
        steps: [
            "Choose a video.",
            "Adjust the settings.",
            "Press Render video, then download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The text is drawn with an outline (and an optional box) on every frame before it is recorded. Rendering redraws each frame on a canvas while the video plays and records it with MediaRecorder, so it takes as long as the output." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/compress-video","/video-merger"],
    },
    "/compress-video": {
        toolName: "Compress Video",
        pagePath: "/compress-video",
        what: "Make video files smaller by lowering the resolution and bitrate.",
        steps: [
            "Choose a video.",
            "Adjust the settings.",
            "Press Render video, then download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The video is re-encoded at the chosen size with a bitrate from the quality, or calculated from the target size. Rendering redraws each frame on a canvas while the video plays and records it with MediaRecorder, so it takes as long as the output." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/video-merger","/images-to-video"],
    },
    "/video-merger": {
        toolName: "Video Merger",
        pagePath: "/video-merger",
        what: "Join several videos into one file.",
        steps: [
            "Choose the videos in order.",
            "Pick the output resolution.",
            "Press Render video and download the merged file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The videos play one after another onto one canvas the size of the first, with letterboxing for other shapes, and the sound is recorded too." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/images-to-video","/audiogram-video-maker"],
    },
    "/images-to-video": {
        toolName: "Images To Video",
        pagePath: "/images-to-video",
        what: "Turn photos into a slideshow video with fades and music.",
        steps: [
            "Choose images in order, and optionally a music file.",
            "Set the timing and size.",
            "Press Render video and download it."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each image is drawn for the chosen time with a crossfade into the next, and an optional audio file plays underneath." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audiogram-video-maker","/trim-video"],
    },
    "/audiogram-video-maker": {
        toolName: "Audiogram Video Maker",
        pagePath: "/audiogram-video-maker",
        what: "Turn audio into a video with animated level bars for social media.",
        steps: [
            "Choose an audio file, and optionally a background image.",
            "Set the size, title and colours.",
            "Press Render video and download it."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "An analyser node measures the frequency levels while the audio plays and they are drawn as bars, over an optional background image, then recorded with the sound." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/trim-video","/crop-video"],
    },
    "/video-frame-extractor": {
        toolName: "Video Frame Extractor",
        pagePath: "/video-frame-extractor",
        what: "Save frames from a video as PNG or JPG images.",
        steps: [
            "Choose a video.",
            "Pick which frames to save.",
            "Download the images (or a ZIP for many)."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser seeks to each time, draws the frame at full resolution on a canvas and encodes it." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/video-metadata","/video-thumbnail-grid"],
    },
    "/video-thumbnail-grid": {
        toolName: "Video Thumbnail Grid",
        pagePath: "/video-thumbnail-grid",
        what: "Make a contact-sheet image of evenly spaced video frames.",
        steps: [
            "Choose a video.",
            "Set the grid size.",
            "Download the image."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Frames are sampled evenly across the duration and drawn into a grid with their timestamps." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/video-frame-extractor","/video-metadata"],
    },
    "/video-metadata": {
        toolName: "Video Metadata",
        pagePath: "/video-metadata",
        what: "Show duration, resolution, bitrate, container and codecs of a video file.",
        steps: [
            "Choose a video.",
            "Press Run.",
            "Read the report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "MP4 boxes or the WebM header are read from the file bytes for the container, codecs and creation date, and the browser reports duration and resolution." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/video-thumbnail-grid","/video-frame-extractor"],
    },
    "/audio-tempo-changer": {
        toolName: "Audio Tempo Changer",
        pagePath: "/audio-tempo-changer",
        what: "Speed up or slow down audio without changing its pitch.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "WSOLA time-stretching cuts the audio into overlapping 40 ms windows and re-spaces them, choosing each splice point where the waveforms line up, so pitch is kept." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-pitch-shifter"],
    },
    "/audio-pitch-shifter": {
        toolName: "Audio Pitch Shifter",
        pagePath: "/audio-pitch-shifter",
        what: "Raise or lower the pitch of audio while keeping its length.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The audio is time-stretched by the pitch ratio with WSOLA and then resampled back to the original length, which moves the pitch without changing the tempo." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-tempo-changer"],
    },
    "/audio-joiner": {
        toolName: "Audio Joiner",
        pagePath: "/audio-joiner",
        what: "Join several audio files into one track, with an optional gap or crossfade.",
        steps: [
            "Choose the files in the order to join them.",
            "Set a gap or crossfade.",
            "Download the joined WAV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each file is decoded by the browser at one sample rate and the samples are placed end to end, with a linear crossfade where the clips overlap." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-spectrogram","/audio-to-opus"],
    },
    "/audio-mixer": {
        toolName: "Audio Mixer",
        pagePath: "/audio-mixer",
        what: "Mix several audio tracks into one, with a volume for each.",
        steps: [
            "Choose two or more tracks.",
            "Set a volume for each track.",
            "Download the mixed WAV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Tracks are decoded, scaled by their gain and summed sample by sample; the result is normalised to a -1 dBFS peak so it never clips." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-to-opus","/audio-tag-editor"],
    },
    "/audio-waveform-image": {
        toolName: "Audio Waveform Image",
        pagePath: "/audio-waveform-image",
        what: "Turn an audio file into a waveform PNG image.",
        steps: [
            "Choose an audio file.",
            "Pick the size and colours.",
            "Download the PNG."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The peak level of each column of samples is measured and drawn as a bar, scaled to the loudest point." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-tag-editor","/audio-joiner"],
    },
    "/audio-spectrogram": {
        toolName: "Audio Spectrogram",
        pagePath: "/audio-spectrogram",
        what: "Render a spectrogram image showing frequencies over time.",
        steps: [
            "Choose an audio file.",
            "Pick the size and FFT settings.",
            "Download the PNG."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A Hann-windowed FFT is taken at each column and the magnitude in decibels is mapped to a perceptual colour ramp." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-joiner","/audio-mixer"],
    },
    "/audio-to-opus": {
        toolName: "Audio To OPUS",
        pagePath: "/audio-to-opus",
        what: "Convert audio to small, high-quality Opus files.",
        steps: [
            "Choose an audio file.",
            "Pick a bitrate.",
            "Download the .opus file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser's WebCodecs Opus encoder compresses 48 kHz audio and the packets are wrapped in a standard Ogg container." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-mixer","/audio-waveform-image"],
    },
    "/audio-tag-editor": {
        toolName: "Audio Tag Editor",
        pagePath: "/audio-tag-editor",
        what: "Edit MP3 ID3 tags: title, artist, album, year, track, genre and cover art.",
        steps: [
            "Choose an MP3 (and optionally a JPG or PNG cover).",
            "Fill in the tags.",
            "Download the tagged MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The old ID3v2 tag is removed and a new ID3v2.3 tag with UTF-16 text frames and an optional APIC cover is written in front of the unchanged audio." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-waveform-image","/audio-spectrogram"],
    },
    "/ssh-key-generator": {
        toolName: "SSH Key Generator",
        pagePath: "/ssh-key-generator",
        what: "Generate Ed25519 or RSA SSH key pairs in your browser.",
        steps: [
            "Pick a key type and comment.",
            "Press Run.",
            "Copy the public key to the server and save the private key."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Keys come from the browser's WebCrypto API. The Ed25519 private key is written in OpenSSH format; RSA keys use PKCS#8, which OpenSSH 7.8+ reads." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csr-generator","/certificate-decoder"],
    },
    "/csr-generator": {
        toolName: "Csr Generator",
        pagePath: "/csr-generator",
        what: "Create a certificate signing request and private key for TLS certificates.",
        steps: [
            "Enter the domain and organisation details.",
            "Press Run.",
            "Send the CSR to your certificate authority and keep the private key."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A key pair is generated with WebCrypto, the PKCS#10 request (with subjectAltName) is built in DER and signed with the new private key." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/certificate-decoder","/ssh-key-generator"],
    },
    "/certificate-decoder": {
        toolName: "Certificate Decoder",
        pagePath: "/certificate-decoder",
        what: "Decode PEM certificates and CSRs: subject, issuer, dates, SANs and fingerprints.",
        steps: [
            "Paste one or more PEM blocks.",
            "Press Run.",
            "Read the subject, validity, extensions and fingerprints."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The DER structure is parsed in the browser and SHA-1 and SHA-256 fingerprints come from WebCrypto. Whole chains decode block by block." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/ssh-key-generator","/csr-generator"],
    },
    "/crypto-recipe-workbench": {
        toolName: "Crypto Recipe Workbench",
        pagePath: "/crypto-recipe-workbench",
        what: "Chain encode, decode, hash and XOR steps, one per line, like a recipe.",
        steps: [
            "Enter the input.",
            "Write steps such as from-base64, xor key, sha256.",
            "Press Run to see the output and each step's size."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each line runs one operation on the bytes from the previous line: Base64, hex, binary, URL, HTML, ROT13, Caesar, XOR, SHA digests, HMAC, JWT decode and JSON." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/ascii-art-banner","/color-gamut-checker"],
    },
    "/curl-converter": {
        toolName: "Curl Converter",
        pagePath: "/curl-converter",
        what: "Convert cURL commands to fetch, axios, Python requests, Go or PHP.",
        steps: [
            "Paste a cURL command.",
            "Choose the language.",
            "Press Run and copy the code."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The command is split like a shell would, then -X, -H, -d, --json, -u and other flags are mapped to the request method, headers and body." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/javascript-minifier","/javascript-formatter"],
    },
    "/typescript-to-javascript": {
        toolName: "Typescript To Javascript",
        pagePath: "/typescript-to-javascript",
        what: "Strip TypeScript types and get plain JavaScript.",
        steps: [
            "Paste TypeScript.",
            "Press Run.",
            "Copy the JavaScript."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Babel's TypeScript preset removes types, interfaces and type-only imports without type checking, then Prettier formats the result." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/javascript-formatter","/curl-converter"],
    },
    "/javascript-minifier": {
        toolName: "Javascript Minifier",
        pagePath: "/javascript-minifier",
        what: "Remove whitespace and comments from JavaScript.",
        steps: [
            "Paste JavaScript.",
            "Press Run.",
            "Copy the minified code."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Babel parses the code and prints it in compact form without comments. Variable names are kept, so the output stays debuggable." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/curl-converter","/typescript-to-javascript"],
    },
    "/javascript-formatter": {
        toolName: "Javascript Formatter",
        pagePath: "/javascript-formatter",
        what: "Format JavaScript and TypeScript with Prettier.",
        steps: [
            "Paste code.",
            "Choose the style.",
            "Press Run and copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Prettier's standalone build parses and reprints the code with the chosen indent, quotes and semicolons." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/typescript-to-javascript","/javascript-minifier"],
    },
    "/ascii-art-banner": {
        toolName: "ASCII Art Banner",
        pagePath: "/ascii-art-banner",
        what: "Turn text into large ASCII art banners.",
        steps: [
            "Type the text.",
            "Pick a style.",
            "Press Run and copy the banner."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each letter is drawn from a built-in 5-row block font and the rows are joined side by side." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/rss-feed-viewer","/crypto-recipe-workbench"],
    },
    "/color-gamut-checker": {
        toolName: "Color Gamut Checker",
        pagePath: "/color-gamut-checker",
        what: "Check whether colours fit in sRGB, Display P3 and Rec. 2020.",
        steps: [
            "Enter colours as hex, rgb(), oklch() or color(display-p3).",
            "Press Run.",
            "See which gamuts contain each colour."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each colour is converted to CIE XYZ (D65) and then to linear sRGB, P3 and Rec. 2020; values outside 0 to 1 are out of gamut." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/crypto-recipe-workbench","/ascii-art-banner"],
    },
    "/rss-feed-viewer": {
        toolName: "RSS Feed Viewer",
        pagePath: "/rss-feed-viewer",
        what: "Read RSS and Atom feeds as a clean list of titles, dates and links.",
        steps: [
            "Open the feed URL and copy its XML.",
            "Paste it and press Run.",
            "Read the items."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "RSS 2.0, RSS 1.0 and Atom are parsed in the browser. Browsers block reading other sites directly, so paste the XML." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/ascii-art-banner","/color-gamut-checker"],
    },
    "/svg-optimizer": {
        toolName: "SVG Optimizer",
        pagePath: "/svg-optimizer",
        what: "Shrink SVG files by removing editor metadata, comments and extra precision.",
        steps: [
            "Paste the SVG.",
            "Choose the options.",
            "Press Run and copy the smaller SVG."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Comments, metadata, editor namespaces and empty groups are removed, numbers are rounded and whitespace is collapsed. Referenced IDs are always kept." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/svg-to-webp","/svg-inspector"],
    },
    "/svg-inspector": {
        toolName: "SVG Inspector",
        pagePath: "/svg-inspector",
        what: "Inspect SVG size, viewBox, elements, colours and security risks.",
        steps: [
            "Paste the SVG.",
            "Press Run.",
            "Review the report."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The markup is scanned for its root attributes, element counts, fill and stroke colours, IDs, text, images and risky content such as scripts." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/svg-optimizer","/svg-path-editor"],
    },
    "/svg-path-editor": {
        toolName: "SVG Path Editor",
        pagePath: "/svg-path-editor",
        what: "Scale, move and round SVG path data and get its bounds.",
        steps: [
            "Paste path data or a <path> tag.",
            "Set scale, offset and precision.",
            "Press Run and copy the new path."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Commands are parsed, converted to absolute coordinates, transformed and rounded. Bounds use the control points." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/svg-inspector","/svg-sprite-builder"],
    },
    "/svg-sprite-builder": {
        toolName: "SVG Sprite Builder",
        pagePath: "/svg-sprite-builder",
        what: "Combine SVG icons into one sprite with <symbol> elements.",
        steps: [
            "Choose several SVG icons.",
            "Set an ID prefix.",
            "Download sprite.svg and use <use href>."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each file becomes a <symbol> with its viewBox and an ID from the file name." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/svg-path-editor","/svg-to-png"],
    },
    "/svg-to-react-component": {
        toolName: "SVG To React Component",
        pagePath: "/svg-to-react-component",
        what: "Convert an SVG file into a React function component in TypeScript or JavaScript.",
        steps: [
            "Choose an SVG file.",
            "Set the component name and language.",
            "Copy the generated component into your project."
        ],
        errors: [
            { title: "The SVG is not well formed", description: "Every tag must be closed and the file must have a single <svg> root element. Re-export the file from your design tool and try again." },
            { title: "Invalid component name", description: "Use a name that starts with an uppercase letter and has only letters and digits, such as ArrowIcon." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Attributes become JSX props (class to className, stroke-width to strokeWidth), inline styles become style objects, and the props you pass are spread onto the root <svg>." },
            { question: "Are scripts kept?", answer: "No. <script> elements, inline event handlers and javascript: links are removed from the output." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/svg-optimizer","/svg-sprite-builder"],
    },
    "/svg-to-png": {
        toolName: "SVG To PNG",
        pagePath: "/svg-to-png",
        what: "Convert SVG to PNG at any scale.",
        steps: [
            "Choose SVG files.",
            "Set the scale or width.",
            "Download the PNGs."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser renders the SVG into a canvas at the chosen size and saves it as PNG with transparency." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/svg-sprite-builder","/svg-to-jpg"],
    },
    "/svg-to-jpg": {
        toolName: "SVG To JPG",
        pagePath: "/svg-to-jpg",
        what: "Convert SVG to JPG with a background colour.",
        steps: [
            "Choose SVG files.",
            "Set the size and background.",
            "Download the JPGs."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The SVG is drawn over the background colour on a canvas and encoded as JPG." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/svg-to-png","/svg-to-webp"],
    },
    "/svg-to-webp": {
        toolName: "SVG To WEBP",
        pagePath: "/svg-to-webp",
        what: "Convert SVG to WebP images.",
        steps: [
            "Choose SVG files.",
            "Set the size.",
            "Download the WebP files."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The SVG is rendered to a canvas and encoded as WebP by the browser." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/svg-to-jpg","/svg-optimizer"],
    },
    "/file-checksum": {
        toolName: "File Checksum",
        pagePath: "/file-checksum",
        what: "Compute CRC32, SHA-1, SHA-256, SHA-384 and SHA-512 checksums of files.",
        steps: [
            "Choose one or more files.",
            "Optionally paste the published checksum.",
            "Press Run to compare."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Hashes come from the browser's WebCrypto API and a table-driven CRC32; files are read locally and never uploaded." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/gpx-kml-geojson-converter","/geojson-viewer"],
    },
    "/epub-to-text": {
        toolName: "EPUB To Text",
        pagePath: "/epub-to-text",
        what: "Extract the text of an EPUB e-book in reading order.",
        steps: [
            "Choose an EPUB file.",
            "Press Run.",
            "Read or download the text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The EPUB is unzipped in the browser, the package spine gives the chapter order and the XHTML is converted to plain text." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/geojson-viewer","/file-checksum"],
    },
    "/office-metadata-remover": {
        toolName: "Office Metadata Remover",
        pagePath: "/office-metadata-remover",
        what: "Remove author, company and revision metadata from DOCX, XLSX and PPTX files.",
        steps: [
            "Choose Office documents.",
            "Press Run.",
            "Download the cleaned copies."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The document ZIP is rewritten with blank author, last-modified-by, company, dates and custom properties, and tracked-change authors renamed." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/file-checksum","/epub-to-text"],
    },
    "/gpx-kml-geojson-converter": {
        toolName: "GPX KML GEOJSON Converter",
        pagePath: "/gpx-kml-geojson-converter",
        what: "Convert GPS tracks between GPX, KML and GeoJSON.",
        steps: [
            "Choose a GPX, KML or GeoJSON file.",
            "Pick the output format.",
            "Download the converted file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Waypoints, tracks, routes and polygons are read into GeoJSON features and written out in the chosen format, with track length and bounds." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/epub-to-text","/office-metadata-remover"],
    },
    "/geojson-viewer": {
        toolName: "GEOJSON Viewer",
        pagePath: "/geojson-viewer",
        what: "Summarise GeoJSON, GPX or KML files and preview them as an SVG map.",
        steps: [
            "Choose a GeoJSON, GPX or KML file.",
            "Press Run.",
            "Read the summary and download the SVG preview."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Features are counted, bounds and line lengths computed, and shapes drawn on an equirectangular SVG preview." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/office-metadata-remover","/gpx-kml-geojson-converter"],
    },
    "/image-cropper": {
        toolName: "Image Cropper",
        pagePath: "/image-cropper",
        what: "Crop images to an exact aspect ratio such as 1:1, 16:9 or 4:5.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The largest area with the chosen ratio is cut from the image, anchored at the start, centre or end." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/add-background-to-image","/mac-window-frame"],
    },
    "/add-background-to-image": {
        toolName: "Add Background To Image",
        pagePath: "/add-background-to-image",
        what: "Fill transparent areas of a PNG with a solid colour.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each pixel is alpha-composited over the background colour, so semi-transparent edges blend smoothly." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/mac-window-frame","/windows-window-frame"],
    },
    "/mac-window-frame": {
        toolName: "Mac Window Frame",
        pagePath: "/mac-window-frame",
        what: "Wrap screenshots in a macOS-style window with traffic-light buttons.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The screenshot is placed under a drawn title bar with red, yellow and green buttons, rounded corners and a soft shadow." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/windows-window-frame","/browser-mockup"],
    },
    "/windows-window-frame": {
        toolName: "Windows Window Frame",
        pagePath: "/windows-window-frame",
        what: "Wrap screenshots in a Windows-style window with minimise, maximise and close buttons.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The screenshot is placed under a drawn title bar with the three window buttons on the right." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/browser-mockup","/phone-mockup"],
    },
    "/browser-mockup": {
        toolName: "Browser Mockup",
        pagePath: "/browser-mockup",
        what: "Put a screenshot inside a browser window with an address bar.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A browser frame with window buttons and an address bar is drawn around the screenshot." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/phone-mockup","/laptop-mockup"],
    },
    "/phone-mockup": {
        toolName: "Phone Mockup",
        pagePath: "/phone-mockup",
        what: "Place a screenshot inside a phone or tablet frame.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The screenshot becomes the screen of a drawn device with a bezel, rounded corners and, on phones, a camera notch." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/laptop-mockup","/split-image-in-half"],
    },
    "/laptop-mockup": {
        toolName: "Laptop Mockup",
        pagePath: "/laptop-mockup",
        what: "Place a screenshot on a laptop screen.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The screenshot is set into a laptop lid with a bezel and camera dot, above a lighter base." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/split-image-in-half","/social-image-resizer"],
    },
    "/split-image-in-half": {
        toolName: "Split Image In Half",
        pagePath: "/split-image-in-half",
        what: "Cut an image into left and right or top and bottom halves.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cut at its middle; pick each half in turn and download it." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/social-image-resizer","/profile-picture-maker"],
    },
    "/social-image-resizer": {
        toolName: "Social Image Resizer",
        pagePath: "/social-image-resizer",
        what: "Resize images to exact Instagram, Facebook, X, LinkedIn, YouTube and Pinterest sizes.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is cropped (or padded) to the slot's aspect ratio and resampled to its exact pixel size." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/profile-picture-maker","/color-blindness-simulator"],
    },
    "/profile-picture-maker": {
        toolName: "Profile Picture Maker",
        pagePath: "/profile-picture-maker",
        what: "Make round or square profile pictures with an optional coloured ring.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is centre-cropped to a square, resized, masked to the shape and drawn inside the ring." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/color-blindness-simulator","/png-to-ico"],
    },
    "/color-blindness-simulator": {
        toolName: "Color Blindness Simulator",
        pagePath: "/color-blindness-simulator",
        what: "See how an image looks with protanopia, deuteranopia, tritanopia or achromatopsia.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pixels are converted to linear RGB and multiplied by the Machado (2009) simulation matrix for the chosen type, blended by severity." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/png-to-ico","/image-to-ico"],
    },
    "/png-to-ico": {
        toolName: "PNG To ICO",
        pagePath: "/png-to-ico",
        what: "Convert PNG images to Windows ICO icons with several sizes.",
        steps: [
            "Choose an image.",
            "Check the preview.",
            "Download the .ico file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is padded to a square and resized to 16, 32, 48 and 256 pixels; each size is stored as a PNG inside one ICO file." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-to-ico","/favicon-generator"],
    },
    "/image-to-ico": {
        toolName: "Image To ICO",
        pagePath: "/image-to-ico",
        what: "Convert JPG, PNG or WebP images to ICO icon files.",
        steps: [
            "Choose an image.",
            "Check the preview.",
            "Download the .ico file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is padded to a square and stored at seven sizes from 16 to 256 pixels, as PNG entries in one ICO file." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/favicon-generator","/image-cropper"],
    },
    "/favicon-generator": {
        toolName: "Favicon Generator",
        pagePath: "/favicon-generator",
        what: "Make a favicon.ico with 16, 32 and 48 pixel sizes from any image.",
        steps: [
            "Choose a square logo or image.",
            "Check the preview.",
            "Download favicon.ico and place it at your site root."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is padded to a square and resized to 16, 32 and 48 pixels, which browsers pick from for tabs, bookmarks and shortcuts." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-cropper","/add-background-to-image"],
    },
    "/bcrypt-generator": {
        toolName: "BCRYPT Generator",
        pagePath: "/bcrypt-generator",
        what: "Hash passwords with bcrypt or check a password against a bcrypt hash.",
        steps: [
            "Enter a password and pick a cost.",
            "Press Run.",
            "Copy the $2b$ hash, or switch to verify mode to check one."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Hashing runs in a Rust bcrypt implementation compiled to WebAssembly, with a random 16-byte salt from crypto.getRandomValues. Each cost step doubles the work." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/argon2-hash"],
    },
    "/argon2-hash": {
        toolName: "ARGON2 Hash",
        pagePath: "/argon2-hash",
        what: "Hash passwords with Argon2id, Argon2i or Argon2d, or verify an Argon2 hash.",
        steps: [
            "Enter a password and the cost settings.",
            "Press Run.",
            "Copy the PHC-format hash, or verify one."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The RustCrypto Argon2 implementation runs as WebAssembly. Defaults follow the OWASP minimum of 19 MiB memory and 2 iterations." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/bcrypt-generator"],
    },
    "/auto-white-balance": {
        toolName: "Auto White Balance",
        pagePath: "/auto-white-balance",
        what: "Remove colour casts from photos automatically.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The grey-world method averages the mid-tone pixels and scales red, green and blue so the average becomes neutral grey." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/levels-curves-editor","/lut-color-grading"],
    },
    "/levels-curves-editor": {
        toolName: "Levels And Curves Editor",
        pagePath: "/levels-curves-editor",
        what: "Set black point, white point, gamma and output range.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each channel value is remapped through a 256-entry lookup table built from the input range, the gamma curve and the output range." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/lut-color-grading","/image-denoise"],
    },
    "/lut-color-grading": {
        toolName: "LUT Color Grading",
        pagePath: "/lut-color-grading",
        what: "Apply film-style colour grades to photos.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each grade changes saturation and then applies per-channel tone curves, blended with the original by the amount." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-denoise","/chroma-key-remover"],
    },
    "/image-denoise": {
        toolName: "Image Denoise",
        pagePath: "/image-denoise",
        what: "Reduce noise and speckles with a median filter.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each pixel takes the median of its neighbourhood per channel, which removes speckle noise while keeping edges sharper than a blur." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/chroma-key-remover","/image-effects"],
    },
    "/chroma-key-remover": {
        toolName: "Chroma Key Remover",
        pagePath: "/chroma-key-remover",
        what: "Remove green-screen or blue-screen backgrounds.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pixels close to the key colour become transparent, with a soft ramp at the edge. Spill removal limits the key channel on the remaining pixels." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-effects","/circle-crop"],
    },
    "/image-effects": {
        toolName: "Image Effects",
        pagePath: "/image-effects",
        what: "Apply one-click effects like sketch, pixel art and vintage.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each effect runs one of the site's pixel filters with tuned settings." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/circle-crop","/image-border-frame"],
    },
    "/circle-crop": {
        toolName: "Circle Crop",
        pagePath: "/circle-crop",
        what: "Crop an image into a circle with a transparent background.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is centre-cropped to a square and pixels outside the inscribed circle become transparent, with an anti-aliased edge." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-border-frame","/polaroid-frame-maker"],
    },
    "/image-border-frame": {
        toolName: "Image Border Frame",
        pagePath: "/image-border-frame",
        what: "Add a coloured border or frame around an image.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The canvas grows by the border thickness on each side, filled with the colour, and the corners can be rounded." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/polaroid-frame-maker","/image-resizer"],
    },
    "/polaroid-frame-maker": {
        toolName: "Polaroid Frame Maker",
        pagePath: "/polaroid-frame-maker",
        what: "Put a photo in an instant-film style frame.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The photo gets equal narrow borders on three sides and a deeper border at the bottom, like instant film." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-resizer","/image-compressor"],
    },
    "/image-resizer": {
        toolName: "Image Resizer",
        pagePath: "/image-resizer",
        what: "Resize images by percentage, maximum side or exact size.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Downscaling first halves the image with box filtering, then bilinear interpolation reaches the exact size, which avoids aliasing." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-compressor","/web-image-optimizer"],
    },
    "/image-compressor": {
        toolName: "Image Compressor",
        pagePath: "/image-compressor",
        what: "Compress JPG, PNG and WebP images by re-encoding them with a lower quality.",
        steps: [
            "Choose an image.",
            "Pick WebP or JPG and lower the quality.",
            "Download the smaller file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is re-encoded with the Canvas API. WebP and JPG use the quality slider; metadata such as EXIF is dropped." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/web-image-optimizer","/strip-image-metadata"],
    },
    "/web-image-optimizer": {
        toolName: "Web Image Optimizer",
        pagePath: "/web-image-optimizer",
        what: "Resize and compress images for the web in one step.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is downscaled to the maximum side and re-encoded as WebP or JPG at the chosen quality, without metadata." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/strip-image-metadata","/exif-remover"],
    },
    "/strip-image-metadata": {
        toolName: "Strip Image Metadata",
        pagePath: "/strip-image-metadata",
        what: "Remove EXIF, GPS and other metadata from photos.",
        steps: [
            "Choose an image.",
            "Pick the output format.",
            "Download the clean copy."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Only the decoded pixels are re-encoded, so EXIF, GPS, camera and text metadata are not carried into the new file." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/exif-remover","/dominant-color-extractor"],
    },
    "/exif-remover": {
        toolName: "EXIF Remover",
        pagePath: "/exif-remover",
        what: "Delete EXIF data, including GPS location, from photos.",
        steps: [
            "Choose a photo.",
            "Pick the output format and quality.",
            "Download the photo without EXIF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser re-encodes just the pixels, which leaves out every EXIF block. Rotate the photo first if it relies on the EXIF orientation tag." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/dominant-color-extractor","/palette-from-image"],
    },
    "/dominant-color-extractor": {
        toolName: "Dominant Color Extractor",
        pagePath: "/dominant-color-extractor",
        what: "Find the main colours in an image with their share of pixels.",
        steps: [
            "Choose an image.",
            "Adjust the options if there are any.",
            "Copy or download the text report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Box quantisation splits the visible pixels into boxes of similar colour; each box's average colour is reported with its share." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/palette-from-image","/image-metadata-viewer"],
    },
    "/palette-from-image": {
        toolName: "Palette From Image",
        pagePath: "/palette-from-image",
        what: "Generate a colour palette from a photo as CSS, JSON or Tailwind.",
        steps: [
            "Choose an image.",
            "Adjust the options if there are any.",
            "Copy or download the text report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Box quantisation groups similar pixels and returns the average colour of each group, sorted by how much of the image it covers." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-metadata-viewer","/exif-viewer"],
    },
    "/image-metadata-viewer": {
        toolName: "Image Metadata Viewer",
        pagePath: "/image-metadata-viewer",
        what: "View EXIF, GPS and text metadata inside JPG, PNG and WebP files.",
        steps: [
            "Choose an image.",
            "Adjust the options if there are any.",
            "Copy or download the text report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The file's bytes are parsed in the browser: JPEG APP1 EXIF blocks, PNG text and eXIf chunks, and WebP EXIF chunks." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/exif-viewer","/auto-white-balance"],
    },
    "/exif-viewer": {
        toolName: "EXIF Viewer",
        pagePath: "/exif-viewer",
        what: "Read camera, lens, exposure and GPS EXIF data from photos.",
        steps: [
            "Choose an image.",
            "Adjust the options if there are any.",
            "Copy or download the text report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The EXIF TIFF structure is read from the file, including the Exif and GPS sub-directories, and GPS positions are converted to decimal degrees." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/auto-white-balance","/levels-curves-editor"],
    },
    "/reverse-pdf-pages": {
        toolName: "Reverse PDF Pages",
        pagePath: "/reverse-pdf-pages",
        what: "Reverse the page order of a PDF.",
        steps: [
            "Choose a PDF.",
            "No options are needed.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pages are copied into a new PDF in reverse order; content, links and fonts are kept." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/remove-pdf-page-ranges","/extract-odd-even-pages"],
    },
    "/remove-pdf-page-ranges": {
        toolName: "Remove PDF Page Ranges",
        pagePath: "/remove-pdf-page-ranges",
        what: "Delete pages or page ranges from a PDF.",
        steps: [
            "Choose a PDF.",
            "Enter the pages to remove.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The remaining pages are copied into a new PDF; ranges like 8- run to the last page." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/extract-odd-even-pages","/reorder-pdf-pages"],
    },
    "/extract-odd-even-pages": {
        toolName: "Extract Odd Even Pages",
        pagePath: "/extract-odd-even-pages",
        what: "Keep only the odd or the even pages of a PDF.",
        steps: [
            "Choose a PDF.",
            "Choose odd or even pages.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pages are copied by position, which is handy for manual double-sided printing." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/reorder-pdf-pages","/resize-pdf-to-a4"],
    },
    "/reorder-pdf-pages": {
        toolName: "Reorder PDF Pages",
        pagePath: "/reorder-pdf-pages",
        what: "Rearrange PDF pages into any order.",
        steps: [
            "Choose a PDF.",
            "Type the new order of page numbers.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pages are copied in the order you list; a page can be repeated and pages you leave out are dropped." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/resize-pdf-to-a4","/resize-pdf-to-letter"],
    },
    "/resize-pdf-to-a4": {
        toolName: "Resize PDF To A4",
        pagePath: "/resize-pdf-to-a4",
        what: "Fit every page of a PDF onto A4 paper.",
        steps: [
            "Choose a PDF.",
            "Pick the orientation and margin.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each page is scaled to fit the target size and centred, so nothing is cropped." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/resize-pdf-to-letter","/resize-pdf-pages"],
    },
    "/resize-pdf-to-letter": {
        toolName: "Resize PDF To Letter",
        pagePath: "/resize-pdf-to-letter",
        what: "Fit every page of a PDF onto US Letter paper.",
        steps: [
            "Choose a PDF.",
            "Pick the orientation and margin.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each page is scaled to fit 8.5 × 11 in and centred, so nothing is cropped." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/resize-pdf-pages","/split-pdf-by-size"],
    },
    "/resize-pdf-pages": {
        toolName: "Resize PDF Pages",
        pagePath: "/resize-pdf-pages",
        what: "Change the page size of a PDF to A4, Letter, Legal, A3, A5 or Tabloid.",
        steps: [
            "Choose a PDF.",
            "Choose the page size.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each page is embedded into a new page of the chosen size, scaled to fit and centred." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/split-pdf-by-size","/split-pdf-spreads"],
    },
    "/split-pdf-by-size": {
        toolName: "Split PDF By Size",
        pagePath: "/split-pdf-by-size",
        what: "Split a large PDF into files under a size limit, for email attachments.",
        steps: [
            "Choose a PDF.",
            "Set the maximum file size.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pages are added to each part until the next page would push it over the limit." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/split-pdf-spreads","/pdf-n-up"],
    },
    "/split-pdf-spreads": {
        toolName: "Split PDF Spreads",
        pagePath: "/split-pdf-spreads",
        what: "Split two-page scanned spreads into single pages.",
        steps: [
            "Choose a PDF.",
            "Choose where to cut.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each page is duplicated and the crop box of each copy is set to one half, so the output is lossless." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-n-up","/pdf-booklet"],
    },
    "/pdf-n-up": {
        toolName: "PDF N-Up",
        pagePath: "/pdf-n-up",
        what: "Print 2, 4, 6 or 9 PDF pages on one sheet.",
        steps: [
            "Choose a PDF.",
            "Choose pages per sheet and paper size.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pages are embedded as vector content, scaled into a grid on each sheet." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-booklet","/pdf-bates-numbering"],
    },
    "/pdf-booklet": {
        toolName: "PDF Booklet",
        pagePath: "/pdf-booklet",
        what: "Arrange a PDF as a printable, foldable booklet.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Print double-sided (flip on the short edge) and fold."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pages are imposed two per sheet in saddle-stitch order, with blank pages added to make a multiple of four." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-bates-numbering","/pdf-date-stamp"],
    },
    "/pdf-bates-numbering": {
        toolName: "PDF Bates Numbering",
        pagePath: "/pdf-bates-numbering",
        what: "Add Bates numbers to every page of a PDF for legal documents.",
        steps: [
            "Choose a PDF.",
            "Set the prefix, start number and position.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each page gets a sequential, zero-padded identifier drawn as real text." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-date-stamp","/watermark-pdf"],
    },
    "/pdf-date-stamp": {
        toolName: "PDF Date Stamp",
        pagePath: "/pdf-date-stamp",
        what: "Stamp a date (and optional label and page numbers) on every PDF page.",
        steps: [
            "Choose a PDF.",
            "Choose the date, label and position.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The text is drawn on each page with an embedded standard font." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/watermark-pdf","/remove-pdf-metadata"],
    },
    "/watermark-pdf": {
        toolName: "Watermark PDF",
        pagePath: "/watermark-pdf",
        what: "Add a diagonal text watermark to every page of a PDF.",
        steps: [
            "Choose a PDF.",
            "Enter the text and adjust opacity and angle.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The text is drawn centred and rotated on top of each page with transparency." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/remove-pdf-metadata","/pdf-metadata-editor"],
    },
    "/remove-pdf-metadata": {
        toolName: "Remove PDF Metadata",
        pagePath: "/remove-pdf-metadata",
        what: "Strip the author, title, software and dates from a PDF.",
        steps: [
            "Choose a PDF.",
            "No options are needed.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The document information dictionary and XMP metadata stream are removed before saving." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-metadata-editor","/pdf-version-checker"],
    },
    "/pdf-metadata-editor": {
        toolName: "PDF Metadata Editor",
        pagePath: "/pdf-metadata-editor",
        what: "Edit a PDF's title, author, subject, keywords, creator and producer.",
        steps: [
            "Choose a PDF.",
            "Fill in the fields to change (empty ones are left as they are).",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The document information dictionary is updated and the modification date set to now." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-version-checker","/pdf-form-fields-inspector"],
    },
    "/pdf-version-checker": {
        toolName: "PDF Version Checker",
        pagePath: "/pdf-version-checker",
        what: "Check the PDF version, linearization and incremental updates of PDF files.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Read the report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The %PDF header and the catalog's /Version entry give the version; markers in the file reveal fast web view and later edits." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-form-fields-inspector","/pdf-link-extractor"],
    },
    "/pdf-form-fields-inspector": {
        toolName: "PDF Form Fields Inspector",
        pagePath: "/pdf-form-fields-inspector",
        what: "List every form field in a PDF with its type, value and options.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Read the report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The AcroForm is read with pdf-lib and each text field, checkbox, radio group and list is listed." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-link-extractor","/pdf-annotations-exporter"],
    },
    "/pdf-link-extractor": {
        toolName: "PDF Link Extractor",
        pagePath: "/pdf-link-extractor",
        what: "Extract every web link from a PDF.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Read the report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Link annotations are scanned on every page for URI actions." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-annotations-exporter","/pdf-attachment-extractor"],
    },
    "/pdf-annotations-exporter": {
        toolName: "PDF Annotations Exporter",
        pagePath: "/pdf-annotations-exporter",
        what: "Export comments, highlights and notes from a PDF as text.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Read the report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every annotation except links and form widgets is listed with its page, type, author and text." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-attachment-extractor","/pdf-size-analyzer"],
    },
    "/pdf-attachment-extractor": {
        toolName: "PDF Attachment Extractor",
        pagePath: "/pdf-attachment-extractor",
        what: "Extract files embedded inside a PDF.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Download the attached files."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The EmbeddedFiles name tree is walked and each embedded file stream is decoded and saved." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-size-analyzer","/pdf-font-inspector"],
    },
    "/pdf-size-analyzer": {
        toolName: "PDF Size Analyzer",
        pagePath: "/pdf-size-analyzer",
        what: "See what makes a PDF large: images, fonts or page content.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Read the report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every stream in the file is classified by type and its stored size is added up." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-font-inspector","/pdf-color-space-inspector"],
    },
    "/pdf-font-inspector": {
        toolName: "PDF Font Inspector",
        pagePath: "/pdf-font-inspector",
        what: "List the fonts in a PDF and whether they are embedded.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Read the report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Font resources on every page (and in form XObjects) are read with their type, embedding and the pages they appear on." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-color-space-inspector","/pdf-structure-inspector"],
    },
    "/pdf-color-space-inspector": {
        toolName: "PDF Color Space Inspector",
        pagePath: "/pdf-color-space-inspector",
        what: "Check whether a PDF uses RGB, CMYK, grayscale or spot colours.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Read the report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Image streams and named colour spaces are inspected, and the output intent shows whether a print profile is set." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-structure-inspector","/pdf-accessibility-checker"],
    },
    "/pdf-structure-inspector": {
        toolName: "PDF Structure Inspector",
        pagePath: "/pdf-structure-inspector",
        what: "Inspect a PDF's pages, sizes, objects, forms, bookmarks, tags and metadata.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Read the report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The document catalog and page tree are read to summarise what the PDF contains." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-accessibility-checker","/pdf-word-counter"],
    },
    "/pdf-accessibility-checker": {
        toolName: "PDF Accessibility Checker",
        pagePath: "/pdf-accessibility-checker",
        what: "Check a PDF for common accessibility problems.",
        steps: [
            "Choose a PDF.",
            "Press Run.",
            "Read the report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "It checks for tags, language, title, real text, embedded fonts and bookmarks, the basics of PDF/UA." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pdf-word-counter","/search-multiple-pdfs"],
    },
    "/pdf-word-counter": {
        toolName: "PDF Word Counter",
        pagePath: "/pdf-word-counter",
        what: "Count the words, characters and pages in PDF files.",
        steps: [
            "Choose one or more PDFs.",
            "Press Run.",
            "Read the counts."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text is extracted from each page's content stream and words are counted with Unicode-aware rules." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/search-multiple-pdfs","/remove-blank-pdf-pages"],
    },
    "/search-multiple-pdfs": {
        toolName: "Search Multiple PDFs",
        pagePath: "/search-multiple-pdfs",
        what: "Search for a word or phrase across many PDF files at once.",
        steps: [
            "Choose several PDFs.",
            "Type what to search for.",
            "Press Run and read the matches."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text is extracted from every file and each match is shown with surrounding context." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/remove-blank-pdf-pages","/png-to-pdf"],
    },
    "/remove-blank-pdf-pages": {
        toolName: "Remove Blank PDF Pages",
        pagePath: "/remove-blank-pdf-pages",
        what: "Find and delete blank pages from a PDF.",
        steps: [
            "Choose a PDF.",
            "No options are needed.",
            "Press Run and download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A page counts as blank when its content stream draws no text, shapes or images and it has no annotations." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/png-to-pdf","/jpg-to-pdf"],
    },
    "/png-to-pdf": {
        toolName: "PNG To PDF",
        pagePath: "/png-to-pdf",
        what: "Combine PNG images into a PDF.",
        steps: [
            "Choose one or more PNG images.",
            "Press Run.",
            "Download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each image becomes one page at its own size; images are embedded without re-compressing." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/jpg-to-pdf","/csv-to-pdf"],
    },
    "/jpg-to-pdf": {
        toolName: "JPG To PDF",
        pagePath: "/jpg-to-pdf",
        what: "Combine JPG photos into a PDF.",
        steps: [
            "Choose one or more JPG images.",
            "Press Run.",
            "Download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each photo becomes one page at its own size; JPEG data is embedded as-is with no quality loss." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-to-pdf","/text-to-pdf"],
    },
    "/csv-to-pdf": {
        toolName: "CSV To PDF",
        pagePath: "/csv-to-pdf",
        what: "Turn a CSV spreadsheet into a printable PDF table.",
        steps: [
            "Choose a CSV file.",
            "Optionally set a title.",
            "Press Run and download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The CSV is parsed (commas, semicolons or tabs) and laid out as a table across as many pages as needed." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-to-pdf","/markdown-to-pdf"],
    },
    "/text-to-pdf": {
        toolName: "Text To PDF",
        pagePath: "/text-to-pdf",
        what: "Convert a plain-text file to a PDF.",
        steps: [
            "Choose a .txt file.",
            "Press Run.",
            "Download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Lines are wrapped to the page width and paginated with a standard font." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/markdown-to-pdf","/reverse-pdf-pages"],
    },
    "/markdown-to-pdf": {
        toolName: "Markdown To PDF",
        pagePath: "/markdown-to-pdf",
        what: "Convert a Markdown file to a clean, readable PDF.",
        steps: [
            "Choose a .md file.",
            "Press Run.",
            "Download the PDF."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Markdown syntax is simplified to readable text (headings, lists, links) and wrapped across pages." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/reverse-pdf-pages","/remove-pdf-page-ranges"],
    },
    "/reverse-audio": {
        toolName: "Reverse Audio",
        pagePath: "/reverse-audio",
        what: "Play any audio file backwards.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every channel's samples are reversed, so the file plays from end to start." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/normalize-audio","/audio-volume"],
    },
    "/normalize-audio": {
        toolName: "Normalize Audio",
        pagePath: "/normalize-audio",
        what: "Raise or lower audio so its loudest peak hits a target level.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every sample is scaled by the same amount so the highest peak reaches the target; the dynamics stay the same." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-volume","/volume-booster"],
    },
    "/audio-volume": {
        toolName: "Audio Volume",
        pagePath: "/audio-volume",
        what: "Make audio louder or quieter by a set number of decibels.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Samples are multiplied by the gain; with limiting on, peaks above 90% are rounded off smoothly instead of clipping." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/volume-booster","/audio-fade"],
    },
    "/volume-booster": {
        toolName: "Volume Booster",
        pagePath: "/volume-booster",
        what: "Boost quiet audio without harsh clipping.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The audio is amplified and peaks are soft-limited so loud parts don't distort." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-fade","/audio-trimmer"],
    },
    "/audio-fade": {
        toolName: "Audio Fade",
        pagePath: "/audio-fade",
        what: "Add fade-in and fade-out to the start and end of audio.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The level ramps from silence over the fade-in and back to silence over the fade-out." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-trimmer","/ringtone-maker"],
    },
    "/audio-trimmer": {
        toolName: "Audio Trimmer",
        pagePath: "/audio-trimmer",
        what: "Cut audio to a start and end time.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Only the samples between the start and end times are kept; nothing is re-encoded until you download." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/ringtone-maker","/remove-silence"],
    },
    "/ringtone-maker": {
        toolName: "Ringtone Maker",
        pagePath: "/ringtone-maker",
        what: "Cut a 30-second ringtone from any song with a fade-out.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The chosen section is cut out with a short fade-in and a fade-out at the end; download MP3 for phones." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/remove-silence","/audio-speed-changer"],
    },
    "/remove-silence": {
        toolName: "Remove Silence",
        pagePath: "/remove-silence",
        what: "Cut silent gaps out of recordings, podcasts and voice notes.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The audio is measured in 10 ms windows; gaps quieter than the threshold and longer than the minimum are removed, leaving a little silence for natural pacing." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-speed-changer","/slowed-reverb-maker"],
    },
    "/audio-speed-changer": {
        toolName: "Audio Speed Changer",
        pagePath: "/audio-speed-changer",
        what: "Speed up or slow down audio (pitch changes with speed).",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Audio is resampled, so playing it faster also raises the pitch, like a record player." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/slowed-reverb-maker","/nightcore-maker"],
    },
    "/slowed-reverb-maker": {
        toolName: "Slowed Reverb Maker",
        pagePath: "/slowed-reverb-maker",
        what: "Make slowed + reverb versions of songs.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The song is slowed by resampling, then a Freeverb-style reverb (comb and all-pass filters) adds the dreamy space." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/nightcore-maker","/8d-audio-converter"],
    },
    "/nightcore-maker": {
        toolName: "Nightcore Maker",
        pagePath: "/nightcore-maker",
        what: "Make nightcore versions: faster and higher-pitched.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Resampling speeds the song up and raises its pitch together, the classic nightcore sound." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/8d-audio-converter","/audio-equalizer"],
    },
    "/8d-audio-converter": {
        toolName: "8D Audio Converter",
        pagePath: "/8d-audio-converter",
        what: "Turn songs into 8D audio that circles around your head.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The audio is mixed to mono and panned left-right with a slow sine wave using constant-power panning. Use headphones." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-equalizer","/vocal-remover"],
    },
    "/audio-equalizer": {
        toolName: "Audio Equalizer",
        pagePath: "/audio-equalizer",
        what: "Boost or cut bass, mids and treble.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Three biquad filters from the RBJ cookbook (low shelf, peaking, high shelf) shape the tone." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/vocal-remover","/voice-changer"],
    },
    "/vocal-remover": {
        toolName: "Vocal Remover",
        pagePath: "/vocal-remover",
        what: "Remove centre-panned vocals to make a karaoke track.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Vocals are usually mixed in the centre, so subtracting the right channel from the left cancels them. Low frequencies are added back so the bass survives. Needs a stereo file." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/voice-changer","/audio-to-wav"],
    },
    "/voice-changer": {
        toolName: "Voice Changer",
        pagePath: "/voice-changer",
        what: "Change your voice: chipmunk, deep, robot, telephone, echo or cave.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each preset is a classic effect: resampling for pitch, ring modulation for robot, band-pass filtering for telephone, and delay or reverb for echo and cave." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-to-wav","/audio-to-mp3"],
    },
    "/audio-to-wav": {
        toolName: "Audio To WAV",
        pagePath: "/audio-to-wav",
        what: "Convert MP3, M4A, OGG, FLAC and other audio to WAV.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the file and writes it as uncompressed 16-bit PCM WAV." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-to-mp3","/flac-to-mp3"],
    },
    "/audio-to-mp3": {
        toolName: "Audio To MP3",
        pagePath: "/audio-to-mp3",
        what: "Convert WAV, M4A, OGG, FLAC and other audio to MP3.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the file and a JavaScript LAME encoder (in a worker) creates the MP3." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/flac-to-mp3","/audio-inspector"],
    },
    "/flac-to-mp3": {
        toolName: "FLAC To MP3",
        pagePath: "/flac-to-mp3",
        what: "Convert lossless FLAC files to MP3.",
        steps: [
            "Choose an audio file.",
            "Adjust the settings and press Apply.",
            "Preview the result and download WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the FLAC file and a JavaScript LAME encoder creates the MP3 at the bitrate you choose." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/audio-inspector","/loudness-meter"],
    },
    "/audio-inspector": {
        toolName: "Audio Inspector",
        pagePath: "/audio-inspector",
        what: "See an audio file's duration, sample rate, channels, peak, RMS and loudness.",
        steps: [
            "Choose an audio file.",
            "Read the report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The file is decoded locally and every sample is scanned for peak, RMS, clipping and integrated loudness." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/loudness-meter","/bpm-detector"],
    },
    "/loudness-meter": {
        toolName: "Loudness Meter",
        pagePath: "/loudness-meter",
        what: "Measure integrated loudness (LUFS) and the gain needed for Spotify, Apple Music and broadcast.",
        steps: [
            "Choose an audio file.",
            "Read the report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Loudness follows ITU-R BS.1770: K-weighting filters, 400 ms blocks and absolute and relative gating." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/bpm-detector","/tone-generator"],
    },
    "/bpm-detector": {
        toolName: "BPM Detector",
        pagePath: "/bpm-detector",
        what: "Detect the tempo (BPM) of a song.",
        steps: [
            "Choose an audio file.",
            "Read the report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Low-frequency onsets are found from the energy envelope and autocorrelated to find the most regular beat between 70 and 180 BPM." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/tone-generator","/noise-generator"],
    },
    "/tone-generator": {
        toolName: "Tone Generator",
        pagePath: "/tone-generator",
        what: "Generate sine, square, sawtooth and triangle tones at any frequency.",
        steps: [
            "Set the options.",
            "Press Generate and listen.",
            "Download as WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Samples are calculated directly from the waveform formula at 44.1 kHz, with 10 ms fades to avoid clicks." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/noise-generator","/binaural-beats"],
    },
    "/noise-generator": {
        toolName: "Noise Generator",
        pagePath: "/noise-generator",
        what: "Generate white, pink or brown noise for focus, sleep or testing.",
        steps: [
            "Set the options.",
            "Press Generate and listen.",
            "Download as WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "White noise is random samples; pink noise filters it to fall 3 dB per octave and brown noise integrates it for a deeper rumble." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/binaural-beats","/frequency-sweep"],
    },
    "/binaural-beats": {
        toolName: "Binaural Beats",
        pagePath: "/binaural-beats",
        what: "Generate binaural beats for focus, relaxation or sleep.",
        steps: [
            "Set the options.",
            "Press Generate and listen.",
            "Download as WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The left ear gets the carrier frequency and the right ear the carrier plus the beat; the brain hears the difference as a pulse. Use headphones." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/frequency-sweep","/dtmf-tone-generator"],
    },
    "/frequency-sweep": {
        toolName: "Frequency Sweep",
        pagePath: "/frequency-sweep",
        what: "Generate a sine sweep (chirp) to test speakers and hearing.",
        steps: [
            "Set the options.",
            "Press Generate and listen.",
            "Download as WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The frequency rises continuously from start to end; a logarithmic sweep spends equal time in each octave." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/dtmf-tone-generator","/metronome"],
    },
    "/dtmf-tone-generator": {
        toolName: "DTMF Tone Generator",
        pagePath: "/dtmf-tone-generator",
        what: "Generate telephone touch-tone (DTMF) sounds for any number.",
        steps: [
            "Set the options.",
            "Press Generate and listen.",
            "Download as WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each key is the sum of a low (697-941 Hz) and a high (1209-1633 Hz) tone, as defined by the DTMF standard." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/metronome","/speaker-test"],
    },
    "/metronome": {
        toolName: "Metronome",
        pagePath: "/metronome",
        what: "Generate a metronome click track at any tempo and time signature.",
        steps: [
            "Set the options.",
            "Press Generate and listen.",
            "Download as WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Short decaying clicks are placed exactly on each beat; the first beat of each bar is higher-pitched. Loop playback keeps it going." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/speaker-test","/reverse-audio"],
    },
    "/speaker-test": {
        toolName: "Speaker Test",
        pagePath: "/speaker-test",
        what: "Test your left and right speakers or headphones.",
        steps: [
            "Set the options.",
            "Press Generate and listen.",
            "Download as WAV or MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A 440 Hz tone plays on the left channel only, then the right, then both, so you can check each speaker." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/reverse-audio","/normalize-audio"],
    },
    "/webp-to-png": {
        toolName: "WebP To PNG",
        pagePath: "/webp-to-png",
        what: "Convert WebP images to PNG in your browser. Files stay on this device.",
        steps: [
            "Choose a WebP image.",
            "Check the preview.",
            "Download the PNG file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the WebP image and re-encodes it as PNG with the Canvas API." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/webp-to-jpg","/png-to-webp"],
    },
    "/webp-to-jpg": {
        toolName: "WebP To JPG",
        pagePath: "/webp-to-jpg",
        what: "Convert WebP images to JPG in your browser. Files stay on this device.",
        steps: [
            "Choose a WebP image.",
            "Check the preview.",
            "Download the JPG file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the WebP image and re-encodes it as JPG with the Canvas API. JPG has no transparency, so transparent areas are filled with the background colour you choose." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/png-to-webp","/png-to-jpg"],
    },
    "/png-to-webp": {
        toolName: "PNG To WebP",
        pagePath: "/png-to-webp",
        what: "Convert PNG images to WebP in your browser. Files stay on this device.",
        steps: [
            "Choose a PNG image.",
            "Check the preview.",
            "Download the WebP file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the PNG image and re-encodes it as WebP with the Canvas API." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/png-to-jpg","/jpg-to-webp"],
    },
    "/png-to-jpg": {
        toolName: "PNG To JPG",
        pagePath: "/png-to-jpg",
        what: "Convert PNG images to JPG in your browser. Files stay on this device.",
        steps: [
            "Choose a PNG image.",
            "Check the preview.",
            "Download the JPG file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the PNG image and re-encodes it as JPG with the Canvas API. JPG has no transparency, so transparent areas are filled with the background colour you choose." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/jpg-to-webp","/jpg-to-png"],
    },
    "/jpg-to-webp": {
        toolName: "JPG To WebP",
        pagePath: "/jpg-to-webp",
        what: "Convert JPG images to WebP in your browser. Files stay on this device.",
        steps: [
            "Choose a JPG image.",
            "Check the preview.",
            "Download the WebP file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the JPG image and re-encodes it as WebP with the Canvas API." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/jpg-to-png","/bmp-to-png"],
    },
    "/jpg-to-png": {
        toolName: "JPG To PNG",
        pagePath: "/jpg-to-png",
        what: "Convert JPG images to PNG in your browser. Files stay on this device.",
        steps: [
            "Choose a JPG image.",
            "Check the preview.",
            "Download the PNG file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the JPG image and re-encodes it as PNG with the Canvas API." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/bmp-to-png","/gif-to-png"],
    },
    "/bmp-to-png": {
        toolName: "BMP To PNG",
        pagePath: "/bmp-to-png",
        what: "Convert BMP images to PNG in your browser. Files stay on this device.",
        steps: [
            "Choose a BMP image.",
            "Check the preview.",
            "Download the PNG file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the BMP image and re-encodes it as PNG with the Canvas API." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/gif-to-png","/gif-to-jpg"],
    },
    "/gif-to-png": {
        toolName: "GIF To PNG",
        pagePath: "/gif-to-png",
        what: "Convert GIF images to PNG in your browser. Files stay on this device.",
        steps: [
            "Choose a GIF image.",
            "Check the preview.",
            "Download the PNG file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the GIF image and re-encodes it as PNG with the Canvas API." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/gif-to-jpg","/avif-to-png"],
    },
    "/gif-to-jpg": {
        toolName: "GIF To JPG",
        pagePath: "/gif-to-jpg",
        what: "Convert GIF images to JPG in your browser. Files stay on this device.",
        steps: [
            "Choose a GIF image.",
            "Check the preview.",
            "Download the JPG file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the GIF image and re-encodes it as JPG with the Canvas API. JPG has no transparency, so transparent areas are filled with the background colour you choose." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/avif-to-png","/avif-to-jpg"],
    },
    "/avif-to-png": {
        toolName: "AVIF To PNG",
        pagePath: "/avif-to-png",
        what: "Convert AVIF images to PNG in your browser. Files stay on this device.",
        steps: [
            "Choose a AVIF image.",
            "Check the preview.",
            "Download the PNG file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the AVIF image and re-encodes it as PNG with the Canvas API." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/avif-to-jpg","/image-converter"],
    },
    "/avif-to-jpg": {
        toolName: "AVIF To JPG",
        pagePath: "/avif-to-jpg",
        what: "Convert AVIF images to JPG in your browser. Files stay on this device.",
        steps: [
            "Choose a AVIF image.",
            "Check the preview.",
            "Download the JPG file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the AVIF image and re-encodes it as JPG with the Canvas API. JPG has no transparency, so transparent areas are filled with the background colour you choose." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-converter","/grayscale-image"],
    },
    "/image-converter": {
        toolName: "Image Converter",
        pagePath: "/image-converter",
        what: "Convert images between PNG, JPG and WebP in your browser.",
        steps: [
            "Choose an image (PNG, JPG, WebP, GIF, BMP or AVIF).",
            "Pick the output format and quality.",
            "Download the converted image."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the image and re-encodes it with the Canvas API; animated GIFs export their first frame." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/grayscale-image","/sepia-filter"],
    },
    "/grayscale-image": {
        toolName: "Grayscale Image",
        pagePath: "/grayscale-image",
        what: "Turn photos black and white with adjustable intensity.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each pixel becomes its perceived brightness (0.299 R + 0.587 G + 0.114 B), blended with the original by the intensity." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/sepia-filter","/invert-colors"],
    },
    "/sepia-filter": {
        toolName: "Sepia Filter",
        pagePath: "/sepia-filter",
        what: "Give photos a warm, antique sepia tone.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The classic sepia matrix is applied to red, green and blue, blended with the original by the intensity." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/invert-colors","/solarize-image"],
    },
    "/invert-colors": {
        toolName: "Invert Colors",
        pagePath: "/invert-colors",
        what: "Invert the colours of an image to make a negative.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every red, green and blue value becomes 255 minus its value; transparency is kept." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/solarize-image","/posterize-image"],
    },
    "/solarize-image": {
        toolName: "Solarize Image",
        pagePath: "/solarize-image",
        what: "Apply a solarize effect that inverts bright tones.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Channel values above the threshold are inverted, the darkroom solarisation effect." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/posterize-image","/threshold-image"],
    },
    "/posterize-image": {
        toolName: "Posterize Image",
        pagePath: "/posterize-image",
        what: "Reduce an image to a few colour levels for a poster look.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each channel is rounded to the nearest of the chosen number of evenly spaced levels." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/threshold-image","/gamma-correction"],
    },
    "/threshold-image": {
        toolName: "Threshold Image",
        pagePath: "/threshold-image",
        what: "Convert an image to pure black and white at a brightness threshold.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pixels brighter than the threshold become white and the rest black." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/gamma-correction","/hue-shift"],
    },
    "/gamma-correction": {
        toolName: "Gamma Correction",
        pagePath: "/gamma-correction",
        what: "Brighten or darken midtones with gamma correction.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each channel is mapped through v^(1/γ); values above 1 lift the midtones and below 1 darken them, leaving pure black and white unchanged." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/hue-shift","/colorize-image"],
    },
    "/hue-shift": {
        toolName: "Hue Shift",
        pagePath: "/hue-shift",
        what: "Rotate the colours of an image around the colour wheel.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each pixel is converted to HSL, its hue rotated and saturation scaled, then converted back." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/colorize-image","/duotone-effect"],
    },
    "/colorize-image": {
        toolName: "Colorize Image",
        pagePath: "/colorize-image",
        what: "Tint an image with any colour.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each pixel moves towards the tint colour scaled by its brightness, so shadows stay dark." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/duotone-effect","/vignette-effect"],
    },
    "/duotone-effect": {
        toolName: "Duotone Effect",
        pagePath: "/duotone-effect",
        what: "Map an image to two colours for a bold duotone look.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Brightness is mapped onto a gradient from the shadow colour to the highlight colour." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/vignette-effect","/film-grain"],
    },
    "/vignette-effect": {
        toolName: "Vignette Effect",
        pagePath: "/vignette-effect",
        what: "Darken the edges of a photo with a vignette.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pixels are darkened with a smooth falloff the further they are from the centre." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/film-grain","/blur-image"],
    },
    "/film-grain": {
        toolName: "Film Grain",
        pagePath: "/film-grain",
        what: "Add natural film grain noise to a photo.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Random noise from a seeded generator is added to each pixel, so the same seed gives the same grain." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/blur-image","/sharpen-image"],
    },
    "/blur-image": {
        toolName: "Blur Image",
        pagePath: "/blur-image",
        what: "Blur an image with an adjustable radius.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Three passes of a separable box blur approximate a Gaussian blur, and they run in a background worker." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/sharpen-image","/emboss-effect"],
    },
    "/sharpen-image": {
        toolName: "Sharpen Image",
        pagePath: "/sharpen-image",
        what: "Sharpen blurry photos with an unsharp mask.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "An unsharp mask adds back the difference between the image and a blurred copy, boosting edges." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/emboss-effect","/edge-detection"],
    },
    "/emboss-effect": {
        toolName: "Emboss Effect",
        pagePath: "/emboss-effect",
        what: "Give an image a raised, embossed look.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A directional 3×3 kernel highlights edges as if lit from one side." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/edge-detection","/pixel-art-effect"],
    },
    "/edge-detection": {
        toolName: "Edge Detection",
        pagePath: "/edge-detection",
        what: "Find edges in an image with the Sobel operator.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The Sobel operator measures horizontal and vertical brightness changes; strong changes become bright edges." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pixel-art-effect","/photo-to-sketch"],
    },
    "/pixel-art-effect": {
        toolName: "Pixel Art Effect",
        pagePath: "/pixel-art-effect",
        what: "Turn a photo into retro pixel art.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is split into blocks averaged to one colour; optional posterising limits the palette." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/photo-to-sketch","/image-dithering"],
    },
    "/photo-to-sketch": {
        toolName: "Photo To Sketch",
        pagePath: "/photo-to-sketch",
        what: "Turn a photo into a pencil sketch.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The classic colour-dodge method: greyscale, invert, blur, then divide the greyscale by the inverted blur." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-dithering","/image-filters"],
    },
    "/image-dithering": {
        toolName: "Image Dithering",
        pagePath: "/image-dithering",
        what: "Dither images to a few colours with Floyd-Steinberg error diffusion.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each pixel is rounded to the nearest level and the rounding error is spread to neighbouring pixels." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-filters","/make-image-square"],
    },
    "/image-filters": {
        toolName: "Image Filters",
        pagePath: "/image-filters",
        what: "Apply photo filter presets like vintage, warm, cool, noir and vivid.",
        steps: [
            "Choose an image.",
            "Pick a filter and strength.",
            "Download the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each preset is a per-pixel colour transform, blended with the original by the strength." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/make-image-square","/rounded-corners"],
    },
    "/make-image-square": {
        toolName: "Make Image Square",
        pagePath: "/make-image-square",
        what: "Make any image square by padding or cropping.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Padding centres the image on a square canvas the size of its longer side; cropping keeps the centre square of its shorter side." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/rounded-corners","/image-rotator"],
    },
    "/rounded-corners": {
        toolName: "Rounded Corners",
        pagePath: "/rounded-corners",
        what: "Round the corners of an image with a transparent background.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pixels outside the rounded rectangle become transparent, with one-pixel anti-aliasing on the curve." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-rotator","/image-flipper"],
    },
    "/image-rotator": {
        toolName: "Image Rotator",
        pagePath: "/image-rotator",
        what: "Rotate images by 90, 180 or 270 degrees.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pixels are remapped exactly, so rotating by right angles never loses quality." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-flipper","/remove-white-background"],
    },
    "/image-flipper": {
        toolName: "Image Flipper",
        pagePath: "/image-flipper",
        what: "Flip images horizontally or vertically.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pixels are mirrored exactly along the chosen axis." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/remove-white-background","/remove-solid-background"],
    },
    "/remove-white-background": {
        toolName: "Remove White Background",
        pagePath: "/remove-white-background",
        what: "Make the white background of an image transparent.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Near-white pixels become transparent, fading in over the softness range for smooth edges. Download as PNG or WebP to keep transparency." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/remove-solid-background","/replace-color"],
    },
    "/remove-solid-background": {
        toolName: "Remove Solid Background",
        pagePath: "/remove-solid-background",
        what: "Remove a solid-colour background from an image.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pixels within the tolerance of the background colour become transparent, with a soft edge." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/replace-color","/image-to-base64"],
    },
    "/replace-color": {
        toolName: "Replace Color",
        pagePath: "/replace-color",
        what: "Replace one colour in an image with another.",
        steps: [
            "Choose an image.",
            "Adjust the settings and check the preview.",
            "Download as PNG, JPG or WebP."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pixels near the chosen colour are shifted to the new colour while keeping their shading." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-to-base64","/image-dimensions"],
    },
    "/image-to-base64": {
        toolName: "Image To Base64",
        pagePath: "/image-to-base64",
        what: "Convert an image to a Base64 data URL, CSS, HTML or Markdown snippet.",
        steps: [
            "Choose an image.",
            "Pick the output format.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The original file bytes are Base64-encoded exactly, without re-compressing the image." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-dimensions","/image-histogram"],
    },
    "/image-dimensions": {
        toolName: "Image Dimensions",
        pagePath: "/image-dimensions",
        what: "Check an image's width, height, aspect ratio, megapixels and file size.",
        steps: [
            "Choose an image.",
            "Read its dimensions and details."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is decoded locally to read its pixel size and check for transparency." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-histogram","/image-to-ascii"],
    },
    "/image-histogram": {
        toolName: "Image Histogram",
        pagePath: "/image-histogram",
        what: "See the brightness and RGB histograms of an image and check its exposure.",
        steps: [
            "Choose an image.",
            "Read the histograms and exposure summary."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every visible pixel is counted into 256 bins per channel; the bars show the distribution and the summary flags clipping." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/image-to-ascii","/webp-to-png"],
    },
    "/image-to-ascii": {
        toolName: "Image To ASCII",
        pagePath: "/image-to-ascii",
        what: "Convert a picture into ASCII art text.",
        steps: [
            "Choose an image.",
            "Set the width and character set.",
            "Copy the ASCII art."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The image is split into cells (twice as tall as wide, to match text) and each cell's brightness picks a character." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/webp-to-png","/webp-to-jpg"],
    },
    "/text-diff": {
        toolName: "Text Diff",
        pagePath: "/text-diff",
        what: "Compare two texts line by line and see what was added or removed.",
        steps: [
            "Paste the original text on the left.",
            "Paste the changed text on the right.",
            "Read the added (+) and removed (−) lines."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A longest-common-subsequence diff matches unchanged lines and marks the rest as added or removed, with line numbers from both sides." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/diff-checker","/json-diff"],
    },
    "/diff-checker": {
        toolName: "Diff Checker",
        pagePath: "/diff-checker",
        what: "Find the differences between two pieces of text or code.",
        steps: [
            "Paste the original on the left.",
            "Paste the modified version on the right.",
            "Review the highlighted differences."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Lines are compared with an LCS diff; optional word-level changes are shown as {+added+} and [-removed-]." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-diff","/csv-diff"],
    },
    "/json-diff": {
        toolName: "JSON Diff",
        pagePath: "/json-diff",
        what: "Compare two JSON documents and list added, removed and changed values by path.",
        steps: [
            "Paste the first JSON.",
            "Paste the second JSON.",
            "Read the changes by JSON path."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Both documents are parsed and walked together; key order does not matter, and each difference is shown with its $.path." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-diff","/markdown-diff"],
    },
    "/csv-diff": {
        toolName: "CSV Diff",
        pagePath: "/csv-diff",
        what: "Compare two CSV files row by row or by a key column.",
        steps: [
            "Paste the first CSV.",
            "Paste the second CSV.",
            "Optionally set a key column to match rows."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "With a key column, rows are matched by key and each changed cell is listed; without one, rows are compared in order." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/markdown-diff","/csv-join"],
    },
    "/markdown-diff": {
        toolName: "Markdown Diff",
        pagePath: "/markdown-diff",
        what: "Compare two Markdown documents and see the changed lines and words.",
        steps: [
            "Paste the original Markdown.",
            "Paste the changed Markdown.",
            "Review the differences."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The Markdown source is compared line by line, with optional word-level changes." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-join","/mail-merge"],
    },
    "/csv-join": {
        toolName: "CSV Join",
        pagePath: "/csv-join",
        what: "Join two CSV files on a shared column (inner, left, right or full join).",
        steps: [
            "Paste the left and right CSV.",
            "Choose the join column and type.",
            "Copy the joined CSV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Rows with matching key values are combined like a SQL join; duplicate column names from the right get a _2 suffix." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/mail-merge","/text-diff"],
    },
    "/mail-merge": {
        toolName: "Mail Merge",
        pagePath: "/mail-merge",
        what: "Fill a text template with each row of CSV data.",
        steps: [
            "Write a template with {{column}} placeholders.",
            "Paste CSV data with matching column names.",
            "Copy the merged documents."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each row produces one copy of the template with {{column}} replaced; {{column | fallback}} supplies a default for empty values." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-diff","/diff-checker"],
    },
    "/pst-time-now": {
        toolName: "PST Time Now",
        pagePath: "/pst-time-now",
        what: "See the current time in Pacific Time (PST/PDT), live.",
        steps: [
            "Open the page to see the live time.",
            "Compare with other zones below.",
            "Switch between 12- and 24-hour format."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The time comes from your device clock and is shown in the America/Los_Angeles time zone, which switches between PST and PDT automatically." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/browser-info","/keyboard-event-inspector"],
    },
    "/est-time-now": {
        toolName: "EST Time Now",
        pagePath: "/est-time-now",
        what: "See the current time in Eastern Time (EST/EDT), live.",
        steps: [
            "Open the page to see the live time.",
            "Compare with other zones below.",
            "Switch between 12- and 24-hour format."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The time comes from your device clock and is shown in the America/New_York time zone, which switches between EST and EDT automatically." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/keyboard-event-inspector","/pst-time-now"],
    },
    "/cst-time-now": {
        toolName: "CST Time Now",
        pagePath: "/cst-time-now",
        what: "See the current time in Central Time (CST/CDT), live.",
        steps: [
            "Open the page to see the live time.",
            "Compare with other zones below.",
            "Switch between 12- and 24-hour format."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The time comes from your device clock and is shown in the America/Chicago time zone, which switches between CST and CDT automatically." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pst-time-now","/est-time-now"],
    },
    "/world-clock": {
        toolName: "World Clock",
        pagePath: "/world-clock",
        what: "Live clocks for cities around the world; add any time zone.",
        steps: [
            "See the live times.",
            "Add a city or any IANA time zone.",
            "Remove the ones you don't need."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each clock formats your device time in its IANA time zone, so daylight saving is applied automatically." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/est-time-now","/cst-time-now"],
    },
    "/countdown-timer": {
        toolName: "Countdown Timer",
        pagePath: "/countdown-timer",
        what: "A simple countdown timer with pause, resume and an alarm beep.",
        steps: [
            "Enter a duration like 5m or 1h30m.",
            "Press Start.",
            "Pause or reset at any time."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The timer counts down against the clock, so it stays accurate even if the tab is in the background." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/cst-time-now","/world-clock"],
    },
    "/event-countdown": {
        toolName: "Event Countdown",
        pagePath: "/event-countdown",
        what: "Count down the days, hours, minutes and seconds to any event.",
        steps: [
            "Name your event.",
            "Pick the date and time.",
            "Watch the live countdown."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The remaining time is the event time minus the current time in your local time zone." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/world-clock","/countdown-timer"],
    },
    "/pomodoro-timer": {
        toolName: "Pomodoro Timer",
        pagePath: "/pomodoro-timer",
        what: "A pomodoro focus timer with short and long breaks.",
        steps: [
            "Set focus and break lengths.",
            "Press Start.",
            "Work until the beep, then take the break."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Focus sessions alternate with short breaks; after the chosen number of rounds a long break follows." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/countdown-timer","/event-countdown"],
    },
    "/encrypt-text": {
        toolName: "Encrypt Text",
        pagePath: "/encrypt-text",
        what: "Encrypt text with a passphrase using AES-256-GCM, entirely in your browser.",
        steps: [
            "Enter the text and a strong passphrase.",
            "Press Run.",
            "Share the encrypted text; send the passphrase separately."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A 256-bit key is derived from your passphrase with PBKDF2-SHA-256 (600,000 iterations) and a random salt, then AES-GCM encrypts and authenticates the text." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pem-der-converter","/jwk-pem-converter"],
    },
    "/decrypt-text": {
        toolName: "Decrypt Text",
        pagePath: "/decrypt-text",
        what: "Decrypt text that was encrypted with the Encrypt Text tool.",
        steps: [
            "Paste the encrypted text.",
            "Enter the passphrase.",
            "Press Run to read the message."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The salt and IV stored in the text are used to re-derive the key; AES-GCM refuses to decrypt if the passphrase is wrong or the text was altered." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/jwk-pem-converter","/encrypted-share-link"],
    },
    "/jwt-generator": {
        toolName: "JWT Generator",
        pagePath: "/jwt-generator",
        what: "Create and sign HS256, HS384 or HS512 JSON Web Tokens.",
        steps: [
            "Write the payload as JSON.",
            "Enter a secret and choose the algorithm.",
            "Press Run and copy the token."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The header and payload are Base64URL-encoded and signed with HMAC using the Web Crypto API." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/encrypted-share-link","/csp-generator"],
    },
    "/key-pair-generator": {
        toolName: "Key Pair Generator",
        pagePath: "/key-pair-generator",
        what: "Generate RSA, ECDSA or Ed25519 key pairs as PEM or JWK.",
        steps: [
            "Choose an algorithm and format.",
            "Press Run.",
            "Save the private key somewhere safe."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Keys are generated by the browser's Web Crypto API with a cryptographic random source and exported as SPKI/PKCS#8 PEM or JWK." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csp-generator","/encrypt-text"],
    },
    "/rsa-key-generator": {
        toolName: "RSA Key Generator",
        pagePath: "/rsa-key-generator",
        what: "Generate RSA public/private key pairs (2048, 3072 or 4096-bit) in PEM.",
        steps: [
            "Choose a key size.",
            "Press Run (4096-bit can take a few seconds).",
            "Save the private key securely."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser's Web Crypto API generates the RSA key pair with public exponent 65537." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/encrypt-text","/decrypt-text"],
    },
    "/ssh-key-fingerprint": {
        toolName: "SSH Key Fingerprint",
        pagePath: "/ssh-key-fingerprint",
        what: "Get the SHA256 fingerprint of SSH public keys.",
        steps: [
            "Paste one or more SSH public keys (for example from id_ed25519.pub).",
            "Press Run.",
            "Compare with ssh-keygen -lf output."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The Base64 key blob is hashed with SHA-256 and shown as SHA256:… exactly like ssh-keygen -l; RSA keys also show their size." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/decrypt-text","/jwt-generator"],
    },
    "/pem-der-converter": {
        toolName: "PEM DER Converter",
        pagePath: "/pem-der-converter",
        what: "Convert between PEM and DER (Base64 or hex) for certificates and keys.",
        steps: [
            "Choose the direction.",
            "Paste the PEM block or the Base64/hex DER.",
            "Press Run and copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "PEM is Base64 DER between BEGIN/END lines; the converter adds or removes that wrapper and shows DER as Base64 and hex." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/jwt-generator","/key-pair-generator"],
    },
    "/jwk-pem-converter": {
        toolName: "JWK PEM Converter",
        pagePath: "/jwk-pem-converter",
        what: "Convert keys between JWK and PEM (RSA, EC and Ed25519).",
        steps: [
            "Paste a JWK or a PEM key.",
            "Press Run.",
            "Copy the converted key."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The key is imported with the Web Crypto API and exported in the other format; private keys become PKCS#8 and public keys SPKI." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/key-pair-generator","/rsa-key-generator"],
    },
    "/encrypted-share-link": {
        toolName: "Encrypted Share Link",
        pagePath: "/encrypted-share-link",
        what: "Create a link that carries an encrypted message only the passphrase can open.",
        steps: [
            "Write a message and passphrase, then Run to get a link.",
            "Share the link and the passphrase separately.",
            "To read one, switch to Open link and paste it."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The message is encrypted with AES-256-GCM and placed after # in the URL, which browsers never send to a server." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/rsa-key-generator","/ssh-key-fingerprint"],
    },
    "/csp-generator": {
        toolName: "CSP Generator",
        pagePath: "/csp-generator",
        what: "Build a Content-Security-Policy header with safe defaults.",
        steps: [
            "Fill in the sources for each directive.",
            "Press Run.",
            "Copy the header, meta tag or Nginx line."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each directive lists allowed sources; keywords like self and none are quoted for you and risky choices are flagged." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/ssh-key-fingerprint","/pem-der-converter"],
    },
    "/json5-to-json": {
        toolName: "JSON5 To JSON",
        pagePath: "/json5-to-json",
        what: "Convert JSON5 (comments, trailing commas, single quotes) to strict JSON.",
        steps: [
            "Paste JSON5.",
            "Choose an indent.",
            "Copy the strict JSON."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A JSON5 parser accepts comments, unquoted keys, single quotes, trailing commas, hex numbers and Infinity, then writes standard JSON." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/xml-validator","/xpath-tester"],
    },
    "/yaml-json-converter": {
        toolName: "YAML JSON Converter",
        pagePath: "/yaml-json-converter",
        what: "Convert YAML to JSON and JSON to YAML.",
        steps: [
            "Choose the direction.",
            "Paste YAML or JSON.",
            "Press Run and copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "YAML is parsed with js-yaml using the JSON-compatible schema (loaded only when you convert); multiple YAML documents become a JSON array." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/matrix-calculator","/printable-calendar"],
    },
    "/toml-json-converter": {
        toolName: "TOML JSON Converter",
        pagePath: "/toml-json-converter",
        what: "Convert TOML to JSON and JSON to TOML.",
        steps: [
            "Choose the direction.",
            "Paste TOML or JSON.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Tables, arrays of tables, inline tables, strings, numbers, booleans and dates are supported; errors show the line number." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/markdown-to-html","/markdown-formatter"],
    },
    "/jsonpath-tester": {
        toolName: "JSONPath Tester",
        pagePath: "/jsonpath-tester",
        what: "Test JSONPath expressions against your JSON.",
        steps: [
            "Paste JSON.",
            "Type a JSONPath expression.",
            "Read the matching values."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Supports $, .key, ['key'], [n], [*], [start:end], recursive .. and filters like [?(@.price < 10)]." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/markdown-formatter","/json5-to-json"],
    },
    "/xml-to-json": {
        toolName: "XML To JSON",
        pagePath: "/xml-to-json",
        what: "Convert XML to JSON with attributes and repeated elements handled.",
        steps: [
            "Paste XML.",
            "Choose the attribute prefix.",
            "Copy the JSON."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Elements become keys, repeated elements become arrays, attributes get the prefix and mixed text goes in #text." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json5-to-json","/toml-json-converter"],
    },
    "/xml-validator": {
        toolName: "XML Validator",
        pagePath: "/xml-validator",
        what: "Check that XML is well-formed and find the line and column of errors.",
        steps: [
            "Paste XML.",
            "Read 'Well-formed' or the error location."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The parser checks tag nesting, matching close tags, quoted attributes, entities and a single root element." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/toml-json-converter","/jsonpath-tester"],
    },
    "/xpath-tester": {
        toolName: "XPath Tester",
        pagePath: "/xpath-tester",
        what: "Test XPath expressions against XML.",
        steps: [
            "Paste XML.",
            "Type an XPath expression.",
            "Read the matching nodes."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Supports absolute and // paths, *, @attributes, text(), [n], last() and [@attr='value'] or [child='value'] predicates." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/jsonpath-tester","/xml-to-json"],
    },
    "/markdown-to-html": {
        toolName: "Markdown To HTML",
        pagePath: "/markdown-to-html",
        what: "Convert Markdown to clean HTML.",
        steps: [
            "Paste Markdown.",
            "Choose the options.",
            "Copy the HTML."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Headings, emphasis, links, images, lists, task lists, tables, blockquotes and code blocks are converted; raw HTML is escaped so the output is safe." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/xml-to-json","/xml-validator"],
    },
    "/markdown-formatter": {
        toolName: "Markdown Formatter",
        pagePath: "/markdown-formatter",
        what: "Tidy Markdown: consistent list markers, heading spacing and numbering.",
        steps: [
            "Paste Markdown.",
            "Pick the bullet style.",
            "Copy the formatted Markdown."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Headings get a space after # and blank lines around them, bullets are unified, numbered lists are renumbered and trailing spaces removed; code blocks are left untouched." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/xml-validator","/xpath-tester"],
    },
    "/markdown-editor": {
        toolName: "Markdown Editor",
        pagePath: "/markdown-editor",
        what: "Write Markdown with a live preview. Your draft is saved in this browser only.",
        steps: [
            "Type Markdown on the left.",
            "See the preview on the right.",
            "Download as .md or HTML."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The preview uses a safe Markdown renderer that escapes raw HTML; drafts are kept in your browser's local storage." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pomodoro-timer","/browser-info"],
    },
    "/timestamp-converter": {
        toolName: "Timestamp Converter",
        pagePath: "/timestamp-converter",
        what: "Convert Unix timestamps to readable dates and dates to timestamps.",
        steps: [
            "Enter a timestamp or a date.",
            "Read it in UTC, ISO 8601 and your local time."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Numbers with 11 or more digits are treated as milliseconds; dates are parsed by the browser." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: [],
    },
    "/resolution-calculator": {
        toolName: "Resolution Calculator",
        pagePath: "/resolution-calculator",
        what: "Calculate aspect ratio, megapixels and pixel density for a screen resolution.",
        steps: [
            "Enter the width and height.",
            "Optionally enter the screen's diagonal size.",
            "Read the ratio, megapixels and PPI."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "PPI is the diagonal in pixels (√(w² + h²)) divided by the diagonal in inches." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/scientific-calculator-pro","/cash-flow-forecast"],
    },
    "/matrix-calculator": {
        toolName: "Matrix Calculator",
        pagePath: "/matrix-calculator",
        what: "Add, subtract, multiply, transpose and invert matrices and find determinants.",
        steps: [
            "Enter matrix A, one row per line.",
            "Enter matrix B if the operation needs it.",
            "Choose an operation and read the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Determinants and inverses use Gaussian elimination with partial pivoting." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/cash-flow-forecast","/business-model-canvas"],
    },
    "/printable-calendar": {
        toolName: "Printable Calendar",
        pagePath: "/printable-calendar",
        what: "Generate a printable monthly or yearly calendar.",
        steps: [
            "Choose the year and month.",
            "Pick the first day of the week.",
            "Press Run, then print or copy."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each month is laid out in weeks starting on your chosen day, using the Gregorian calendar." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/business-model-canvas","/email-signature-generator"],
    },
    "/scientific-calculator-pro": {
        toolName: "Scientific Calculator Pro",
        pagePath: "/scientific-calculator-pro",
        what: "A scientific calculator with variables, constants and multi-line worksheets.",
        steps: [
            "Type expressions, one per line.",
            "Assign variables with x = 5 and reuse them.",
            "Read each result; ans is the previous one."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each line is evaluated by a safe expression parser (no eval) with trig, logs, powers, factorials, constants and your own variables." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/email-signature-generator","/csv-splitter"],
    },
    "/cash-flow-forecast": {
        toolName: "Cash Flow Forecast",
        pagePath: "/cash-flow-forecast",
        what: "Forecast monthly cash flow and runway from income, expenses and growth.",
        steps: [
            "Enter starting cash, income and expenses.",
            "Add monthly growth rates.",
            "Press Run to see the forecast and runway."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each month's income and expenses grow by their monthly rate and the net is added to the running balance." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-splitter","/yaml-json-converter"],
    },
    "/business-model-canvas": {
        toolName: "Business Model Canvas",
        pagePath: "/business-model-canvas",
        what: "Fill in the nine blocks of a Business Model Canvas and export it as Markdown.",
        steps: [
            "Fill in each block (separate items with ;).",
            "Press Run.",
            "Copy the Markdown canvas."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The nine standard blocks are listed in order, and any empty blocks are flagged." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/yaml-json-converter","/resolution-calculator"],
    },
    "/email-signature-generator": {
        toolName: "Email Signature Generator",
        pagePath: "/email-signature-generator",
        what: "Create a clean HTML email signature for Gmail, Outlook and Apple Mail.",
        steps: [
            "Fill in your details.",
            "Press Run.",
            "Paste the HTML into your email signature settings."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The signature is a small table with inline styles, which email clients render consistently." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/resolution-calculator","/matrix-calculator"],
    },
    "/browser-info": {
        toolName: "Browser Info",
        pagePath: "/browser-info",
        what: "See your browser, screen, preferences and supported features. Nothing is sent anywhere.",
        steps: [
            "Open the page.",
            "Read your browser and device details.",
            "Copy them for a bug report."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Everything is read locally from browser APIs such as navigator, screen and matchMedia." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pomodoro-timer","/markdown-editor"],
    },
    "/keyboard-event-inspector": {
        toolName: "Keyboard Event Inspector",
        pagePath: "/keyboard-event-inspector",
        what: "Press any key to see its key, code, keyCode, location and modifiers.",
        steps: [
            "Focus the capture area.",
            "Press keys or shortcuts.",
            "Read the event properties."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Shows the KeyboardEvent properties your code receives: key, code, the legacy keyCode, location and modifier keys." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/markdown-editor","/browser-info"],
    },
    "/csv-splitter": {
        toolName: "CSV Splitter",
        pagePath: "/csv-splitter",
        what: "Split a large CSV into smaller files by rows or number of parts.",
        steps: [
            "Paste CSV with a header row.",
            "Choose rows per file or number of files.",
            "Copy each part."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Rows are divided into consecutive chunks, each optionally starting with the header row." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/scientific-calculator-pro","/cash-flow-forecast"],
    },
    "/box-shadow-generator": {
        toolName: "Box Shadow Generator",
        pagePath: "/box-shadow-generator",
        what: "Design CSS box shadows with a live preview.",
        steps: [
            "Adjust the shadow controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "box-shadow takes x and y offsets, blur, spread and a colour; the opacity is applied to the colour as rgb() with alpha." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-shadow-generator","/border-radius-generator"],
    },
    "/text-shadow-generator": {
        toolName: "Text Shadow Generator",
        pagePath: "/text-shadow-generator",
        what: "Create CSS text shadows with a live preview.",
        steps: [
            "Adjust the shadow controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "text-shadow takes x and y offsets, a blur radius and a colour." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/border-radius-generator","/dashed-border-generator"],
    },
    "/border-radius-generator": {
        toolName: "Border Radius Generator",
        pagePath: "/border-radius-generator",
        what: "Set each corner's radius and copy the CSS border-radius.",
        steps: [
            "Adjust the corner controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Four equal corners collapse to one value; otherwise the order is top-left, top-right, bottom-right, bottom-left." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/dashed-border-generator","/css-triangle-generator"],
    },
    "/dashed-border-generator": {
        toolName: "Dashed Border Generator",
        pagePath: "/dashed-border-generator",
        what: "Create dashed borders with custom dash length, gap and corner radius.",
        steps: [
            "Adjust the border controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The border is drawn by an inline SVG background with stroke-dasharray, which gives exact control over dashes and gaps." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-triangle-generator","/css-gradient-generator"],
    },
    "/css-triangle-generator": {
        toolName: "CSS Triangle Generator",
        pagePath: "/css-triangle-generator",
        what: "Make pure-CSS triangles pointing in any direction.",
        steps: [
            "Adjust the triangle controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A zero-size element with three transparent borders and one coloured border draws a triangle." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-gradient-generator","/gradient-text-generator"],
    },
    "/css-gradient-generator": {
        toolName: "CSS Gradient Generator",
        pagePath: "/css-gradient-generator",
        what: "Build linear, radial and conic CSS gradients with up to four colours.",
        steps: [
            "Adjust the gradient controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Colour stops are listed with their positions; linear uses the angle, conic starts from it and radial spreads from the centre." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/gradient-text-generator","/mesh-gradient-generator"],
    },
    "/gradient-text-generator": {
        toolName: "Gradient Text Generator",
        pagePath: "/gradient-text-generator",
        what: "Fill text with a CSS gradient using background-clip.",
        steps: [
            "Adjust the gradient controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The gradient is painted as the background and clipped to the text with background-clip: text and a transparent text fill." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/mesh-gradient-generator","/css-pattern-generator"],
    },
    "/mesh-gradient-generator": {
        toolName: "Mesh Gradient Generator",
        pagePath: "/mesh-gradient-generator",
        what: "Create soft mesh gradients from layered radial gradients.",
        steps: [
            "Adjust the mesh controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Four radial gradients anchored at the corners fade into each other over the base colour." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-pattern-generator","/css-noise-generator"],
    },
    "/css-pattern-generator": {
        toolName: "CSS Pattern Generator",
        pagePath: "/css-pattern-generator",
        what: "Generate dot, grid, stripe, checkerboard and zigzag CSS background patterns.",
        steps: [
            "Adjust the pattern controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each pattern is built from repeating CSS gradients, so it needs no image files." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-noise-generator","/noise-texture-generator"],
    },
    "/css-noise-generator": {
        toolName: "CSS Noise Generator",
        pagePath: "/css-noise-generator",
        what: "Add a film-grain noise texture to any background with CSS.",
        steps: [
            "Adjust the noise controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "An inline SVG feTurbulence filter is layered over the base colour as a background image." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/noise-texture-generator","/background-generator"],
    },
    "/noise-texture-generator": {
        toolName: "Noise Texture Generator",
        pagePath: "/noise-texture-generator",
        what: "Generate tileable SVG noise textures for backgrounds.",
        steps: [
            "Adjust the noise controls.",
            "Check the preview.",
            "Download the SVG tile."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The texture is an SVG feTurbulence filter with stitchTiles, so the tile repeats seamlessly." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/background-generator","/glassmorphism-generator"],
    },
    "/background-generator": {
        toolName: "Background Generator",
        pagePath: "/background-generator",
        what: "Generate aurora, sunset, spotlight and wave CSS backgrounds.",
        steps: [
            "Adjust the background controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each style layers CSS gradients; no images are used." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/glassmorphism-generator","/neumorphism-generator"],
    },
    "/glassmorphism-generator": {
        toolName: "Glassmorphism Generator",
        pagePath: "/glassmorphism-generator",
        what: "Create frosted-glass CSS cards with backdrop blur.",
        steps: [
            "Adjust the glass controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "backdrop-filter blurs what is behind the element, and a translucent background and light border give the glass edge." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/neumorphism-generator","/neo-brutalism-generator"],
    },
    "/neumorphism-generator": {
        toolName: "Neumorphism Generator",
        pagePath: "/neumorphism-generator",
        what: "Generate soft-UI neumorphic shadows for flat, concave, convex and pressed shapes.",
        steps: [
            "Adjust the shadow controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A darker and a lighter shadow are cast in opposite directions from the surface colour." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/neo-brutalism-generator","/css-button-generator"],
    },
    "/neo-brutalism-generator": {
        toolName: "Neo Brutalism Generator",
        pagePath: "/neo-brutalism-generator",
        what: "Create bold neo-brutalist boxes and buttons with hard shadows.",
        steps: [
            "Adjust the style controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A solid border plus an unblurred offset box-shadow gives the flat, high-contrast look." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-button-generator","/scrollbar-styler"],
    },
    "/css-button-generator": {
        toolName: "CSS Button Generator",
        pagePath: "/css-button-generator",
        what: "Design CSS buttons with hover and focus styles.",
        steps: [
            "Adjust the button controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The CSS includes the button, a hover lift and a visible focus outline for keyboard users." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/scrollbar-styler","/clip-path-maker"],
    },
    "/scrollbar-styler": {
        toolName: "Scrollbar Styler",
        pagePath: "/scrollbar-styler",
        what: "Style scrollbars with CSS for Chrome, Edge, Safari and Firefox.",
        steps: [
            "Adjust the scrollbar controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "It outputs both the standard scrollbar-color and scrollbar-width properties and the ::-webkit-scrollbar rules." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/clip-path-maker","/css-loader-generator"],
    },
    "/clip-path-maker": {
        toolName: "Clip Path Maker",
        pagePath: "/clip-path-maker",
        what: "Clip elements into triangles, stars, hexagons and custom polygons.",
        steps: [
            "Adjust the shape controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "clip-path hides everything outside the shape; polygons use percentage points relative to the element." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-loader-generator","/css-keyframes-generator"],
    },
    "/css-loader-generator": {
        toolName: "CSS Loader Generator",
        pagePath: "/css-loader-generator",
        what: "Create pure-CSS loading spinners, dots, bars and pulses.",
        steps: [
            "Adjust the loader controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each loader is a few elements animated with CSS @keyframes; no JavaScript or images." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-keyframes-generator","/cubic-bezier-editor"],
    },
    "/css-keyframes-generator": {
        toolName: "CSS Keyframes Generator",
        pagePath: "/css-keyframes-generator",
        what: "Generate CSS @keyframes animations like fade, slide, bounce and shake.",
        steps: [
            "Adjust the animation controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The @keyframes rule and an animation shorthand are generated together." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/cubic-bezier-editor","/css-grid-generator"],
    },
    "/cubic-bezier-editor": {
        toolName: "Cubic Bezier Editor",
        pagePath: "/cubic-bezier-editor",
        what: "Design custom CSS easing curves with cubic-bezier().",
        steps: [
            "Adjust the curve controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The two control points shape how progress changes over time; y values outside 0-1 create overshoot." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-grid-generator","/flexbox-playground"],
    },
    "/css-grid-generator": {
        toolName: "CSS Grid Generator",
        pagePath: "/css-grid-generator",
        what: "Generate CSS grid layouts with columns, rows and gaps.",
        steps: [
            "Adjust the grid controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "grid-template-columns uses repeat() with equal fractions, or auto-fill with minmax() for a responsive grid." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/flexbox-playground","/svg-blob-generator"],
    },
    "/flexbox-playground": {
        toolName: "Flexbox Playground",
        pagePath: "/flexbox-playground",
        what: "Experiment with flexbox direction, wrap, justify, align and gap.",
        steps: [
            "Adjust the flexbox controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each control maps to one flex container property, and the preview shows how the items respond." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/svg-blob-generator","/css-blob-generator"],
    },
    "/svg-blob-generator": {
        toolName: "SVG Blob Generator",
        pagePath: "/svg-blob-generator",
        what: "Generate random organic SVG blob shapes.",
        steps: [
            "Adjust the blob controls.",
            "Change the seed for new shapes.",
            "Download the SVG."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Points are placed around a circle at random distances, then joined with smooth quadratic curves." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-blob-generator","/svg-wave-generator"],
    },
    "/css-blob-generator": {
        toolName: "CSS Blob Generator",
        pagePath: "/css-blob-generator",
        what: "Make organic blob shapes with pure CSS border-radius.",
        steps: [
            "Adjust the blob controls.",
            "Check the live preview.",
            "Copy or download the code."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The eight-value border-radius syntax gives each corner its own horizontal and vertical radius." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/svg-wave-generator","/pattern-generator"],
    },
    "/svg-wave-generator": {
        toolName: "SVG Wave Generator",
        pagePath: "/svg-wave-generator",
        what: "Generate layered SVG wave dividers for page sections.",
        steps: [
            "Adjust the wave controls.",
            "Check the preview.",
            "Download the SVG."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each layer is a path of quadratic curves alternating above and below a baseline, with increasing opacity." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pattern-generator","/css-filter-from-color"],
    },
    "/pattern-generator": {
        toolName: "Pattern Generator",
        pagePath: "/pattern-generator",
        what: "Create seamless SVG patterns of circles, squares, lines and waves.",
        steps: [
            "Choose a shape and tile size.",
            "Pick colours.",
            "Download the SVG pattern."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "An SVG <pattern> tile is repeated across the canvas; use the SVG as a repeating background." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-filter-from-color","/dark-mode-palette-generator"],
    },
    "/css-filter-from-color": {
        toolName: "CSS Filter From Color",
        pagePath: "/css-filter-from-color",
        what: "Find the CSS filter that turns a black icon into any colour.",
        steps: [
            "Pick the target colour.",
            "Check the preview against the target.",
            "Copy the filter."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A search tries combinations of invert, sepia, saturate, hue-rotate, brightness and contrast until black matches the target colour." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/dark-mode-palette-generator","/box-shadow-generator"],
    },
    "/dark-mode-palette-generator": {
        toolName: "Dark Mode Palette Generator",
        pagePath: "/dark-mode-palette-generator",
        what: "Generate light and dark theme CSS variables from a brand colour.",
        steps: [
            "Pick your brand colour.",
            "Choose a neutral tone.",
            "Copy the CSS variables."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Light and dark sets of background, surface, text, muted, border and primary variables are output for prefers-color-scheme and a data-theme toggle." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/box-shadow-generator","/text-shadow-generator"],
    },
    "/wav-to-mp3": {
        toolName: "WAV To MP3",
        pagePath: "/wav-to-mp3",
        what: "Convert WAV audio to MP3 in your browser. Files stay on this device.",
        steps: [
            "Choose a WAV file.",
            "Pick a bitrate.",
            "Download the MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The audio is decoded by the browser and encoded to MP3 with a JavaScript LAME encoder, entirely on your device." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/m4a-to-mp3","/ogg-to-mp3"],
    },
    "/ogg-to-mp3": {
        toolName: "OGG To MP3",
        pagePath: "/ogg-to-mp3",
        what: "Convert OGG and Opus audio to MP3 in your browser. Files stay on this device.",
        steps: [
            "Choose an OGG file.",
            "Pick a bitrate.",
            "Download the MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The audio is decoded by the browser and encoded to MP3 with a JavaScript LAME encoder, entirely on your device." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/wav-to-mp3","/m4a-to-mp3"],
    },
    "/m4a-to-mp3": {
        toolName: "M4A To MP3",
        pagePath: "/m4a-to-mp3",
        what: "Convert M4A and AAC audio to MP3 in your browser. Files stay on this device.",
        steps: [
            "Choose an M4A file.",
            "Pick a bitrate.",
            "Download the MP3."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The audio is decoded by the browser and encoded to MP3 with a JavaScript LAME encoder, entirely on your device." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/ogg-to-mp3","/wav-to-mp3"],
    },
    "/mp3-to-wav": {
        toolName: "MP3 To WAV",
        pagePath: "/mp3-to-wav",
        what: "Convert MP3 audio to uncompressed WAV in your browser. Files stay on this device.",
        steps: [
            "Choose an MP3 file.",
            "Keep WAV selected.",
            "Convert and download."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The browser decodes the MP3 and writes the samples as 16-bit PCM WAV on your device." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/webm-to-mp4","/mp4-to-webm"],
    },
    "/mp4-to-webm": {
        toolName: "MP4 To WebM",
        pagePath: "/mp4-to-webm",
        what: "Convert MP4 video to WebM in your browser. Files stay on this device.",
        steps: [
            "Choose an MP4 file.",
            "Pick resolution and quality.",
            "Convert and download the WebM."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The video is played into a canvas and re-recorded with the browser's MediaRecorder as VP9 or VP8 WebM." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/mp3-to-wav","/mov-to-mp4"],
    },
    "/mov-to-mp4": {
        toolName: "MOV To MP4",
        pagePath: "/mov-to-mp4",
        what: "Convert MOV video to MP4 in your browser. Files stay on this device.",
        steps: [
            "Choose a MOV file.",
            "Pick resolution and quality.",
            "Convert and download the MP4."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The video is re-recorded with the browser's MediaRecorder; MP4 output needs a browser that can record H.264 (Chrome, Edge or Safari)." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/mp4-to-webm","/webm-to-mp4"],
    },
    "/webm-to-mp4": {
        toolName: "WebM To MP4",
        pagePath: "/webm-to-mp4",
        what: "Convert WebM video to MP4 in your browser. Files stay on this device.",
        steps: [
            "Choose a WebM file.",
            "Pick resolution and quality.",
            "Convert and download the MP4."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The video is re-recorded with the browser's MediaRecorder; MP4 output needs a browser that can record H.264 (Chrome, Edge or Safari)." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/mov-to-mp4","/mp3-to-wav"],
    },
    "/ratio-calculator": {
        toolName: "Ratio Calculator",
        pagePath: "/ratio-calculator",
        what: "Simplify ratios, scale them and split an amount in a given ratio.",
        steps: [
            "Enter a ratio such as 4:6.",
            "Optionally enter an amount to split or a value to scale to.",
            "Read the simplified and scaled ratios."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Parts are scaled to whole numbers and divided by their greatest common divisor. Splitting divides the amount by each part's share of the total." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/proportion-calculator","/prime-checker"],
    },
    "/proportion-calculator": {
        toolName: "Proportion Calculator",
        pagePath: "/proportion-calculator",
        what: "Solve A/B = C/D for the missing value.",
        steps: [
            "Fill in three of A, B, C and D.",
            "Leave the unknown empty.",
            "Read the missing value."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Cross-multiplication: A × D = B × C, so the missing value is the product of two known values divided by the third." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/prime-checker","/linear-equation-solver"],
    },
    "/prime-checker": {
        toolName: "Prime Checker",
        pagePath: "/prime-checker",
        what: "Check whether a number is prime and see its prime factors.",
        steps: [
            "Enter a whole number (up to 40 digits).",
            "Read whether it is prime, its factors and the nearest primes."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A deterministic Miller-Rabin test decides primality; trial division finds small factors." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/linear-equation-solver","/ratio-calculator"],
    },
    "/linear-equation-solver": {
        toolName: "Linear Equation Solver",
        pagePath: "/linear-equation-solver",
        what: "Solve linear equations in one variable, like 3x + 5 = 20.",
        steps: [
            "Type an equation with one variable.",
            "Read the solution and a check."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Variable terms are collected on the left and constants on the right, then both sides are divided by the coefficient." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/ratio-calculator","/proportion-calculator"],
    },
    "/swot-analysis": {
        toolName: "SWOT Analysis",
        pagePath: "/swot-analysis",
        what: "Build a SWOT analysis with TOWS strategy prompts, ready to copy as Markdown.",
        steps: [
            "Enter items for each quadrant, separated by semicolons.",
            "Press Run.",
            "Copy the Markdown."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each quadrant becomes a list, and TOWS prompts pair strengths and weaknesses with opportunities and threats." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/nda-generator","/short-video-safe-zones"],
    },
    "/privacy-policy-generator": {
        toolName: "Privacy Policy Generator",
        pagePath: "/privacy-policy-generator",
        what: "Generate a starter privacy policy for a website or app.",
        steps: [
            "Fill in your company and contact details.",
            "List the data and providers you use.",
            "Press Run and review the draft."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Sections are filled from your answers. It is a starting template, not legal advice." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/short-video-safe-zones","/swot-analysis"],
    },
    "/nda-generator": {
        toolName: "NDA Generator",
        pagePath: "/nda-generator",
        what: "Generate a mutual or one-way non-disclosure agreement draft.",
        steps: [
            "Enter both parties and the purpose.",
            "Choose mutual or one-way and the term.",
            "Press Run and review the draft."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Standard NDA clauses are filled in with your parties, purpose, term and governing law. It is a starting template, not legal advice." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/swot-analysis","/privacy-policy-generator"],
    },
    "/short-video-safe-zones": {
        toolName: "Short Video Safe Zones",
        pagePath: "/short-video-safe-zones",
        what: "Find the safe area for text and faces in TikTok, Reels and Shorts videos.",
        steps: [
            "Choose a platform.",
            "Enter your frame size.",
            "Keep key text inside the safe area."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Typical overlay margins for each app (status bar, captions and action buttons) are scaled from a 1080 × 1920 frame to your size." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/privacy-policy-generator","/nda-generator"],
    },
    "/uuid-generator": {
        toolName: "UUID Generator",
        pagePath: "/uuid-generator",
        what: "Generate random v4 or time-ordered v7 UUIDs.",
        steps: [
            "Choose how many and which version.",
            "Press Run.",
            "Copy the UUIDs."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "v4 UUIDs use 122 random bits from the browser's cryptographic generator. v7 UUIDs start with the current Unix time in milliseconds so they sort by creation time." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/nanoid-generator","/random-string-generator"],
    },
    "/nanoid-generator": {
        toolName: "NanoID Generator",
        pagePath: "/nanoid-generator",
        what: "Generate compact, URL-safe NanoIDs with a custom length and alphabet.",
        steps: [
            "Pick a length and alphabet.",
            "Press Run.",
            "Copy the IDs."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each character is chosen uniformly from the alphabet using the browser's cryptographic random generator, with no modulo bias." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/random-string-generator","/random-hex-generator"],
    },
    "/random-string-generator": {
        toolName: "Random String Generator",
        pagePath: "/random-string-generator",
        what: "Generate secure random strings from letters, digits and symbols.",
        steps: [
            "Choose the length and character set.",
            "Press Run.",
            "Copy the strings."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Characters are drawn uniformly with crypto.getRandomValues and rejection sampling." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/random-hex-generator","/random-bytes-generator"],
    },
    "/random-hex-generator": {
        toolName: "Random Hex Generator",
        pagePath: "/random-hex-generator",
        what: "Generate random hexadecimal strings for keys, tokens and test data.",
        steps: [
            "Choose the number of hex digits.",
            "Press Run.",
            "Copy the values."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Random bytes from the browser's cryptographic generator are written as hex, two digits per byte." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/random-bytes-generator","/random-number-generator"],
    },
    "/random-bytes-generator": {
        toolName: "Random Bytes Generator",
        pagePath: "/random-bytes-generator",
        what: "Generate cryptographically secure random bytes as hex, Base64 or arrays.",
        steps: [
            "Choose the number of bytes and output format.",
            "Press Run.",
            "Copy the bytes."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Bytes come from crypto.getRandomValues, the same source used for keys and nonces." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/random-number-generator","/dice-roller"],
    },
    "/random-number-generator": {
        toolName: "Random Number Generator",
        pagePath: "/random-number-generator",
        what: "Generate random numbers in a range, with decimals, sorting and no repeats.",
        steps: [
            "Set the minimum and maximum.",
            "Choose how many and any options.",
            "Press Run."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each number is uniform over the range, including both ends, using the browser's cryptographic generator." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/dice-roller","/backup-codes-generator"],
    },
    "/dice-roller": {
        toolName: "Dice Roller",
        pagePath: "/dice-roller",
        what: "Roll dice using notation like 2d6+3, d20 or 4d6kh3.",
        steps: [
            "Enter dice notation.",
            "Choose how many rolls.",
            "Press Run to roll."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "NdS rolls N dice with S sides. kh/kl keeps the highest or lowest dice; + and − add modifiers. Every face is equally likely." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/backup-codes-generator","/random-ip-mac-generator"],
    },
    "/backup-codes-generator": {
        toolName: "Backup Codes Generator",
        pagePath: "/backup-codes-generator",
        what: "Generate unique one-time backup codes for account recovery.",
        steps: [
            "Choose how many codes and how long.",
            "Press Run.",
            "Store the codes somewhere safe."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Codes are unique and drawn from an alphabet without look-alike characters using the browser's cryptographic generator." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/random-ip-mac-generator","/random-color-generator"],
    },
    "/random-ip-mac-generator": {
        toolName: "Random IP MAC Generator",
        pagePath: "/random-ip-mac-generator",
        what: "Generate random public or private IPv4, IPv6 and MAC addresses for testing.",
        steps: [
            "Choose an address type.",
            "Press Run.",
            "Copy the addresses."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Public IPv4 addresses skip private, loopback, link-local and CGNAT ranges. MAC addresses are locally administered unicast." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/random-color-generator","/random-name-generator"],
    },
    "/random-color-generator": {
        toolName: "Random Color Generator",
        pagePath: "/random-color-generator",
        what: "Generate random colours as HEX, RGB or HSL.",
        steps: [
            "Choose how many colours and a format.",
            "Press Run.",
            "Copy the colours."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each colour uses three random bytes for red, green and blue." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/random-name-generator","/lorem-ipsum-generator"],
    },
    "/random-name-generator": {
        toolName: "Random Name Generator",
        pagePath: "/random-name-generator",
        what: "Generate random first and last names for test data and placeholders.",
        steps: [
            "Choose how many names.",
            "Press Run.",
            "Copy the names."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Names are picked at random from built-in lists of common first and last names from many cultures." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/lorem-ipsum-generator","/random-picker"],
    },
    "/lorem-ipsum-generator": {
        toolName: "Lorem Ipsum Generator",
        pagePath: "/lorem-ipsum-generator",
        what: "Generate lorem ipsum placeholder paragraphs, sentences or words.",
        steps: [
            "Choose an amount and unit.",
            "Press Run.",
            "Copy the text."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Sentences are built from the classic lorem ipsum vocabulary with varied lengths and commas." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/random-picker","/random-team-generator"],
    },
    "/random-picker": {
        toolName: "Random Picker",
        pagePath: "/random-picker",
        what: "Pick one or more random items from a list.",
        steps: [
            "Enter one item per line.",
            "Choose how many to pick.",
            "Press Pick again for a new draw."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Items are shuffled with a Fisher-Yates shuffle driven by the browser's cryptographic generator, so every item has the same chance." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/random-team-generator","/uuid-generator"],
    },
    "/random-team-generator": {
        toolName: "Random Team Generator",
        pagePath: "/random-team-generator",
        what: "Split a list of names into random, balanced teams.",
        steps: [
            "Enter one name per line.",
            "Choose the number of teams or the team size.",
            "Press Shuffle again for new teams."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Names are shuffled fairly and dealt out in turn, so team sizes differ by at most one." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/uuid-generator","/nanoid-generator"],
    },
    "/jwt-decoder": {
        toolName: "JWT Decoder",
        pagePath: "/jwt-decoder",
        what: "Decode a JSON Web Token's header and payload without sending it anywhere.",
        steps: [
            "Paste a JWT.",
            "Read the decoded header, payload and timestamps."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The header and payload are Base64URL-decoded and parsed as JSON. The signature is not verified, since that needs the secret or public key." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/security-headers-analyzer","/suspicious-url-analyzer"],
    },
    "/jwt-expiry-inspector": {
        toolName: "JWT Expiry Inspector",
        pagePath: "/jwt-expiry-inspector",
        what: "Check whether a JWT has expired and when it was issued and becomes valid.",
        steps: [
            "Paste a JWT.",
            "Read its status and the exp, nbf and iat times."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The exp, nbf and iat claims are Unix timestamps; they are compared with your device clock." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/suspicious-url-analyzer","/email-header-analyzer"],
    },
    "/luhn-card-validator": {
        toolName: "Luhn Card Validator",
        pagePath: "/luhn-card-validator",
        what: "Check card and ID numbers with the Luhn checksum and detect the card brand.",
        steps: [
            "Enter one number per line (spaces and dashes are ignored).",
            "Read pass or fail for each."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The Luhn algorithm doubles every second digit from the right and checks that the total is divisible by 10. Passing it means the number is well-formed, not that the card exists." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/email-header-analyzer","/iban-validator"],
    },
    "/hash-identifier": {
        toolName: "Hash Identifier",
        pagePath: "/hash-identifier",
        what: "Guess which algorithm produced a hash from its length and format.",
        steps: [
            "Paste one hash per line.",
            "Read the likely algorithms."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Hashes are matched by prefix (such as $2b$ for bcrypt), length and character set. Many algorithms share a length, so several candidates may be listed." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/iban-validator","/jwt-decoder"],
    },
    "/homoglyph-detector": {
        toolName: "Homoglyph Detector",
        pagePath: "/homoglyph-detector",
        what: "Find look-alike Unicode characters and mixed scripts used in spoofing.",
        steps: [
            "Paste a domain, username or text.",
            "Review flagged characters and the plain-Latin reading."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Characters such as Cyrillic а or Greek ο that look like Latin letters are flagged, along with invisible and direction-control characters and words that mix scripts." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/jwt-decoder","/jwt-expiry-inspector"],
    },
    "/text-redactor": {
        toolName: "Text Redactor",
        pagePath: "/text-redactor",
        what: "Redact emails, phone numbers, card numbers, IPs, URLs and custom words.",
        steps: [
            "Paste text.",
            "Choose what to redact.",
            "Copy the redacted text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each enabled pattern is replaced locally. Card numbers are only redacted when they pass the Luhn check, to avoid hiding other long numbers." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/jwt-expiry-inspector","/luhn-card-validator"],
    },
    "/security-headers-analyzer": {
        toolName: "Security Headers Analyzer",
        pagePath: "/security-headers-analyzer",
        what: "Check pasted HTTP response headers for missing or weak security headers.",
        steps: [
            "Copy response headers (for example from DevTools or curl -I).",
            "Paste them here.",
            "Fix the headers marked ✗ or ⚠."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "It checks HSTS, CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP, cookie flags and version-leaking headers." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/luhn-card-validator","/hash-identifier"],
    },
    "/suspicious-url-analyzer": {
        toolName: "Suspicious URL Analyzer",
        pagePath: "/suspicious-url-analyzer",
        what: "Spot phishing warning signs in a URL without opening it.",
        steps: [
            "Paste one or more URLs.",
            "Review the warning signs for each."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The URL is only parsed, never visited. It checks for raw IPs, Punycode, @ tricks, shorteners, risky domains, brand names outside the real domain and executable downloads." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/hash-identifier","/homoglyph-detector"],
    },
    "/email-header-analyzer": {
        toolName: "Email Header Analyzer",
        pagePath: "/email-header-analyzer",
        what: "Read raw email headers: SPF, DKIM, DMARC results and the delivery path.",
        steps: [
            "Open the message's raw source or 'show original'.",
            "Paste the headers.",
            "Read the authentication results and hops."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Authentication-Results are parsed for SPF, DKIM and DMARC, Received headers are listed oldest first with delays, and mismatched Reply-To or Return-Path domains are flagged." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/homoglyph-detector","/text-redactor"],
    },
    "/iban-validator": {
        toolName: "IBAN Validator",
        pagePath: "/iban-validator",
        what: "Validate IBANs with the country length and mod-97 check digits.",
        steps: [
            "Enter one IBAN per line.",
            "Read valid or the reason it fails."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The country code sets the expected length, then the ISO 7064 mod-97 check confirms the two check digits." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-redactor","/security-headers-analyzer"],
    },
    "/currency-formatter": {
        toolName: "Currency Formatter",
        pagePath: "/currency-formatter",
        what: "Format an amount in any currency across locales.",
        steps: [
            "Enter an amount.",
            "Choose a currency.",
            "Copy the format you need."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Formatting uses the browser's Intl.NumberFormat, so symbols, separators and decimals follow each locale's rules." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/resistor-color-code","/relative-time-calculator"],
    },
    "/amount-in-words": {
        toolName: "Amount In Words",
        pagePath: "/amount-in-words",
        what: "Write a money amount in words for cheques and invoices.",
        steps: [
            "Enter the amount.",
            "Choose the currency and number system.",
            "Copy the wording."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The whole amount and the cents are spelled out separately with the currency's unit names." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/relative-time-calculator","/calorie-calculator"],
    },
    "/regex-tester": {
        toolName: "Regex Tester",
        pagePath: "/regex-tester",
        what: "Test a regular expression and see every match and capture group.",
        steps: [
            "Enter a pattern and flags.",
            "Paste test text.",
            "Read each match with its position and groups."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The pattern runs with the browser's JavaScript RegExp engine, so results match what your code will see." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/user-agent-parser","/cron-expression-helper"],
    },
    "/regex-match-extractor": {
        toolName: "Regex Match Extractor",
        pagePath: "/regex-match-extractor",
        what: "Extract every regex match or capture group from text.",
        steps: [
            "Enter a pattern.",
            "Optionally pick a capture group.",
            "Copy the extracted values."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "All matches are collected with matchAll; you can keep the whole match, a numbered group or a named group." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/cron-expression-helper","/semver-calculator"],
    },
    "/regex-splitter": {
        toolName: "Regex Splitter",
        pagePath: "/regex-splitter",
        what: "Split text wherever a regular expression matches.",
        steps: [
            "Enter the pattern to split on.",
            "Paste text.",
            "Copy one part per line."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "String.split runs with your pattern. Capture groups in the pattern are kept as separate parts." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/semver-calculator","/conventional-commit-builder"],
    },
    "/regex-explainer": {
        toolName: "Regex Explainer",
        pagePath: "/regex-explainer",
        what: "Explain a regular expression token by token in plain English.",
        steps: [
            "Paste a pattern (with or without /slashes/flags).",
            "Read the explanation for each part."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The pattern is checked with the JavaScript RegExp engine, then each token, group and quantifier is described in order." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/conventional-commit-builder","/css-specificity-calculator"],
    },
    "/regex-pattern-library": {
        toolName: "Regex Pattern Library",
        pagePath: "/regex-pattern-library",
        what: "Browse ready-made regular expressions for emails, URLs, dates, IPs and more.",
        steps: [
            "Type a keyword to filter, or leave empty to see all.",
            "Copy the pattern you need."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each pattern is a tested JavaScript regular expression with an example it matches." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-specificity-calculator","/subnet-calculator"],
    },
    "/user-agent-parser": {
        toolName: "User Agent Parser",
        pagePath: "/user-agent-parser",
        what: "Parse a user agent string into browser, OS, device and engine.",
        steps: [
            "Paste a user agent string.",
            "Read the browser, operating system and device type."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The string is matched against known browser, OS and bot tokens. User agents can be spoofed, so treat results as hints." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/subnet-calculator","/subnet-splitter"],
    },
    "/cron-expression-helper": {
        toolName: "Cron Expression Helper",
        pagePath: "/cron-expression-helper",
        what: "Explain a cron expression in plain English and list its next run times.",
        steps: [
            "Enter a 5-field cron expression or a macro like @daily.",
            "Read the description and next runs."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Fields are minute, hour, day of month, month and day of week. When both day fields are set, cron runs when either matches." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/subnet-splitter","/utm-link-builder"],
    },
    "/semver-calculator": {
        toolName: "Semver Calculator",
        pagePath: "/semver-calculator",
        what: "Sort and compare versions and check which satisfy a range like ^1.2.0.",
        steps: [
            "Enter one version per line.",
            "Optionally enter a range.",
            "Read the sorted list and matches."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Versions are compared by Semantic Versioning 2.0 precedence. Ranges follow npm's rules for ^, ~, x, hyphen ranges and ||." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/utm-link-builder","/ai-token-counter"],
    },
    "/conventional-commit-builder": {
        toolName: "Conventional Commit Builder",
        pagePath: "/conventional-commit-builder",
        what: "Build a Conventional Commits message with type, scope, body and footers.",
        steps: [
            "Choose a type and write a description.",
            "Add a scope, body or footers if needed.",
            "Press Run and copy the message."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The header follows type(scope)!: description, then an optional body and footers such as BREAKING CHANGE and Closes." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/ai-token-counter","/docker-run-to-compose"],
    },
    "/css-specificity-calculator": {
        toolName: "CSS Specificity Calculator",
        pagePath: "/css-specificity-calculator",
        what: "Calculate and compare the specificity of CSS selectors.",
        steps: [
            "Enter selectors, one per line or comma-separated.",
            "Read the (id, class, type) score, highest first."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "IDs count in the first column; classes, attributes and pseudo-classes in the second; types and pseudo-elements in the third. :is(), :not() and :has() take their most specific argument and :where() counts as zero." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/docker-run-to-compose","/curl-generator"],
    },
    "/subnet-calculator": {
        toolName: "Subnet Calculator",
        pagePath: "/subnet-calculator",
        what: "Calculate network, broadcast, host range and masks for an IPv4 subnet.",
        steps: [
            "Enter an address with a prefix, like 192.168.1.10/24, or with a mask.",
            "Read the network details."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The prefix sets how many leading bits are the network. Usable hosts exclude the network and broadcast addresses, except for /31 and /32." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/curl-generator","/httpie-command-generator"],
    },
    "/subnet-splitter": {
        toolName: "Subnet Splitter",
        pagePath: "/subnet-splitter",
        what: "Split an IPv4 network into smaller subnets.",
        steps: [
            "Enter a network like 10.0.0.0/24.",
            "Choose the new prefix length.",
            "Copy the list of subnets."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A /n network splits into 2^(new − n) subnets of the new prefix length, each listed with its host range." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/httpie-command-generator","/axios-code-generator"],
    },
    "/utm-link-builder": {
        toolName: "UTM Link Builder",
        pagePath: "/utm-link-builder",
        what: "Build campaign URLs with utm_source, utm_medium and utm_campaign.",
        steps: [
            "Enter the landing page.",
            "Fill in source, medium and campaign.",
            "Press Run and copy the link."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Parameters are added with URLSearchParams, so values are encoded correctly and existing query parameters are kept." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/axios-code-generator","/html-table-generator"],
    },
    "/ai-token-counter": {
        toolName: "AI Token Counter",
        pagePath: "/ai-token-counter",
        what: "Estimate how many LLM tokens a text uses.",
        steps: [
            "Paste your prompt or document.",
            "Read the estimated token count."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Tokens are estimated from characters (about 4 per token in English) and words (about 1.33 tokens each). Exact counts depend on each model's tokenizer." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/html-table-generator","/css-formatter"],
    },
    "/docker-run-to-compose": {
        toolName: "Docker Run To Compose",
        pagePath: "/docker-run-to-compose",
        what: "Convert a docker run command to a docker-compose.yml service.",
        steps: [
            "Paste a docker run command.",
            "Copy the compose YAML."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Common flags (-p, -v, -e, --name, --restart, --network, -w, -u and more) map to compose keys; anything not converted is listed in a comment." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-formatter","/sql-formatter"],
    },
    "/curl-generator": {
        toolName: "Curl Generator",
        pagePath: "/curl-generator",
        what: "Build a curl command from a method, URL, headers and body.",
        steps: [
            "Choose a method and enter the URL.",
            "Add headers and a body if needed.",
            "Press Run and copy the command."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Values are shell-quoted with single quotes, so the command is safe to paste. A JSON body adds a Content-Type header automatically." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/sql-formatter","/redirect-rule-generator"],
    },
    "/httpie-command-generator": {
        toolName: "HTTPie Command Generator",
        pagePath: "/httpie-command-generator",
        what: "Build an HTTPie command from a method, URL, headers and body.",
        steps: [
            "Choose a method and enter the URL.",
            "Add headers and a body if needed.",
            "Press Run and copy the command."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Headers use HTTPie's Name:value syntax and the body is passed on standard input." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/redirect-rule-generator","/readme-generator"],
    },
    "/axios-code-generator": {
        toolName: "Axios Code Generator",
        pagePath: "/axios-code-generator",
        what: "Generate JavaScript axios request code from a method, URL, headers and body.",
        steps: [
            "Choose a method and enter the URL.",
            "Add headers and a body if needed.",
            "Press Run and copy the code."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The request becomes an axios config object; a JSON body is embedded as a JavaScript object." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/readme-generator","/regex-tester"],
    },
    "/html-table-generator": {
        toolName: "HTML Table Generator",
        pagePath: "/html-table-generator",
        what: "Turn CSV or TSV into a clean, accessible HTML table.",
        steps: [
            "Paste CSV or TSV.",
            "Choose header and caption options.",
            "Copy the HTML."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Cells are HTML-escaped, header cells get scope=\"col\" and the table is split into thead and tbody." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/regex-tester","/regex-match-extractor"],
    },
    "/css-formatter": {
        toolName: "CSS Formatter",
        pagePath: "/css-formatter",
        what: "Beautify CSS with consistent indentation and one declaration per line.",
        steps: [
            "Paste CSS.",
            "Choose an indent.",
            "Copy the formatted CSS."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Rules, nested at-rules and declarations are re-indented; strings are kept exactly as written." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/regex-match-extractor","/regex-splitter"],
    },
    "/sql-formatter": {
        toolName: "SQL Formatter",
        pagePath: "/sql-formatter",
        what: "Format SQL with keywords on new lines and consistent indentation.",
        steps: [
            "Paste SQL.",
            "Choose keyword case and indent.",
            "Copy the formatted SQL."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Clauses such as SELECT, FROM, WHERE and JOIN start new lines, and lists and AND/OR conditions are indented. Quoted text is never changed." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/regex-splitter","/regex-explainer"],
    },
    "/redirect-rule-generator": {
        toolName: "Redirect Rule Generator",
        pagePath: "/redirect-rule-generator",
        what: "Generate redirect rules for Nginx, Apache, Netlify, Vercel, Next.js and Cloudflare.",
        steps: [
            "Enter one 'old new' pair per line.",
            "Choose the server and status.",
            "Copy the rules."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each line's first value is the old path and the second the destination; lines starting with # are skipped." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/regex-explainer","/regex-pattern-library"],
    },
    "/readme-generator": {
        toolName: "README Generator",
        pagePath: "/readme-generator",
        what: "Generate a README.md with description, features, install, usage and license.",
        steps: [
            "Fill in the project details.",
            "Press Run.",
            "Copy the Markdown into README.md."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Sections are filled from your answers; a GitHub repo adds license and star badges and a clone command." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/regex-pattern-library","/user-agent-parser"],
    },
    "/px-rem-em-converter": {
        toolName: "PX REM EM Converter",
        pagePath: "/px-rem-em-converter",
        what: "Convert between px, rem, em, pt and percent.",
        steps: [
            "Enter a value and its unit.",
            "Set the root font size.",
            "Read the other units."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "rem and em are multiples of the base font size; 1pt = 1/72 inch = 4/3 px at 96 DPI." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/grid-snap-calculator","/viewport-unit-calculator"],
    },
    "/golden-ratio-calculator": {
        toolName: "Golden Ratio Calculator",
        pagePath: "/golden-ratio-calculator",
        what: "Split a length by the golden ratio (φ ≈ 1.618).",
        steps: [
            "Enter a length.",
            "Read the golden sections."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "φ = (1 + √5) / 2. The larger section is the length ÷ φ and the smaller is the length ÷ φ²; together they add up to the original." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/viewport-unit-calculator","/responsive-font-calculator"],
    },
    "/grid-snap-calculator": {
        toolName: "Grid Snap Calculator",
        pagePath: "/grid-snap-calculator",
        what: "Snap a value to the nearest grid step, up or down.",
        steps: [
            "Enter a value and grid size.",
            "Read the snapped values."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The value is divided by the grid size, rounded, and multiplied back, with an optional offset." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/responsive-font-calculator","/css-clamp-generator"],
    },
    "/viewport-unit-calculator": {
        toolName: "Viewport Unit Calculator",
        pagePath: "/viewport-unit-calculator",
        what: "Convert pixels to vw, vh, vmin and vmax for a viewport size.",
        steps: [
            "Enter a pixel size.",
            "Enter the viewport width and height.",
            "Read the viewport units."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "1vw is 1% of the viewport width and 1vh is 1% of its height; vmin and vmax use the smaller or larger side." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-clamp-generator","/type-scale-generator"],
    },
    "/responsive-font-calculator": {
        toolName: "Responsive Font Calculator",
        pagePath: "/responsive-font-calculator",
        what: "Create a fluid font size with CSS clamp() between two viewports.",
        steps: [
            "Enter the smallest and largest font size.",
            "Enter the viewport widths where they apply.",
            "Copy the clamp() value."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The size grows linearly between the two viewports: preferred = intercept + slope × 100vw, clamped to the minimum and maximum." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/type-scale-generator","/spacing-scale-generator"],
    },
    "/css-clamp-generator": {
        toolName: "CSS Clamp Generator",
        pagePath: "/css-clamp-generator",
        what: "Generate a CSS clamp() for fluid spacing or sizes between two viewports.",
        steps: [
            "Enter the minimum and maximum size.",
            "Enter the viewport widths.",
            "Copy the clamp() expression."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "clamp(min, preferred, max) with a preferred value of the form a rem + b vw that hits the minimum and maximum exactly at the two viewports." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/spacing-scale-generator","/contrast-checker"],
    },
    "/type-scale-generator": {
        toolName: "Type Scale Generator",
        pagePath: "/type-scale-generator",
        what: "Generate a modular type scale from a base size and ratio.",
        steps: [
            "Enter a base size.",
            "Choose a ratio and number of steps.",
            "Copy the sizes."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each step multiplies the previous size by the ratio: size = base × ratio^step." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/contrast-checker","/color-converter"],
    },
    "/spacing-scale-generator": {
        toolName: "Spacing Scale Generator",
        pagePath: "/spacing-scale-generator",
        what: "Generate a consistent spacing scale (linear, doubling or Fibonacci).",
        steps: [
            "Enter a base unit.",
            "Choose the progression and steps.",
            "Copy the scale."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each step is the base unit times the step's multiplier, shown in px and rem." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/color-converter","/color-mixer"],
    },
    "/contrast-checker": {
        toolName: "Contrast Checker",
        pagePath: "/contrast-checker",
        what: "Check WCAG colour contrast between text and background colours.",
        steps: [
            "Enter a text colour and background colour.",
            "Read the ratio and WCAG results."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Contrast is (L1 + 0.05) ÷ (L2 + 0.05) using WCAG relative luminance. AA needs 4.5:1 for normal text and 3:1 for large text." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/color-mixer","/color-temperature-converter"],
    },
    "/color-converter": {
        toolName: "Color Converter",
        pagePath: "/color-converter",
        what: "Convert colours between HEX, RGB, HSL, HSV, CMYK and OKLCH.",
        steps: [
            "Enter a colour in any format.",
            "Copy the format you need."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The colour is parsed to sRGB and converted with the standard formulas; OKLCH uses the Oklab colour space." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/color-temperature-converter","/palette-generator"],
    },
    "/color-mixer": {
        toolName: "Color Mixer",
        pagePath: "/color-mixer",
        what: "Mix two colours in any proportion.",
        steps: [
            "Enter two colours.",
            "Choose the mix amount.",
            "Copy the mixed colour."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Channels are interpolated in sRGB or in linear light, matching CSS color-mix()." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/palette-generator","/px-rem-em-converter"],
    },
    "/color-temperature-converter": {
        toolName: "Color Temperature Converter",
        pagePath: "/color-temperature-converter",
        what: "Convert a colour temperature in kelvin to an RGB and HEX colour.",
        steps: [
            "Enter a temperature from 1000 K to 40000 K.",
            "Read the matching colour."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "It uses Tanner Helland's approximation of the black-body colour curve." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/px-rem-em-converter","/golden-ratio-calculator"],
    },
    "/palette-generator": {
        toolName: "Palette Generator",
        pagePath: "/palette-generator",
        what: "Generate complementary, analogous, triadic and tonal palettes from one colour.",
        steps: [
            "Enter a base colour.",
            "Copy the palette you like."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Harmonies rotate the hue on the HSL colour wheel; tints and shades keep the hue and saturation and change lightness." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/golden-ratio-calculator","/grid-snap-calculator"],
    },
    "/statistics-calculator": {
        toolName: "Statistics Calculator",
        pagePath: "/statistics-calculator",
        what: "Calculate mean, median, mode, standard deviation, quartiles and more.",
        steps: [
            "Enter numbers separated by spaces, commas or new lines.",
            "Read the statistics."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Sample statistics use n − 1; quartiles use linear interpolation between ranks." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/normal-distribution-calculator","/gpa-calculator"],
    },
    "/percentile-calculator": {
        toolName: "Percentile Calculator",
        pagePath: "/percentile-calculator",
        what: "Find percentiles of a data set or the percentile rank of a value.",
        steps: [
            "Enter numbers.",
            "Choose percentiles or a value to rank.",
            "Read the results."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Percentiles use linear interpolation (the same method as Excel's PERCENTILE.INC). Percentile rank counts values below plus half of equal values." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/gpa-calculator","/csv-validator"],
    },
    "/linear-regression-calculator": {
        toolName: "Linear Regression Calculator",
        pagePath: "/linear-regression-calculator",
        what: "Fit a least-squares line to x, y data and get the equation and R².",
        steps: [
            "Enter one 'x, y' pair per line.",
            "Read the equation, correlation and R²."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Ordinary least squares: slope = Σ(x−x̄)(y−ȳ) ÷ Σ(x−x̄)², intercept = ȳ − slope × x̄." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-validator","/csv-pivot-table"],
    },
    "/normal-distribution-calculator": {
        toolName: "Normal Distribution Calculator",
        pagePath: "/normal-distribution-calculator",
        what: "Find z-scores and probabilities for a normal distribution.",
        steps: [
            "Enter the mean and standard deviation.",
            "Enter x (and an optional upper bound).",
            "Read the probabilities."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "z = (x − μ) ÷ σ. Probabilities use the normal CDF computed with a high-precision error-function approximation." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-pivot-table","/mock-json-generator"],
    },
    "/gpa-calculator": {
        toolName: "GPA Calculator",
        pagePath: "/gpa-calculator",
        what: "Calculate your GPA from letter grades and credit hours.",
        steps: [
            "Enter one course per line: name, grade, credits (e.g. Biology B+ 3).",
            "Read your GPA."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each grade's points are multiplied by its credits; GPA is the total divided by total credits." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/mock-json-generator","/mock-csv-generator"],
    },
    "/csv-validator": {
        toolName: "CSV Validator",
        pagePath: "/csv-validator",
        what: "Check CSV for broken quotes, ragged rows and bad headers.",
        steps: [
            "Paste CSV.",
            "Read the problems found, if any."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "It follows RFC 4180: quotes must open at the start of a field and close before a delimiter, and every row should have as many fields as the header." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/mock-csv-generator","/mock-data-generator"],
    },
    "/csv-pivot-table": {
        toolName: "CSV Pivot Table",
        pagePath: "/csv-pivot-table",
        what: "Summarise CSV data with a pivot table (sum, count, average, min, max).",
        steps: [
            "Paste CSV with a header row.",
            "Choose the row, column and value fields.",
            "Copy the pivoted CSV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Rows are grouped by the row and column fields and the value field is aggregated in each cell; non-numeric values are skipped except when counting." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/mock-data-generator","/sql-insert-generator"],
    },
    "/mock-json-generator": {
        toolName: "Mock JSON Generator",
        pagePath: "/mock-json-generator",
        what: "Generate realistic fake JSON records from a simple schema.",
        steps: [
            "List fields as name:type.",
            "Choose how many records.",
            "Press Run and copy the JSON."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Types include id, uuid, name, email, phone, city, country, company, int, float, price, bool, date, datetime, word, sentence, url, ip, color, age, zip and enum(a|b|c)." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/sql-insert-generator","/table-format-converter"],
    },
    "/mock-csv-generator": {
        toolName: "Mock CSV Generator",
        pagePath: "/mock-csv-generator",
        what: "Generate realistic fake CSV rows from a simple schema.",
        steps: [
            "List columns as name:type.",
            "Choose how many rows.",
            "Press Run and copy the CSV."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each column is filled with fake values of its type; values are CSV-quoted when needed." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/table-format-converter","/html-table-to-csv"],
    },
    "/mock-data-generator": {
        toolName: "Mock Data Generator",
        pagePath: "/mock-data-generator",
        what: "Generate fake test data as JSON, CSV, NDJSON or SQL.",
        steps: [
            "List fields as name:type.",
            "Choose the format and number of rows.",
            "Press Run and copy the data."
        ],
        errors: [
            { title: "Check your input", description: "Check the fields; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Values are generated locally from built-in lists and random numbers; nothing is real personal data." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/html-table-to-csv","/statistics-calculator"],
    },
    "/sql-insert-generator": {
        toolName: "SQL Insert Generator",
        pagePath: "/sql-insert-generator",
        what: "Generate SQL INSERT statements from CSV, TSV, JSON or a Markdown table.",
        steps: [
            "Paste table data with a header row.",
            "Set the table name and dialect.",
            "Copy the INSERT statements."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The input format is detected automatically. Numbers and booleans stay unquoted, empty cells become NULL and quotes are escaped." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/statistics-calculator","/percentile-calculator"],
    },
    "/table-format-converter": {
        toolName: "Table Format Converter",
        pagePath: "/table-format-converter",
        what: "Convert tables between CSV, TSV, JSON, Markdown, HTML and ASCII.",
        steps: [
            "Paste a table.",
            "Choose the output format.",
            "Copy the converted table."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The table is read into rows and cells, padded to the same width, then written in the chosen format." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/percentile-calculator","/linear-regression-calculator"],
    },
    "/html-table-to-csv": {
        toolName: "HTML Table To CSV",
        pagePath: "/html-table-to-csv",
        what: "Extract tables from HTML and convert them to CSV.",
        steps: [
            "Paste HTML that contains a table.",
            "Choose which table.",
            "Copy the CSV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Rows and cells are read from <tr>, <th> and <td> tags; tags inside cells are removed, entities decoded and colspan respected." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/linear-regression-calculator","/normal-distribution-calculator"],
    },
    "/weeks-in-a-year": {
        toolName: "Weeks In A Year",
        pagePath: "/weeks-in-a-year",
        what: "Find how many ISO weeks, days and weekdays a year has.",
        steps: [
            "Enter a year or leave it empty.",
            "Read the number of weeks."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "A year has 53 ISO weeks when it starts on a Thursday, or on a Wednesday in a leap year; otherwise 52." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/working-days-calculator","/due-date-calculator"],
    },
    "/todays-date": {
        toolName: "Todays Date",
        pagePath: "/todays-date",
        what: "See today's date in several formats, with day of year and week number.",
        steps: [
            "Open the page to see today's date.",
            "Optionally enter a time zone."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The date comes from your device clock and the browser's time zone database." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/due-date-calculator","/shoe-size-converter"],
    },
    "/working-days-calculator": {
        toolName: "Working Days Calculator",
        pagePath: "/working-days-calculator",
        what: "Count working days between two dates, excluding weekends and holidays.",
        steps: [
            "Enter start and end dates.",
            "Add any holidays.",
            "Read the working days."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Both dates are included. Holidays that fall on a weekend are not counted twice." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/shoe-size-converter","/resistor-color-code"],
    },
    "/due-date-calculator": {
        toolName: "Due Date Calculator",
        pagePath: "/due-date-calculator",
        what: "Estimate a pregnancy due date from the last period and cycle length.",
        steps: [
            "Enter the first day of the last period.",
            "Enter the usual cycle length.",
            "Read the estimated due date."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Naegele's rule adds 280 days to the last period, adjusted by the difference between your cycle and 28 days." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/resistor-color-code","/relative-time-calculator"],
    },
    "/shoe-size-converter": {
        toolName: "Shoe Size Converter",
        pagePath: "/shoe-size-converter",
        what: "Convert shoe sizes between US, UK, EU and centimetres.",
        steps: [
            "Enter a size.",
            "Choose its sizing system.",
            "Read the other sizes."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Sizes convert through foot length using the Brannock (US/UK) and Paris point (EU) formulas, rounded to half sizes." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/relative-time-calculator","/calorie-calculator"],
    },
    "/resistor-color-code": {
        toolName: "Resistor Color Code",
        pagePath: "/resistor-color-code",
        what: "Find a resistor's value and tolerance from its colour bands.",
        steps: [
            "Choose the number of bands.",
            "Pick each band's colour.",
            "Read the resistance."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Digit bands form the significant figures, the multiplier band is a power of ten and the last band is the tolerance." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/calorie-calculator","/body-fat-calculator"],
    },
    "/relative-time-calculator": {
        toolName: "Relative Time Calculator",
        pagePath: "/relative-time-calculator",
        what: "Show how long ago or how far away a date is, like '3 days ago'.",
        steps: [
            "Enter a date.",
            "Optionally enter a date to compare with.",
            "Read the relative time."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The difference is shown in the largest sensible unit with Intl.RelativeTimeFormat, plus a day/hour/minute breakdown." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/body-fat-calculator","/shape-area-volume"],
    },
    "/calorie-calculator": {
        toolName: "Calorie Calculator",
        pagePath: "/calorie-calculator",
        what: "Estimate daily calorie needs (BMR and TDEE) for maintenance, loss or gain.",
        steps: [
            "Enter sex, age, height and weight.",
            "Choose an activity level.",
            "Read your daily calories."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "BMR uses the Mifflin-St Jeor equation; TDEE multiplies it by the activity factor." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/shape-area-volume","/date-format-converter"],
    },
    "/body-fat-calculator": {
        toolName: "Body Fat Calculator",
        pagePath: "/body-fat-calculator",
        what: "Estimate body fat percentage with the U.S. Navy tape method.",
        steps: [
            "Choose sex and enter height.",
            "Enter neck, waist (and hip) measurements.",
            "Read your estimated body fat."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The U.S. Navy formula uses log10 of the waist (plus hip) minus neck, and height. It is usually within 3-4% of lab methods." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/date-format-converter","/time-zone-converter"],
    },
    "/shape-area-volume": {
        toolName: "Shape Area Volume",
        pagePath: "/shape-area-volume",
        what: "Calculate area, perimeter, volume and surface area of common shapes.",
        steps: [
            "Choose a shape.",
            "Enter the dimensions it asks for.",
            "Read the results."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Standard geometry formulas are used, such as πr² for a circle and (4/3)πr³ for a sphere." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/time-zone-converter","/pst-to-cst"],
    },
    "/date-format-converter": {
        toolName: "Date Format Converter",
        pagePath: "/date-format-converter",
        what: "Convert a date into ISO 8601, US, European, Unix, Excel and other formats.",
        steps: [
            "Enter a date in any common format.",
            "Choose day/month order for dates like 03/04/2025.",
            "Copy the format you need."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The input is parsed once, then written in each format. Unix and Excel values are calculated from UTC." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/pst-to-cst","/est-to-utc"],
    },
    "/time-zone-converter": {
        toolName: "Time Zone Converter",
        pagePath: "/time-zone-converter",
        what: "Convert a time between any two time zones, with daylight saving handled.",
        steps: [
            "Enter a time and optional date.",
            "Choose the two time zones.",
            "Read the converted time."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Conversions use the browser's IANA time zone database, so daylight saving rules for the chosen date apply." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/est-to-utc","/scientific-calculator"],
    },
    "/pst-to-cst": {
        toolName: "PST To CST",
        pagePath: "/pst-to-cst",
        what: "Convert Pacific Time (PST/PDT) to Central Time (CST/CDT).",
        steps: [
            "Enter a Pacific time.",
            "Read the Central time."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Central time is two hours ahead of Pacific time all year, because both observe daylight saving on the same dates." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/scientific-calculator","/basic-calculator"],
    },
    "/est-to-utc": {
        toolName: "EST To UTC",
        pagePath: "/est-to-utc",
        what: "Convert Eastern Time (EST/EDT) to UTC.",
        steps: [
            "Enter an Eastern time.",
            "Read the UTC time."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "UTC is 5 hours ahead of EST in winter and 4 hours ahead of EDT in summer; the date decides which applies." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/basic-calculator","/transliterator"],
    },
    "/scientific-calculator": {
        toolName: "Scientific Calculator",
        pagePath: "/scientific-calculator",
        what: "Evaluate expressions with trig, logs, powers, roots, factorials and constants.",
        steps: [
            "Type an expression, one per line (e.g. sin(30) + 2^10).",
            "Use ans for the previous result.",
            "Read each result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Expressions are parsed safely (no eval). Operators: + − × ÷ ^ % !; functions include sin, cos, tan, asin, log, ln, sqrt, abs and more; constants pi, e, tau and phi." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/transliterator","/currency-formatter"],
    },
    "/basic-calculator": {
        toolName: "Basic Calculator",
        pagePath: "/basic-calculator",
        what: "A simple calculator for everyday arithmetic, one expression per line.",
        steps: [
            "Type a calculation such as 12.5 * 4 + 7.",
            "Add more lines; ans is the previous result.",
            "Read each result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Expressions are parsed safely (no eval) with the usual order of operations; % after a number means percent." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/currency-formatter","/amount-in-words"],
    },
    "/transliterator": {
        toolName: "Transliterator",
        pagePath: "/transliterator",
        what: "Transliterate Cyrillic and Greek text to Latin letters.",
        steps: [
            "Paste Cyrillic or Greek text.",
            "Copy the Latin transliteration."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Letters are mapped with common romanization rules (for example ж → zh, щ → shch, θ → th); other characters are kept." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/amount-in-words","/weeks-in-a-year"],
    },
    "/word-wrap": {
        toolName: "Word Wrap",
        pagePath: "/word-wrap",
        what: "Wrap long lines at a chosen width without splitting words.",
        steps: [
            "Paste your text.",
            "Set the line width.",
            "Copy the wrapped text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Words move to a new line when the next word would pass the width. Existing line breaks are kept." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/unicode-normalizer","/text-repeater"],
    },
    "/whitespace-visualizer": {
        toolName: "Whitespace Visualizer",
        pagePath: "/whitespace-visualizer",
        what: "Show spaces, tabs, line breaks and invisible characters in text.",
        steps: [
            "Paste your text.",
            "Read the marked-up output: · for spaces, → for tabs, ¶ for line ends.",
            "Look for [U+...] markers that flag zero-width characters."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Spaces become ·, tabs →, non-breaking spaces ⍽, carriage returns ␍ and line ends ¶. Zero-width characters are shown by their code point." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-repeater","/text-cleaner"],
    },
    "/unicode-normalizer": {
        toolName: "Unicode Normalizer",
        pagePath: "/unicode-normalizer",
        what: "Convert text to NFC, NFD, NFKC or NFKD Unicode normalization form.",
        steps: [
            "Paste your text.",
            "Choose a normalization form.",
            "Copy the normalized text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "It uses the browser's built-in String.normalize. NFC joins accents with letters, NFD splits them, and the K forms also replace compatibility characters such as ligatures and full-width letters." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-cleaner","/text-analyzer"],
    },
    "/text-repeater": {
        toolName: "Text Repeater",
        pagePath: "/text-repeater",
        what: "Repeat text any number of times with a separator.",
        steps: [
            "Type the text to repeat.",
            "Set the count and separator.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The input is joined to itself the chosen number of times with the separator between copies. Output is capped at 5 million characters." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-analyzer","/strip-html-tags"],
    },
    "/text-cleaner": {
        toolName: "Text Cleaner",
        pagePath: "/text-cleaner",
        what: "Trim lines, collapse spaces, drop empty lines and remove invisible characters.",
        steps: [
            "Paste messy text.",
            "Choose the clean-up steps.",
            "Copy the cleaned text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each enabled step runs in order: invisible characters, repeated spaces and tabs, line trimming, then empty lines." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/strip-html-tags","/smart-quotes-to-straight"],
    },
    "/text-analyzer": {
        toolName: "Text Analyzer",
        pagePath: "/text-analyzer",
        what: "Count words, sentences, paragraphs and unique words, with reading time.",
        steps: [
            "Paste your text.",
            "Read the counts and averages."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Words are runs of letters or digits (apostrophes allowed). Reading time assumes 238 words per minute." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/smart-quotes-to-straight","/slug-generator"],
    },
    "/strip-html-tags": {
        toolName: "Strip HTML Tags",
        pagePath: "/strip-html-tags",
        what: "Remove HTML tags, scripts and comments and decode entities to plain text.",
        steps: [
            "Paste HTML.",
            "Choose whether to keep line breaks.",
            "Copy the plain text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Comments, script, style and template blocks are removed first, then every tag. Common named and numeric entities are decoded." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/slug-generator","/rot13"],
    },
    "/smart-quotes-to-straight": {
        toolName: "Smart Quotes To Straight",
        pagePath: "/smart-quotes-to-straight",
        what: "Replace curly quotes and primes with straight ASCII quotes.",
        steps: [
            "Paste text with curly quotes.",
            "Optionally convert dashes too.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Curly single quotes and primes become ' and curly double quotes and guillemets become \". With dashes on, – and — become - and … becomes three dots." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/rot13","/reverse-text"],
    },
    "/slug-generator": {
        toolName: "Slug Generator",
        pagePath: "/slug-generator",
        what: "Turn titles into URL-friendly slugs, one per line.",
        steps: [
            "Type one title per line.",
            "Pick a separator and case.",
            "Copy the slugs."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Accents are removed, & becomes 'and', and any run of characters that are not letters or digits becomes one separator." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/reverse-text","/repeated-phrase-finder"],
    },
    "/rot13": {
        toolName: "ROT13",
        pagePath: "/rot13",
        what: "Encode or decode text with the ROT13 letter-rotation cipher.",
        steps: [
            "Type or paste text.",
            "Copy the rotated output. Running it again restores the original."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each Latin letter is replaced by the letter 13 places later in the alphabet. Digits, punctuation and other scripts are unchanged." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/repeated-phrase-finder","/remove-diacritics"],
    },
    "/reverse-text": {
        toolName: "Reverse Text",
        pagePath: "/reverse-text",
        what: "Reverse text by characters, words or lines.",
        steps: [
            "Paste your text.",
            "Choose what to reverse.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Character mode reverses whole grapheme clusters, so emoji and accented letters stay intact." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/remove-diacritics","/palindrome-checker"],
    },
    "/repeated-phrase-finder": {
        toolName: "Repeated Phrase Finder",
        pagePath: "/repeated-phrase-finder",
        what: "Find word sequences that repeat in your text.",
        steps: [
            "Paste your text.",
            "Set the phrase length and minimum count.",
            "Review the phrases, most repeated first."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every run of N consecutive words (case-insensitive) is counted, and phrases seen at least the minimum number of times are listed." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/palindrome-checker","/nato-phonetic-alphabet"],
    },
    "/remove-diacritics": {
        toolName: "Remove Diacritics",
        pagePath: "/remove-diacritics",
        what: "Strip accents and diacritics from letters (é to e, ñ to n, ß to ss).",
        steps: [
            "Paste your text.",
            "Copy the accent-free text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text is decomposed (NFD), combining marks are removed, and letters without a decomposition such as ø, ł, ß, æ and œ are mapped by hand." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/nato-phonetic-alphabet","/morse-code-translator"],
    },
    "/palindrome-checker": {
        toolName: "Palindrome Checker",
        pagePath: "/palindrome-checker",
        what: "Check whether words or phrases read the same backwards.",
        steps: [
            "Enter one word or phrase per line.",
            "Read the result for each line."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "By default case, accents, spaces and punctuation are ignored, so 'A man, a plan, a canal: Panama' counts as a palindrome." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/morse-code-translator","/markdown-toc-generator"],
    },
    "/nato-phonetic-alphabet": {
        toolName: "NATO Phonetic Alphabet",
        pagePath: "/nato-phonetic-alphabet",
        what: "Spell text with the NATO phonetic alphabet (Alfa, Bravo, Charlie).",
        steps: [
            "Type a word, code or reference.",
            "Read or copy the spelled-out words."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each letter and digit is replaced by its ICAO/NATO code word. Spaces between words are shown as /." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/markdown-toc-generator","/markdown-link-extractor"],
    },
    "/morse-code-translator": {
        toolName: "Morse Code Translator",
        pagePath: "/morse-code-translator",
        what: "Translate text to Morse code and Morse code back to text.",
        steps: [
            "Type text or Morse code.",
            "Choose a direction or let it detect.",
            "Copy the translation."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Letters are separated by spaces and words by /. Decoding accepts / or | (or three spaces) between words." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/markdown-link-extractor","/markdown-table-generator"],
    },
    "/markdown-toc-generator": {
        toolName: "Markdown TOC Generator",
        pagePath: "/markdown-toc-generator",
        what: "Build a linked table of contents from Markdown headings.",
        steps: [
            "Paste a Markdown document.",
            "Set the deepest heading level to include.",
            "Copy the nested list into your README."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Headings inside code fences are skipped. Anchors follow GitHub's rules, with -1, -2 suffixes for repeated headings." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/markdown-table-generator","/letter-frequency"],
    },
    "/markdown-link-extractor": {
        toolName: "Markdown Link Extractor",
        pagePath: "/markdown-link-extractor",
        what: "List every link in a Markdown document.",
        steps: [
            "Paste Markdown.",
            "Choose the output format.",
            "Copy the list."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "It finds inline links [text](url), autolinks <https://...> and reference definitions [id]: url." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/letter-frequency","/duplicate-word-finder"],
    },
    "/markdown-table-generator": {
        toolName: "Markdown Table Generator",
        pagePath: "/markdown-table-generator",
        what: "Turn CSV, TSV or pipe-separated rows into a Markdown table.",
        steps: [
            "Paste rows (first row is the header).",
            "Choose an alignment.",
            "Copy the table."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The delimiter is detected from the first row (tab, pipe or comma). Pipes inside cells are escaped and columns are padded to line up." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/duplicate-word-finder","/html-entity-decoder"],
    },
    "/letter-frequency": {
        toolName: "Letter Frequency",
        pagePath: "/letter-frequency",
        what: "Count how often each letter and digit appears.",
        steps: [
            "Paste your text.",
            "Choose the sort order.",
            "Read the counts and percentages."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Only letters and digits are counted. Percentages are of all counted characters." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/html-entity-decoder","/word-wrap"],
    },
    "/duplicate-word-finder": {
        toolName: "Duplicate Word Finder",
        pagePath: "/duplicate-word-finder",
        what: "Find repeated words and accidental doubles like 'the the'.",
        steps: [
            "Paste your text.",
            "Review back-to-back repeats first, then all repeated words."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Back-to-back repeats are flagged separately, then every word that appears more than once is listed with its count." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/word-wrap","/whitespace-visualizer"],
    },
    "/html-entity-decoder": {
        toolName: "HTML Entity Decoder",
        pagePath: "/html-entity-decoder",
        what: "Decode HTML entities like &amp;, &#39; and &eacute; to characters.",
        steps: [
            "Paste text with HTML entities.",
            "Copy the decoded text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Numeric entities (decimal and hex) and common named entities are decoded. Unknown names are left unchanged." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/whitespace-visualizer","/unicode-normalizer"],
    },
    "/url-decoder": {
        toolName: "URL Decoder",
        pagePath: "/url-decoder",
        what: "Decode percent-encoded URLs and query strings.",
        steps: [
            "Paste an encoded URL or string.",
            "Copy the decoded text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Percent escapes like %20 and %C3%A9 are decoded as UTF-8. Broken escapes are reported." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/chmod-calculator","/punycode-converter"],
    },
    "/utm-remover": {
        toolName: "UTM Remover",
        pagePath: "/utm-remover",
        what: "Strip utm_source, utm_medium and other UTM parameters from links.",
        steps: [
            "Paste one or more links (or text containing links).",
            "Copy the cleaned links."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every URL found is parsed and any query parameter starting with utm_ is removed. Other parameters are kept." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/punycode-converter","/common-ports-reference"],
    },
    "/tracking-link-cleaner": {
        toolName: "Tracking Link Cleaner",
        pagePath: "/tracking-link-cleaner",
        what: "Remove UTM, fbclid, gclid and other tracking parameters from links.",
        steps: [
            "Paste links or text with links.",
            "Copy the clean links."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Known tracking parameters (utm_*, fbclid, gclid, msclkid, mc_eid, igshid, _ga and more) are removed; other parameters stay." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/common-ports-reference","/url-decoder"],
    },
    "/query-string-parser": {
        toolName: "Query String Parser",
        pagePath: "/query-string-parser",
        what: "Parse a URL or query string into readable JSON.",
        steps: [
            "Paste a full URL or a query string.",
            "Read the decoded keys and values."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Keys and values are decoded with URLSearchParams. Repeated keys become arrays." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/url-decoder","/utm-remover"],
    },
    "/query-string-builder": {
        toolName: "Query String Builder",
        pagePath: "/query-string-builder",
        what: "Build an encoded query string from key=value lines or JSON.",
        steps: [
            "Enter key=value pairs, one per line, or a JSON object.",
            "Optionally add a base URL.",
            "Copy the encoded query string or URL."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each pair is percent-encoded with URLSearchParams. JSON arrays become repeated keys." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/utm-remover","/tracking-link-cleaner"],
    },
    "/text-to-binary": {
        toolName: "Text To Binary",
        pagePath: "/text-to-binary",
        what: "Convert text to binary (8-bit UTF-8 bytes).",
        steps: [
            "Type text.",
            "Choose a separator.",
            "Copy the binary."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text is encoded as UTF-8 and each byte is written as 8 binary digits, so emoji and accents use several bytes." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/tracking-link-cleaner","/query-string-parser"],
    },
    "/text-to-octal": {
        toolName: "Text To Octal",
        pagePath: "/text-to-octal",
        what: "Convert text to octal UTF-8 byte values.",
        steps: [
            "Type text.",
            "Choose a separator.",
            "Copy the octal values."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text is encoded as UTF-8 and each byte is written as a 3-digit octal number." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/query-string-parser","/query-string-builder"],
    },
    "/text-to-hex": {
        toolName: "Text To Hex",
        pagePath: "/text-to-hex",
        what: "Convert text to hexadecimal UTF-8 bytes.",
        steps: [
            "Type text.",
            "Choose separator, prefix and case.",
            "Copy the hex."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Text is encoded as UTF-8 and each byte becomes two hex digits." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/query-string-builder","/text-to-binary"],
    },
    "/text-to-ascii-codes": {
        toolName: "Text To ASCII Codes",
        pagePath: "/text-to-ascii-codes",
        what: "Convert each character to its ASCII or Unicode code number.",
        steps: [
            "Type text.",
            "Choose the number base.",
            "Copy the codes."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each character becomes its code point. Plain ASCII characters give values 0-127; other characters give their Unicode value." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-to-binary","/text-to-octal"],
    },
    "/hex-to-text": {
        toolName: "Hex To Text",
        pagePath: "/hex-to-text",
        what: "Decode hexadecimal bytes back to UTF-8 text.",
        steps: [
            "Paste hex bytes (spaces, 0x and \\x are ignored).",
            "Copy the decoded text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pairs of hex digits are read as bytes and decoded as UTF-8. Invalid digits, odd lengths and invalid UTF-8 are reported." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-to-octal","/text-to-hex"],
    },
    "/base64-decoder": {
        toolName: "Base64 Decoder",
        pagePath: "/base64-decoder",
        what: "Decode Base64 or Base64URL to text.",
        steps: [
            "Paste Base64 (a data: URL works too).",
            "Copy the decoded text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Whitespace is ignored, URL-safe - and _ are accepted and missing = padding is added. The bytes must be valid UTF-8 text." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-to-hex","/text-to-ascii-codes"],
    },
    "/base32-codec": {
        toolName: "Base32 Codec",
        pagePath: "/base32-codec",
        what: "Encode text to Base32 (RFC 4648) or decode Base32.",
        steps: [
            "Choose encode or decode.",
            "Paste your text or Base32.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Encoding uses the RFC 4648 alphabet A-Z and 2-7 with = padding. Decoding ignores case, spaces and padding." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/text-to-ascii-codes","/hex-to-text"],
    },
    "/base58-base85-codec": {
        toolName: "Base58 Base85 Codec",
        pagePath: "/base58-base85-codec",
        what: "Encode and decode Base58 (Bitcoin alphabet) and Ascii85.",
        steps: [
            "Choose the encoding and direction.",
            "Paste text or encoded data.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Base58 uses the Bitcoin alphabet with leading 1s for zero bytes. Ascii85 follows Adobe's variant with z for four zero bytes; <~ ~> wrappers are accepted." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/hex-to-text","/base64-decoder"],
    },
    "/unicode-escape-converter": {
        toolName: "Unicode Escape Converter",
        pagePath: "/unicode-escape-converter",
        what: "Escape text to \\uXXXX sequences or unescape them back.",
        steps: [
            "Choose escape or unescape.",
            "Pick a style.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Non-ASCII characters are written as escape sequences. Unescape understands \\uXXXX, \\u{...}, \\xXX, &#x...; and U+XXXX." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/base64-decoder","/base32-codec"],
    },
    "/unicode-code-points": {
        toolName: "Unicode Code Points",
        pagePath: "/unicode-code-points",
        what: "List the Unicode code point of every character.",
        steps: [
            "Type or paste text.",
            "Choose the format.",
            "Copy the code points."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Characters are read by code point, so emoji outside the Basic Multilingual Plane give one value each, not two surrogates." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/base32-codec","/base58-base85-codec"],
    },
    "/unicode-character-inspector": {
        toolName: "Unicode Character Inspector",
        pagePath: "/unicode-character-inspector",
        what: "Inspect each character's code point, UTF-8 and UTF-16 bytes and category.",
        steps: [
            "Paste text (up to 500 characters are shown).",
            "Read one row per character."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each row shows the code point, decimal value, UTF-8 bytes, UTF-16 code units, an HTML entity and the general category." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/base58-base85-codec","/unicode-escape-converter"],
    },
    "/string-escaper": {
        toolName: "String Escaper",
        pagePath: "/string-escaper",
        what: "Escape or unescape strings for JSON, JavaScript, HTML, SQL, CSV and URLs.",
        steps: [
            "Choose a format and direction.",
            "Paste the string.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each format applies its own rules: backslash escapes for JSON and JavaScript, entities for HTML, doubled quotes for SQL and CSV, and percent-encoding for URLs." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/unicode-escape-converter","/unicode-code-points"],
    },
    "/regex-escape": {
        toolName: "Regex Escape",
        pagePath: "/regex-escape",
        what: "Escape special characters so text matches literally in a regular expression.",
        steps: [
            "Paste the literal text.",
            "Copy the escaped pattern."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Characters with meaning in regular expressions (. * + ? ^ $ { } ( ) | [ ] \\ / -) get a backslash." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/unicode-code-points","/unicode-character-inspector"],
    },
    "/css-minifier": {
        toolName: "CSS Minifier",
        pagePath: "/css-minifier",
        what: "Minify CSS by removing comments and whitespace.",
        steps: [
            "Paste CSS.",
            "Copy the minified CSS."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Comments and extra whitespace are removed outside of strings, the last semicolon in each block is dropped and zero units are shortened." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/unicode-character-inspector","/string-escaper"],
    },
    "/sql-minifier": {
        toolName: "SQL Minifier",
        pagePath: "/sql-minifier",
        what: "Minify SQL by stripping comments and collapsing whitespace.",
        steps: [
            "Paste SQL.",
            "Copy the one-line SQL."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "-- and /* */ comments are removed and whitespace collapses to single spaces. Text inside quotes is left untouched." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/string-escaper","/regex-escape"],
    },
    "/html-minifier": {
        toolName: "HTML Minifier",
        pagePath: "/html-minifier",
        what: "Minify HTML by removing comments and whitespace between tags.",
        steps: [
            "Paste HTML.",
            "Copy the minified HTML."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Whitespace runs collapse to one space and spaces between tags are removed. pre, textarea, script and style content is kept as-is." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/regex-escape","/css-minifier"],
    },
    "/json-to-typescript": {
        toolName: "JSON To TypeScript",
        pagePath: "/json-to-typescript",
        what: "Generate TypeScript interfaces from a JSON sample.",
        steps: [
            "Paste a JSON sample.",
            "Name the root type.",
            "Copy the generated types."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Nested objects become their own interfaces. Arrays of objects are merged, and keys missing from some items are marked optional." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/css-minifier","/sql-minifier"],
    },
    "/git-branch-name-generator": {
        toolName: "Git Branch Name Generator",
        pagePath: "/git-branch-name-generator",
        what: "Turn issue titles into clean git branch names.",
        steps: [
            "Type one title per line.",
            "Choose a prefix and optional ticket ID.",
            "Copy the branch names."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Titles are lowercased, accents removed and every other character run becomes a hyphen, then trimmed to the maximum length." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/sql-minifier","/html-minifier"],
    },
    "/semver-parser": {
        toolName: "Semver Parser",
        pagePath: "/semver-parser",
        what: "Parse a semantic version into major, minor, patch, pre-release and build.",
        steps: [
            "Enter a version like 2.1.0-rc.1+build.7.",
            "Read its parts and the next versions."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The version is checked against the Semantic Versioning 2.0.0 grammar. A leading v is allowed." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/html-minifier","/json-to-typescript"],
    },
    "/chmod-calculator": {
        toolName: "Chmod Calculator",
        pagePath: "/chmod-calculator",
        what: "Convert between octal (755) and symbolic (rwxr-xr-x) file permissions.",
        steps: [
            "Enter an octal mode or symbolic permissions.",
            "Read both forms and what each class may do."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each octal digit is the sum of read (4), write (2) and execute (1) for owner, group and others. A fourth leading digit sets setuid, setgid and sticky." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-to-typescript","/git-branch-name-generator"],
    },
    "/punycode-converter": {
        toolName: "Punycode Converter",
        pagePath: "/punycode-converter",
        what: "Convert international domain names to Punycode (xn--) and back.",
        steps: [
            "Enter one domain per line.",
            "Choose a direction or let it detect.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each label of the domain is converted with the RFC 3492 Punycode algorithm; ASCII labels are left as they are." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/git-branch-name-generator","/semver-parser"],
    },
    "/common-ports-reference": {
        toolName: "Common Ports Reference",
        pagePath: "/common-ports-reference",
        what: "Look up common TCP and UDP port numbers and their services.",
        steps: [
            "Type a port number or a service name (leave empty to list all).",
            "Read the matching ports."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The list covers well-known and popular registered ports such as 22 (SSH), 443 (HTTPS), 5432 (PostgreSQL) and 6379 (Redis)." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/semver-parser","/chmod-calculator"],
    },
    "/tsv-to-csv": {
        toolName: "TSV To CSV",
        pagePath: "/tsv-to-csv",
        what: "Convert tab-separated values to CSV.",
        steps: [
            "Paste TSV (for example copied from a spreadsheet).",
            "Copy the CSV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Rows are split on tabs and written as RFC 4180 CSV, quoting cells that contain commas, quotes or line breaks." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-minifier","/json-sort-keys"],
    },
    "/csv-to-tsv": {
        toolName: "CSV To TSV",
        pagePath: "/csv-to-tsv",
        what: "Convert CSV to tab-separated values.",
        steps: [
            "Paste CSV.",
            "Copy the TSV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Quoted CSV is parsed properly, then cells are joined with tabs. Tabs and line breaks inside cells become spaces." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-sort-keys","/json-validator"],
    },
    "/csv-delimiter-converter": {
        toolName: "CSV Delimiter Converter",
        pagePath: "/csv-delimiter-converter",
        what: "Change a CSV's delimiter between comma, semicolon, tab and pipe.",
        steps: [
            "Paste delimited data.",
            "Choose the target delimiter.",
            "Copy the converted data."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The input is parsed with proper quote handling and re-written with the new delimiter, quoting only where needed." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-validator","/json-to-xml"],
    },
    "/csv-transpose": {
        toolName: "CSV Transpose",
        pagePath: "/csv-transpose",
        what: "Swap the rows and columns of a CSV.",
        steps: [
            "Paste CSV.",
            "Copy the transposed CSV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The cell at row r, column c moves to row c, column r. Short rows are padded with empty cells." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-to-xml","/ndjson-converter"],
    },
    "/csv-duplicate-rows": {
        toolName: "CSV Duplicate Rows",
        pagePath: "/csv-duplicate-rows",
        what: "Remove or list duplicate rows in a CSV.",
        steps: [
            "Paste CSV with a header row.",
            "Choose remove or show, and which columns to compare.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Rows are compared after trimming cells. The first copy of each row is kept when removing." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/ndjson-converter","/json-schema-generator"],
    },
    "/csv-random-sample": {
        toolName: "CSV Random Sample",
        pagePath: "/csv-random-sample",
        what: "Pick a random sample of rows from a CSV.",
        steps: [
            "Paste CSV with a header row.",
            "Set the sample size and an optional seed.",
            "Copy the sample."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Rows are shuffled with a Fisher-Yates shuffle. With a seed the sample is repeatable." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-schema-generator","/frequency-counter"],
    },
    "/csv-missing-values": {
        toolName: "CSV Missing Values",
        pagePath: "/csv-missing-values",
        what: "Count empty and missing values in each CSV column.",
        steps: [
            "Paste CSV with a header row.",
            "Read the totals and per-column counts."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Empty cells and placeholders like NULL, N/A, NaN, none and - are counted as missing." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/frequency-counter","/dotenv-ini-converter"],
    },
    "/csv-cleaner": {
        toolName: "CSV Cleaner",
        pagePath: "/csv-cleaner",
        what: "Trim cells, drop empty rows and columns and remove duplicate rows.",
        steps: [
            "Paste CSV.",
            "Choose the clean-up steps.",
            "Copy the clean CSV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each enabled step runs on the parsed table, so quoted cells with commas or line breaks stay intact." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/dotenv-ini-converter","/tsv-to-csv"],
    },
    "/csv-formatter": {
        toolName: "CSV Formatter",
        pagePath: "/csv-formatter",
        what: "Re-format CSV with consistent quoting or as an aligned text table.",
        steps: [
            "Paste CSV.",
            "Choose a style.",
            "Copy the formatted output."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The CSV is parsed and written back in the chosen style. Aligned mode pads columns and separates them with |." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/tsv-to-csv","/csv-to-tsv"],
    },
    "/csv-analyzer": {
        toolName: "CSV Analyzer",
        pagePath: "/csv-analyzer",
        what: "Profile a CSV: row and column counts, types, unique and missing values.",
        steps: [
            "Paste CSV with a header row.",
            "Read the summary and per-column profile."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each column's type (integer, decimal, boolean, date or text) is inferred from its filled values. Numeric columns also show min, max and mean." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-to-tsv","/csv-delimiter-converter"],
    },
    "/csv-sort-filter": {
        toolName: "CSV Sort Filter",
        pagePath: "/csv-sort-filter",
        what: "Sort CSV rows by a column and filter rows containing text.",
        steps: [
            "Paste CSV with a header row.",
            "Choose a sort column and an optional filter.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Numbers sort numerically and text sorts naturally (file2 before file10). The filter is case-insensitive." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-delimiter-converter","/csv-transpose"],
    },
    "/csv-split-column": {
        toolName: "CSV Split Column",
        pagePath: "/csv-split-column",
        what: "Split one CSV column into several by a separator.",
        steps: [
            "Paste CSV with a header row.",
            "Choose the column and separator.",
            "Copy the CSV with new columns."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each value is split on the separator. New columns are named column_1, column_2 and so on; with a limit the rest stays in the last part." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-transpose","/csv-duplicate-rows"],
    },
    "/csv-merge-columns": {
        toolName: "CSV Merge Columns",
        pagePath: "/csv-merge-columns",
        what: "Combine two or more CSV columns into one.",
        steps: [
            "Paste CSV with a header row.",
            "List the columns and a separator.",
            "Copy the CSV with the merged column."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Values from the listed columns are joined in the order given and added as a new last column." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-duplicate-rows","/csv-random-sample"],
    },
    "/csv-to-sql": {
        toolName: "CSV To SQL",
        pagePath: "/csv-to-sql",
        what: "Generate SQL INSERT statements (and CREATE TABLE) from CSV.",
        steps: [
            "Paste CSV with a header row.",
            "Set the table name and dialect.",
            "Copy the SQL."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Headers become quoted column names. Values are escaped by doubling single quotes; numbers and empty cells become numbers and NULL when detection is on." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-random-sample","/csv-missing-values"],
    },
    "/json-to-sql": {
        toolName: "JSON To SQL",
        pagePath: "/json-to-sql",
        what: "Generate SQL INSERT statements from a JSON array of objects.",
        steps: [
            "Paste a JSON array of objects.",
            "Set the table name and dialect.",
            "Copy the SQL."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every key seen in any object becomes a column. Missing keys and null become NULL; nested values are stored as JSON text." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-missing-values","/csv-cleaner"],
    },
    "/sql-in-clause-generator": {
        toolName: "SQL IN Clause Generator",
        pagePath: "/sql-in-clause-generator",
        what: "Turn a list of values into a SQL IN (...) clause.",
        steps: [
            "Paste values, one per line.",
            "Choose quoting.",
            "Copy the IN clause."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Values are trimmed, quotes inside values are doubled, and numbers are left unquoted in auto mode." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-cleaner","/csv-formatter"],
    },
    "/json-to-csv": {
        toolName: "JSON To CSV",
        pagePath: "/json-to-csv",
        what: "Convert a JSON array of objects to CSV.",
        steps: [
            "Paste a JSON array of objects.",
            "Choose flattening and delimiter.",
            "Copy the CSV."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every key becomes a column in first-seen order. With flattening on, nested objects become dotted column names; otherwise they are written as JSON." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-formatter","/csv-analyzer"],
    },
    "/csv-json-converter": {
        toolName: "CSV JSON Converter",
        pagePath: "/csv-json-converter",
        what: "Convert CSV to JSON objects or arrays, or JSON back to CSV.",
        steps: [
            "Choose a direction.",
            "Paste CSV or JSON.",
            "Copy the converted output."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "CSV is parsed with quote handling and the header row gives the object keys. JSON to CSV uses every key as a column." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-analyzer","/csv-sort-filter"],
    },
    "/json-flatten": {
        toolName: "JSON Flatten",
        pagePath: "/json-flatten",
        what: "Flatten nested JSON into a single level with dotted keys.",
        steps: [
            "Paste nested JSON.",
            "Choose a key separator.",
            "Copy the flat JSON."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Every leaf value gets a key that is its path, such as user.address.city or items.0.id." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-sort-filter","/csv-split-column"],
    },
    "/json-unflatten": {
        toolName: "JSON Unflatten",
        pagePath: "/json-unflatten",
        what: "Rebuild nested JSON from dotted keys like a.b.c.",
        steps: [
            "Paste a flat JSON object.",
            "Set the separator used in its keys.",
            "Copy the nested JSON."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each key is split on the separator into a path. Numeric path parts create arrays, others create objects." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-split-column","/csv-merge-columns"],
    },
    "/json-string-escape": {
        toolName: "JSON String Escape",
        pagePath: "/json-string-escape",
        what: "Escape text so it can be placed inside a JSON string.",
        steps: [
            "Paste text.",
            "Copy the escaped string."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Quotes, backslashes, line breaks, tabs and control characters are escaped exactly as JSON.stringify does." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-merge-columns","/csv-to-sql"],
    },
    "/json-string-unescape": {
        toolName: "JSON String Unescape",
        pagePath: "/json-string-unescape",
        what: "Turn an escaped JSON string back into plain text.",
        steps: [
            "Paste an escaped JSON string (with or without the surrounding quotes).",
            "Copy the plain text."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The string is parsed with JSON.parse, so \\n, \\t, \\\" and \\uXXXX escapes are decoded; invalid escapes are reported." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-to-sql","/json-to-sql"],
    },
    "/json-minifier": {
        toolName: "JSON Minifier",
        pagePath: "/json-minifier",
        what: "Minify JSON by removing all whitespace.",
        steps: [
            "Paste JSON.",
            "Copy the minified JSON."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The JSON is parsed and written back with no spaces or line breaks, so invalid JSON is reported with its line and column." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-to-sql","/sql-in-clause-generator"],
    },
    "/json-sort-keys": {
        toolName: "JSON Sort Keys",
        pagePath: "/json-sort-keys",
        what: "Sort the keys of JSON objects alphabetically, at every level.",
        steps: [
            "Paste JSON.",
            "Choose the order and indent.",
            "Copy the sorted JSON."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Object keys are sorted recursively with a natural sort; arrays keep their order unless you choose to sort them." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/sql-in-clause-generator","/json-to-csv"],
    },
    "/json-validator": {
        toolName: "JSON Validator",
        pagePath: "/json-validator",
        what: "Check whether JSON is valid and find the line and column of errors.",
        steps: [
            "Paste JSON.",
            "Read 'Valid JSON' or the error with its line and column."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The text is parsed with the browser's strict JSON parser. Valid input also shows its type, key count, depth and minified size." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-to-csv","/csv-json-converter"],
    },
    "/json-to-xml": {
        toolName: "JSON To XML",
        pagePath: "/json-to-xml",
        what: "Convert JSON to XML.",
        steps: [
            "Paste JSON.",
            "Set the root and item element names.",
            "Copy the XML."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Object keys become elements (invalid characters become _), arrays repeat their element, and text is XML-escaped." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/csv-json-converter","/json-flatten"],
    },
    "/ndjson-converter": {
        toolName: "NDJSON Converter",
        pagePath: "/ndjson-converter",
        what: "Convert between a JSON array and newline-delimited JSON (NDJSON, JSON Lines).",
        steps: [
            "Choose a direction.",
            "Paste a JSON array or NDJSON lines.",
            "Copy the result."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Each array item becomes one compact JSON line, and each NDJSON line is parsed back into an array item. Bad lines are reported by number." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-flatten","/json-unflatten"],
    },
    "/json-schema-generator": {
        toolName: "JSON Schema Generator",
        pagePath: "/json-schema-generator",
        what: "Generate a JSON Schema (draft 2020-12) from sample JSON.",
        steps: [
            "Paste a JSON sample.",
            "Set the title.",
            "Copy the schema."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Types are inferred from the sample, common string formats (date, date-time, email, uri, uuid) are detected and array items are merged." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-unflatten","/json-string-escape"],
    },
    "/frequency-counter": {
        toolName: "Frequency Counter",
        pagePath: "/frequency-counter",
        what: "Count how often each line, word or character appears.",
        steps: [
            "Paste a list or text.",
            "Choose what to count.",
            "Read the counts and percentages."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Items are tallied and listed with their count and share of the total." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-string-escape","/json-string-unescape"],
    },
    "/dotenv-ini-converter": {
        toolName: "Dotenv INI Converter",
        pagePath: "/dotenv-ini-converter",
        what: "Convert .env files to INI and INI files to .env.",
        steps: [
            "Choose a direction.",
            "Paste the file.",
            "Copy the converted file."
        ],
        errors: [
            { title: "Check your input", description: "Paste or type your input; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "KEY=value lines (with optional export and quotes) map to key = value. INI sections become SECTION__KEY prefixes in .env." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/json-string-unescape","/json-minifier"],
    },
    "/length-converter": {
        toolName: "Length Converter",
        pagePath: "/length-converter",
        what: "Convert between metres, feet, inches, miles, kilometres and more.",
        steps: [
            "Enter a value.",
            "Choose the unit it is in.",
            "Read the value in every other unit."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Values convert through a base unit using exact definitions (for example 1 inch = 2.54 cm and 1 lb = 0.45359237 kg). Temperatures use offset formulas instead of a factor." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/volume-converter","/area-converter"],
    },
    "/weight-converter": {
        toolName: "Weight Converter",
        pagePath: "/weight-converter",
        what: "Convert between kilograms, pounds, ounces, grams, stone and more.",
        steps: [
            "Enter a value.",
            "Choose the unit it is in.",
            "Read the value in every other unit."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Values convert through a base unit using exact definitions (for example 1 inch = 2.54 cm and 1 lb = 0.45359237 kg). Temperatures use offset formulas instead of a factor." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/area-converter","/speed-converter"],
    },
    "/temperature-converter": {
        toolName: "Temperature Converter",
        pagePath: "/temperature-converter",
        what: "Convert between Celsius, Fahrenheit and Kelvin.",
        steps: [
            "Enter a value.",
            "Choose the unit it is in.",
            "Read the value in every other unit."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Values convert through a base unit using exact definitions (for example 1 inch = 2.54 cm and 1 lb = 0.45359237 kg). Temperatures use offset formulas instead of a factor." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/speed-converter","/data-size-converter"],
    },
    "/volume-converter": {
        toolName: "Volume Converter",
        pagePath: "/volume-converter",
        what: "Convert between litres, gallons, cups, millilitres and more.",
        steps: [
            "Enter a value.",
            "Choose the unit it is in.",
            "Read the value in every other unit."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Values convert through a base unit using exact definitions (for example 1 inch = 2.54 cm and 1 lb = 0.45359237 kg). Temperatures use offset formulas instead of a factor." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/data-size-converter","/length-converter"],
    },
    "/area-converter": {
        toolName: "Area Converter",
        pagePath: "/area-converter",
        what: "Convert between square metres, square feet, acres, hectares and more.",
        steps: [
            "Enter a value.",
            "Choose the unit it is in.",
            "Read the value in every other unit."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Values convert through a base unit using exact definitions (for example 1 inch = 2.54 cm and 1 lb = 0.45359237 kg). Temperatures use offset formulas instead of a factor." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/length-converter","/weight-converter"],
    },
    "/speed-converter": {
        toolName: "Speed Converter",
        pagePath: "/speed-converter",
        what: "Convert between km/h, mph, m/s, knots and more.",
        steps: [
            "Enter a value.",
            "Choose the unit it is in.",
            "Read the value in every other unit."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Values convert through a base unit using exact definitions (for example 1 inch = 2.54 cm and 1 lb = 0.45359237 kg). Temperatures use offset formulas instead of a factor." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/weight-converter","/temperature-converter"],
    },
    "/data-size-converter": {
        toolName: "Data Size Converter",
        pagePath: "/data-size-converter",
        what: "Convert between bytes, KB, MB, GB, TB and binary KiB, MiB and GiB.",
        steps: [
            "Enter a value.",
            "Choose the unit it is in.",
            "Read the value in every other unit."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Values convert through a base unit using exact definitions (for example 1 inch = 2.54 cm and 1 lb = 0.45359237 kg). Temperatures use offset formulas instead of a factor." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/temperature-converter","/volume-converter"],
    },
    "/cooking-converter": {
        toolName: "Cooking Converter",
        pagePath: "/cooking-converter",
        what: "Convert cups, tablespoons, teaspoons, millilitres and grams for recipes.",
        steps: [
            "Enter the amount and unit.",
            "Choose the ingredient for gram weights.",
            "Read every other measure."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Volumes convert through millilitres using US measures. Grams use a typical density for the chosen ingredient." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/bitwise-calculator","/fraction-calculator"],
    },
    "/number-base-converter": {
        toolName: "Number Base Converter",
        pagePath: "/number-base-converter",
        what: "Convert numbers between binary, octal, decimal, hex and any base from 2 to 36.",
        steps: [
            "Enter a number.",
            "Choose its base.",
            "Read it in every other base."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The value is parsed as an arbitrary-size integer (BigInt), so very large numbers convert exactly." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/fraction-calculator","/exponent-root-calculator"],
    },
    "/number-to-words": {
        toolName: "Number To Words",
        pagePath: "/number-to-words",
        what: "Spell out numbers in English words, cheque style and as ordinals.",
        steps: [
            "Enter a number.",
            "Read it in words, cheque style and as an ordinal."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The whole part is grouped in thousands (thousand, million, billion and beyond). Decimals are read digit by digit." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/exponent-root-calculator","/probability-calculator"],
    },
    "/big-number-calculator": {
        toolName: "Big Number Calculator",
        pagePath: "/big-number-calculator",
        what: "Add, subtract, multiply, divide and raise huge integers exactly.",
        steps: [
            "Enter two integers of any length.",
            "Choose an operation.",
            "Read the exact result."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Arithmetic uses JavaScript BigInt, so integers of any size are exact. Division returns the integer quotient and remainder." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/probability-calculator","/aspect-ratio-calculator"],
    },
    "/bitwise-calculator": {
        toolName: "Bitwise Calculator",
        pagePath: "/bitwise-calculator",
        what: "Compute AND, OR, XOR, NOT and bit shifts in decimal, hex and binary.",
        steps: [
            "Enter A and B.",
            "Choose the input base and bit width.",
            "Read each operation's result."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Results are masked to the chosen width and shown as unsigned decimal, hex and grouped binary." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/aspect-ratio-calculator","/dpi-print-size-calculator"],
    },
    "/fraction-calculator": {
        toolName: "Fraction Calculator",
        pagePath: "/fraction-calculator",
        what: "Add, subtract, multiply and divide fractions and mixed numbers.",
        steps: [
            "Enter fractions like 3/4 or mixed numbers like 1 1/2.",
            "Choose an operation.",
            "Read the simplified result."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The result is reduced by the greatest common divisor and shown as a fraction, a mixed number and a decimal." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/dpi-print-size-calculator","/running-pace-calculator"],
    },
    "/exponent-root-calculator": {
        toolName: "Exponent Root Calculator",
        pagePath: "/exponent-root-calculator",
        what: "Calculate powers, nth roots, square and cube roots.",
        steps: [
            "Enter x and n.",
            "Read x^n, the nth root and more."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Powers use floating-point arithmetic. Odd roots of negative numbers return a negative real root." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/running-pace-calculator","/speed-distance-time"],
    },
    "/probability-calculator": {
        toolName: "Probability Calculator",
        pagePath: "/probability-calculator",
        what: "Calculate and, or, not and either-or probabilities of two independent events.",
        steps: [
            "Enter the probability of A and of B.",
            "Read the combined probabilities."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "For independent events P(A and B) = P(A)·P(B) and P(A or B) = P(A) + P(B) − P(A)·P(B)." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/speed-distance-time","/duration-calculator"],
    },
    "/aspect-ratio-calculator": {
        toolName: "Aspect Ratio Calculator",
        pagePath: "/aspect-ratio-calculator",
        what: "Find an aspect ratio and resize while keeping proportions.",
        steps: [
            "Enter the original width and height.",
            "Optionally enter a new width or height.",
            "Read the ratio and the matching dimension."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "The ratio is width and height divided by their greatest common divisor. New sizes keep the same proportion." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/duration-calculator","/sleep-calculator"],
    },
    "/dpi-print-size-calculator": {
        toolName: "DPI Print Size Calculator",
        pagePath: "/dpi-print-size-calculator",
        what: "Work out the print size of an image from its pixels and DPI.",
        steps: [
            "Enter the image's pixel size.",
            "Enter the print DPI.",
            "Read the print size in inches and centimetres."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Print size is pixels divided by dots per inch; 1 inch is 2.54 cm." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/sleep-calculator","/day-of-week-finder"],
    },
    "/running-pace-calculator": {
        toolName: "Running Pace Calculator",
        pagePath: "/running-pace-calculator",
        what: "Calculate running pace per km and mile, speed and race finish times.",
        steps: [
            "Enter the distance and unit.",
            "Enter your time.",
            "Read your pace and projected race times."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Pace is time divided by distance. Projections assume you hold the same pace." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/day-of-week-finder","/week-number"],
    },
    "/speed-distance-time": {
        toolName: "Speed Distance Time",
        pagePath: "/speed-distance-time",
        what: "Solve for speed, distance or time from the other two.",
        steps: [
            "Choose what to solve for.",
            "Enter the other two values.",
            "Read the answer."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Speed = distance ÷ time, distance = speed × time, and time = distance ÷ speed." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/week-number","/add-subtract-days"],
    },
    "/duration-calculator": {
        toolName: "Duration Calculator",
        pagePath: "/duration-calculator",
        what: "Find the time between two clock times, minus breaks.",
        steps: [
            "Enter a start and end time.",
            "Optionally enter break minutes.",
            "Read the duration."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "An end time earlier than the start counts as the next day, so overnight shifts work." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/add-subtract-days","/date-difference-calculator"],
    },
    "/sleep-calculator": {
        toolName: "Sleep Calculator",
        pagePath: "/sleep-calculator",
        what: "Find bedtimes or wake-up times that line up with 90-minute sleep cycles.",
        steps: [
            "Choose wake-up or bedtime.",
            "Enter the time.",
            "Pick one of the suggested times."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Sleep runs in cycles of about 90 minutes. Times are counted in whole cycles plus the time it takes to fall asleep." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/date-difference-calculator","/age-calculator"],
    },
    "/day-of-week-finder": {
        toolName: "Day Of Week Finder",
        pagePath: "/day-of-week-finder",
        what: "Find which day of the week any date falls on.",
        steps: [
            "Enter a date.",
            "Read the weekday, day of year and ISO week."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Dates use the Gregorian calendar in UTC, so time zones don't shift the answer." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/age-calculator","/unix-timestamp-converter"],
    },
    "/week-number": {
        toolName: "Week Number",
        pagePath: "/week-number",
        what: "Find the ISO 8601 week number of any date.",
        steps: [
            "Enter a date or leave it empty for today.",
            "Read the ISO and US week numbers."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "ISO weeks start on Monday and week 1 contains the year's first Thursday. US weeks start on Sunday with week 1 containing 1 January." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/unix-timestamp-converter","/final-grade-calculator"],
    },
    "/add-subtract-days": {
        toolName: "Add Subtract Days",
        pagePath: "/add-subtract-days",
        what: "Add or subtract days, weeks, months, years or business days from a date.",
        steps: [
            "Enter a start date.",
            "Choose add or subtract, an amount and unit.",
            "Read the resulting date."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Months and years keep the day of month, clamped to the month's last day. Business days skip weekends." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/final-grade-calculator","/unit-price-comparison"],
    },
    "/date-difference-calculator": {
        toolName: "Date Difference Calculator",
        pagePath: "/date-difference-calculator",
        what: "Count the days, weeks, months and weekdays between two dates.",
        steps: [
            "Enter two dates.",
            "Choose whether to count the end date.",
            "Read the difference."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Days are counted between UTC midnights. Weekdays exclude Saturdays and Sundays." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/unit-price-comparison","/cooking-converter"],
    },
    "/age-calculator": {
        toolName: "Age Calculator",
        pagePath: "/age-calculator",
        what: "Calculate exact age in years, months and days, and days to the next birthday.",
        steps: [
            "Enter a date of birth.",
            "Optionally enter another date.",
            "Read the exact age."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Age counts whole years, then months, then days. People born on 29 February have birthdays on 1 March in non-leap years." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/cooking-converter","/number-base-converter"],
    },
    "/unix-timestamp-converter": {
        toolName: "Unix Timestamp Converter",
        pagePath: "/unix-timestamp-converter",
        what: "Convert Unix timestamps to dates and dates to Unix time.",
        steps: [
            "Enter a timestamp or a date.",
            "Read it as Unix seconds, milliseconds, ISO 8601 and local time."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Numbers of 11 or more digits are treated as milliseconds when detecting. A date without a time means midnight UTC." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/number-base-converter","/number-to-words"],
    },
    "/final-grade-calculator": {
        toolName: "Final Grade Calculator",
        pagePath: "/final-grade-calculator",
        what: "Find the score you need on a final exam to reach a target grade.",
        steps: [
            "Enter your current grade.",
            "Enter the final's weight and your target.",
            "Read the score you need."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Needed = (target − current × (1 − weight)) ÷ weight." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/number-to-words","/big-number-calculator"],
    },
    "/unit-price-comparison": {
        toolName: "Unit Price Comparison",
        pagePath: "/unit-price-comparison",
        what: "Compare price per unit to find the best value.",
        steps: [
            "Enter price and quantity for each item.",
            "Use the same unit for every quantity.",
            "Read the best value."
        ],
        errors: [
            { title: "Check your input", description: "Enter the values; the message under the form explains what to fix." },
        ],
        faqs: [
            { question: "How does it work?", answer: "Unit price is price divided by quantity; the lowest wins." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/big-number-calculator","/bitwise-calculator"],
    },
    "/percentage-change-calculator": {
        toolName: "Percentage Change Calculator",
        pagePath: "/percentage-change-calculator",
        what: "Find the percentage increase or decrease between two values, plus the percentage difference. Results update as you type.",
        steps: [
            "Enter the values.",
            "Read the result cards.",
            "Change any input to recalculate.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form says which value to fix." },
        ],
        faqs: [
            { question: "What does the Percentage Change Calculator calculate?", answer: "Find the percentage increase or decrease between two values, plus the percentage difference." },
            { question: "Is anything uploaded?", answer: "No. Calculations run in your browser." },
        ],
        relatedHrefs: ["/circle-calculator", "/gcd-lcm-calculator"],
    },
    "/circle-calculator": {
        toolName: "Circle Calculator",
        pagePath: "/circle-calculator",
        what: "Calculate a circle's radius, diameter, circumference and area from any one of them. Results update as you type.",
        steps: [
            "Enter the values.",
            "Read the result cards.",
            "Change any input to recalculate.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form says which value to fix." },
        ],
        faqs: [
            { question: "What does the Circle Calculator calculate?", answer: "Calculate a circle's radius, diameter, circumference and area from any one of them." },
            { question: "Is anything uploaded?", answer: "No. Calculations run in your browser." },
        ],
        relatedHrefs: ["/gcd-lcm-calculator", "/factorial-calculator"],
    },
    "/gcd-lcm-calculator": {
        toolName: "GCD and LCM Calculator",
        pagePath: "/gcd-lcm-calculator",
        what: "Find the greatest common divisor and least common multiple of two or more whole numbers. Results update as you type.",
        steps: [
            "Enter the values.",
            "Read the result cards.",
            "Change any input to recalculate.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form says which value to fix." },
        ],
        faqs: [
            { question: "What does the GCD and LCM Calculator calculate?", answer: "Find the greatest common divisor and least common multiple of two or more whole numbers." },
            { question: "Is anything uploaded?", answer: "No. Calculations run in your browser." },
        ],
        relatedHrefs: ["/factorial-calculator", "/modulo-calculator"],
    },
    "/factorial-calculator": {
        toolName: "Factorial Calculator",
        pagePath: "/factorial-calculator",
        what: "Calculate n! exactly for whole numbers up to 5000, with digit and trailing-zero counts. Results update as you type.",
        steps: [
            "Enter the values.",
            "Read the result cards.",
            "Change any input to recalculate.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form says which value to fix." },
        ],
        faqs: [
            { question: "What does the Factorial Calculator calculate?", answer: "Calculate n! exactly for whole numbers up to 5000, with digit and trailing-zero counts." },
            { question: "Is anything uploaded?", answer: "No. Calculations run in your browser." },
        ],
        relatedHrefs: ["/modulo-calculator", "/logarithm-calculator"],
    },
    "/modulo-calculator": {
        toolName: "Modulo Calculator",
        pagePath: "/modulo-calculator",
        what: "Calculate a mod n with floored, truncated and Euclidean conventions for any whole numbers. Results update as you type.",
        steps: [
            "Enter the values.",
            "Read the result cards.",
            "Change any input to recalculate.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form says which value to fix." },
        ],
        faqs: [
            { question: "What does the Modulo Calculator calculate?", answer: "Calculate a mod n with floored, truncated and Euclidean conventions for any whole numbers." },
            { question: "Is anything uploaded?", answer: "No. Calculations run in your browser." },
        ],
        relatedHrefs: ["/logarithm-calculator", "/quadratic-equation-solver"],
    },
    "/logarithm-calculator": {
        toolName: "Logarithm Calculator",
        pagePath: "/logarithm-calculator",
        what: "Calculate the logarithm of a number in any base, plus natural log, log10 and log2. Results update as you type.",
        steps: [
            "Enter the values.",
            "Read the result cards.",
            "Change any input to recalculate.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form says which value to fix." },
        ],
        faqs: [
            { question: "What does the Logarithm Calculator calculate?", answer: "Calculate the logarithm of a number in any base, plus natural log, log10 and log2." },
            { question: "Is anything uploaded?", answer: "No. Calculations run in your browser." },
        ],
        relatedHrefs: ["/quadratic-equation-solver", "/permutation-combination"],
    },
    "/quadratic-equation-solver": {
        toolName: "Quadratic Equation Solver",
        pagePath: "/quadratic-equation-solver",
        what: "Solve ax² + bx + c = 0 for real or complex roots, with the discriminant and vertex. Results update as you type.",
        steps: [
            "Enter the values.",
            "Read the result cards.",
            "Change any input to recalculate.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form says which value to fix." },
        ],
        faqs: [
            { question: "What does the Quadratic Equation Solver calculate?", answer: "Solve ax² + bx + c = 0 for real or complex roots, with the discriminant and vertex." },
            { question: "Is anything uploaded?", answer: "No. Calculations run in your browser." },
        ],
        relatedHrefs: ["/permutation-combination", "/percentage-change-calculator"],
    },
    "/permutation-combination": {
        toolName: "Permutation and Combination Calculator",
        pagePath: "/permutation-combination",
        what: "Calculate nPr, nCr and arrangements with repetition exactly, even for large n. Results update as you type.",
        steps: [
            "Enter the values.",
            "Read the result cards.",
            "Change any input to recalculate.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form says which value to fix." },
        ],
        faqs: [
            { question: "What does the Permutation and Combination Calculator calculate?", answer: "Calculate nPr, nCr and arrangements with repetition exactly, even for large n." },
            { question: "Is anything uploaded?", answer: "No. Calculations run in your browser." },
        ],
        relatedHrefs: ["/percentage-change-calculator", "/circle-calculator"],
    },
    "/fancy-text-generator": {
        toolName: "Fancy Text Generator",
        pagePath: "/fancy-text-generator",
        what: "Turn plain text into bold, italic, script, bubble, small caps, fullwidth and other Unicode styles you can paste anywhere. It updates as you type.",
        steps: [
            "Paste or type your text.",
            "Adjust the options.",
            "Review the result.",
            "Copy or download it.",
        ],
        errors: [
            { title: "Nothing to show", description: "Paste some text first; the message says what was not found." },
        ],
        faqs: [
            { question: "What does Fancy Text Generator do?", answer: "Turn plain text into bold, italic, script, bubble, small caps, fullwidth and other Unicode styles you can paste anywhere." },
            { question: "Is my text uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/caption-formatter", "/hashtag-suggester"],
    },
    "/caption-formatter": {
        toolName: "Caption Formatter",
        pagePath: "/caption-formatter",
        what: "Format social media captions with kept line breaks, tidy hashtags and per-platform length and preview limits. It updates as you type.",
        steps: [
            "Paste or type your text.",
            "Adjust the options.",
            "Review the result.",
            "Copy or download it.",
        ],
        errors: [
            { title: "Nothing to show", description: "Paste some text first; the message says what was not found." },
        ],
        faqs: [
            { question: "What does Caption Formatter do?", answer: "Format social media captions with kept line breaks, tidy hashtags and per-platform length and preview limits." },
            { question: "Is my text uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/social-character-counter", "/fancy-text-generator", "/hashtag-suggester"],
    },
    "/hashtag-suggester": {
        toolName: "Hashtag Suggester",
        pagePath: "/hashtag-suggester",
        what: "Suggest hashtags from your post text by ranking its keywords and phrases. It updates as you type.",
        steps: [
            "Paste or type your text.",
            "Adjust the options.",
            "Review the result.",
            "Copy or download it.",
        ],
        errors: [
            { title: "Nothing to show", description: "Paste some text first; the message says what was not found." },
        ],
        faqs: [
            { question: "What does Hashtag Suggester do?", answer: "Suggest hashtags from your post text by ranking its keywords and phrases." },
            { question: "Is my text uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/hashtag-formatter", "/fancy-text-generator", "/caption-formatter"],
    },
    "/email-subject-tester": {
        toolName: "Email Subject Tester",
        pagePath: "/email-subject-tester",
        what: "Score an email subject line for length, truncation, spam words, caps, punctuation and emoji. It updates as you type.",
        steps: [
            "Paste or type your text.",
            "Adjust the options.",
            "Review the result.",
            "Copy or download it.",
        ],
        errors: [
            { title: "Nothing to show", description: "Paste some text first; the message says what was not found." },
        ],
        faqs: [
            { question: "What does Email Subject Tester do?", answer: "Score an email subject line for length, truncation, spam words, caps, punctuation and emoji." },
            { question: "Is my text uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/headline-analyzer", "/fancy-text-generator", "/caption-formatter"],
    },
    "/emoji-picker": {
        toolName: "Emoji Picker",
        pagePath: "/emoji-picker",
        what: "Search and copy emoji by name or keyword, with skin tones, code points and HTML entities. It updates as you type.",
        steps: [
            "Paste or type your text.",
            "Adjust the options.",
            "Review the result.",
            "Copy or download it.",
        ],
        errors: [
            { title: "Nothing to show", description: "Paste some text first; the message says what was not found." },
        ],
        faqs: [
            { question: "What does Emoji Picker do?", answer: "Search and copy emoji by name or keyword, with skin tones, code points and HTML entities." },
            { question: "Is my text uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/fancy-text-generator", "/caption-formatter"],
    },
    "/extract-urls": {
        toolName: "Extract URLs",
        pagePath: "/extract-urls",
        what: "Pull every link out of text, with options to dedupe, sort, strip query strings or list domains only. It updates as you type.",
        steps: [
            "Paste or type your text.",
            "Adjust the options.",
            "Review the result.",
            "Copy or download it.",
        ],
        errors: [
            { title: "Nothing to show", description: "Paste some text first; the message says what was not found." },
        ],
        faqs: [
            { question: "What does Extract URLs do?", answer: "Pull every link out of text, with options to dedupe, sort, strip query strings or list domains only." },
            { question: "Is my text uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/extract-emails", "/fancy-text-generator", "/caption-formatter"],
    },
    "/extract-phone-numbers": {
        toolName: "Extract Phone Numbers",
        pagePath: "/extract-phone-numbers",
        what: "Find phone numbers in text, skipping dates and decimals, and export them as a clean list. It updates as you type.",
        steps: [
            "Paste or type your text.",
            "Adjust the options.",
            "Review the result.",
            "Copy or download it.",
        ],
        errors: [
            { title: "Nothing to show", description: "Paste some text first; the message says what was not found." },
        ],
        faqs: [
            { question: "What does Extract Phone Numbers do?", answer: "Find phone numbers in text, skipping dates and decimals, and export them as a clean list." },
            { question: "Is my text uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/extract-emails", "/caption-formatter", "/hashtag-suggester"],
    },
    "/extract-numbers": {
        toolName: "Extract Numbers",
        pagePath: "/extract-numbers",
        what: "Extract every number from text, including decimals, negatives and scientific notation, with sum and average. It updates as you type.",
        steps: [
            "Paste or type your text.",
            "Adjust the options.",
            "Review the result.",
            "Copy or download it.",
        ],
        errors: [
            { title: "Nothing to show", description: "Paste some text first; the message says what was not found." },
        ],
        faqs: [
            { question: "What does Extract Numbers do?", answer: "Extract every number from text, including decimals, negatives and scientific notation, with sum and average." },
            { question: "Is my text uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/extract-urls", "/hashtag-suggester", "/email-subject-tester"],
    },
    "/extract-mentions": {
        toolName: "Extract Mentions",
        pagePath: "/extract-mentions",
        what: "List every @mention in text while skipping email addresses and URLs. It updates as you type.",
        steps: [
            "Paste or type your text.",
            "Adjust the options.",
            "Review the result.",
            "Copy or download it.",
        ],
        errors: [
            { title: "Nothing to show", description: "Paste some text first; the message says what was not found." },
        ],
        faqs: [
            { question: "What does Extract Mentions do?", answer: "List every @mention in text while skipping email addresses and URLs." },
            { question: "Is my text uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/extract-hashtags", "/email-subject-tester", "/emoji-picker"],
    },
    "/extract-hashtags": {
        toolName: "Extract Hashtags",
        pagePath: "/extract-hashtags",
        what: "List every #hashtag in text in any script, skipping URL fragments and HTML entities. It updates as you type.",
        steps: [
            "Paste or type your text.",
            "Adjust the options.",
            "Review the result.",
            "Copy or download it.",
        ],
        errors: [
            { title: "Nothing to show", description: "Paste some text first; the message says what was not found." },
        ],
        faqs: [
            { question: "What does Extract Hashtags do?", answer: "List every #hashtag in text in any script, skipping URL fragments and HTML entities." },
            { question: "Is my text uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/extract-mentions", "/emoji-picker", "/extract-urls"],
    },
    "/serp-snippet-preview": {
        toolName: "SERP Snippet Preview",
        pagePath: "/serp-snippet-preview",
        what: "Preview how a page title, URL and meta description appear in search results on desktop and mobile, with pixel-width truncation. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does SERP Snippet Preview do?", answer: "Preview how a page title, URL and meta description appear in search results on desktop and mobile, with pixel-width truncation." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/open-graph-preview", "/meta-tag-generator"],
    },
    "/open-graph-preview": {
        toolName: "Open Graph Preview",
        pagePath: "/open-graph-preview",
        what: "Paste page HTML to preview Facebook, X, LinkedIn and Slack link cards and list missing Open Graph tags. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does Open Graph Preview do?", answer: "Paste page HTML to preview Facebook, X, LinkedIn and Slack link cards and list missing Open Graph tags." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/serp-snippet-preview", "/meta-tag-generator"],
    },
    "/schema-markup-generator": {
        toolName: "Schema Markup Generator",
        pagePath: "/schema-markup-generator",
        what: "Generate validated JSON-LD for articles, products, FAQs, organizations, breadcrumbs and events. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does Schema Markup Generator do?", answer: "Generate validated JSON-LD for articles, products, FAQs, organizations, breadcrumbs and events." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/serp-snippet-preview", "/open-graph-preview"],
    },
    "/vat-number-validator": {
        toolName: "VAT Number Validator",
        pagePath: "/vat-number-validator",
        what: "Check VAT numbers for 31 European countries by format and check digit, offline, one at a time or in bulk. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does VAT Number Validator do?", answer: "Check VAT numbers for 31 European countries by format and check digit, offline, one at a time or in bulk." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/vat-sales-tax-calculator", "/iban-validator"],
    },
    "/percentage-calculator": {
        toolName: "Percentage Calculator",
        pagePath: "/percentage-calculator",
        what: "Work out X% of Y, what percent X is of Y, and percentage increase or decrease. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does Percentage Calculator do?", answer: "Work out X% of Y, what percent X is of Y, and percentage increase or decrease." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/percentage-change-calculator", "/discount-calculator"],
    },
    "/bmi-calculator": {
        toolName: "BMI Calculator",
        pagePath: "/bmi-calculator",
        what: "Calculate body mass index in metric or imperial units and see the weight category. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does BMI Calculator do?", answer: "Calculate body mass index in metric or imperial units and see the weight category." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/body-fat-calculator", "/calorie-calculator"],
    },
    "/fuel-cost-calculator": {
        toolName: "Fuel Cost Calculator",
        pagePath: "/fuel-cost-calculator",
        what: "Estimate the fuel used and cost of a trip, one way or return, split between passengers. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does Fuel Cost Calculator do?", answer: "Estimate the fuel used and cost of a trip, one way or return, split between passengers." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/electricity-cost-calculator", "/speed-distance-time"],
    },
    "/electricity-cost-calculator": {
        toolName: "Electricity Cost Calculator",
        pagePath: "/electricity-cost-calculator",
        what: "Estimate the energy use and running cost of an appliance per day, month and year. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does Electricity Cost Calculator do?", answer: "Estimate the energy use and running cost of an appliance per day, month and year." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/fuel-cost-calculator", "/ohms-law"],
    },
    "/ohms-law": {
        toolName: "Ohm's Law Calculator",
        pagePath: "/ohms-law",
        what: "Solve voltage, current, resistance and power from any two known values. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does Ohm's Law Calculator do?", answer: "Solve voltage, current, resistance and power from any two known values." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/resistor-color-code", "/electricity-cost-calculator"],
    },
    "/average-calculator": {
        toolName: "Average Calculator",
        pagePath: "/average-calculator",
        what: "Find the mean, median, mode, range, sum and count of a list of numbers. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does Average Calculator do?", answer: "Find the mean, median, mode, range, sum and count of a list of numbers." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/weighted-average-calculator", "/standard-deviation-calculator"],
    },
    "/weighted-average-calculator": {
        toolName: "Weighted Average Calculator",
        pagePath: "/weighted-average-calculator",
        what: "Calculate a weighted average from value and weight pairs, such as grades and credits. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does Weighted Average Calculator do?", answer: "Calculate a weighted average from value and weight pairs, such as grades and credits." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/average-calculator", "/gpa-calculator"],
    },
    "/standard-deviation-calculator": {
        toolName: "Standard Deviation Calculator",
        pagePath: "/standard-deviation-calculator",
        what: "Calculate sample and population standard deviation and variance for a list of numbers. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does Standard Deviation Calculator do?", answer: "Calculate sample and population standard deviation and variance for a list of numbers." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/average-calculator", "/statistics-calculator"],
    },
    "/rounding-calculator": {
        toolName: "Rounding Calculator",
        pagePath: "/rounding-calculator",
        what: "Round numbers to decimal places, significant figures or a multiple, with several rounding modes. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does Rounding Calculator do?", answer: "Round numbers to decimal places, significant figures or a multiple, with several rounding modes." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/significant-figures", "/scientific-notation"],
    },
    "/scientific-notation": {
        toolName: "Scientific Notation Converter",
        pagePath: "/scientific-notation",
        what: "Convert numbers to and from scientific and engineering notation exactly. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does Scientific Notation Converter do?", answer: "Convert numbers to and from scientific and engineering notation exactly." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/significant-figures", "/rounding-calculator"],
    },
    "/significant-figures": {
        toolName: "Significant Figures Calculator",
        pagePath: "/significant-figures",
        what: "Count the significant figures in a number and round it to a chosen number of them. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does Significant Figures Calculator do?", answer: "Count the significant figures in a number and round it to a chosen number of them." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/rounding-calculator", "/scientific-notation"],
    },
    "/ean-13-barcode": {
        toolName: "EAN-13 Barcode Generator",
        pagePath: "/ean-13-barcode",
        what: "Create EAN-13 barcodes with an automatic check digit and download them as SVG or PNG. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does EAN-13 Barcode Generator do?", answer: "Create EAN-13 barcodes with an automatic check digit and download them as SVG or PNG." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/upc-a-barcode", "/barcode-generator"],
    },
    "/upc-a-barcode": {
        toolName: "UPC-A Barcode Generator",
        pagePath: "/upc-a-barcode",
        what: "Create UPC-A barcodes with an automatic check digit and download them as SVG or PNG. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does UPC-A Barcode Generator do?", answer: "Create UPC-A barcodes with an automatic check digit and download them as SVG or PNG." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/ean-13-barcode", "/barcode-generator"],
    },
    "/vcard-qr-code": {
        toolName: "vCard QR Code Generator",
        pagePath: "/vcard-qr-code",
        what: "Turn contact details into a vCard QR code that phones can save as a contact. Results update as you type.",
        steps: [
            "Enter your values or paste your input.",
            "Adjust the options.",
            "Read the result.",
            "Copy or download it if needed.",
        ],
        errors: [
            { title: "Check your input", description: "The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does vCard QR Code Generator do?", answer: "Turn contact details into a vCard QR code that phones can save as a contact." },
            { question: "Is my data uploaded?", answer: "No. Everything runs in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/wifi-qr-code", "/qr-code-generator"],
    },
    "/simple-bill-generator": {
        toolName: "Simple Bill Generator",
        pagePath: "/simple-bill-generator",
        what: "Simple Bill Generator builds a clean itemized bill from your line items. It totals quantities and prices, applies an optional discount and tax rate, and shows the amount due.",
        steps: [
            "Enter the document number, dates and who the bill is from and to.",
            "Add each item with quantity and price.",
            "Optionally set a discount and tax rate.",
            "Check the totals and the live preview.",
            "Print / save as PDF, or download HTML or CSV.",
        ],
        errors: [
            { title: "Required field is empty", description: "The message names the field (for example the number, a party or a line description). Fill it in and the document updates." },
            { title: "Amount or quantity is not valid", description: "Use plain numbers such as 12.50 or 3; amounts allow 2 decimals, quantities up to 3, and neither can be negative." },
            { title: "Date order is wrong", description: "The second date (due, valid until or delivery) cannot be before the issue date. Pick a later date or clear it." },
        ],
        faqs: [
            { question: "How is tax calculated?", answer: "Tax is applied to the subtotal after the discount, and every amount is rounded to the cent." },
            { question: "How do I save it as a PDF?", answer: "Click Print / Save as PDF and choose Save as PDF (or Microsoft Print to PDF) as the printer in your browser's print dialog." },
            { question: "Is my data uploaded?", answer: "No. The document is built in your browser and downloads are created locally; nothing is sent to a server." },
        ],
        relatedHrefs: ["/receipt-generator", "/quote-generator", "/invoice-generator", "/split-bill-calculator"],
    },
    "/receipt-generator": {
        toolName: "Receipt Generator",
        pagePath: "/receipt-generator",
        what: "Receipt Generator records a payment against a list of items. Enter what was paid and how, and it shows the total, any change given and any balance still due.",
        steps: [
            "Enter the document number, dates and who paid and who received the payment.",
            "Add the items paid for.",
            "Enter the amount paid and payment method (leave amount blank for paid in full).",
            "Check the totals and the live preview.",
            "Print / save as PDF, or download HTML or CSV.",
        ],
        errors: [
            { title: "Required field is empty", description: "The message names the field (for example the number, a party or a line description). Fill it in and the document updates." },
            { title: "Amount or quantity is not valid", description: "Use plain numbers such as 12.50 or 3; amounts allow 2 decimals, quantities up to 3, and neither can be negative." },
            { title: "Date order is wrong", description: "The second date (due, valid until or delivery) cannot be before the issue date. Pick a later date or clear it." },
        ],
        faqs: [
            { question: "What if the customer paid more than the total?", answer: "The receipt shows the difference as change given and a balance due of zero." },
            { question: "What if they paid only part?", answer: "The remaining amount appears as balance due on the receipt." },
            { question: "Is my data uploaded?", answer: "No. The document is built in your browser and downloads are created locally; nothing is sent to a server." },
        ],
        relatedHrefs: ["/simple-bill-generator", "/invoice-generator", "/credit-note-generator", "/expense-report"],
    },
    "/quote-generator": {
        toolName: "Quote Generator",
        pagePath: "/quote-generator",
        what: "Quote Generator prepares a priced estimate for a customer. It totals line items with discount, tax and shipping, states how long the prices are valid, and adds a line for the customer to accept.",
        steps: [
            "Enter the document number, dates and who the quote is for.",
            "Add the quoted items with quantity and unit price.",
            "Set the valid-until date, discount, tax and shipping.",
            "Check the totals and the live preview.",
            "Print / save as PDF, or download HTML or CSV.",
        ],
        errors: [
            { title: "Required field is empty", description: "The message names the field (for example the number, a party or a line description). Fill it in and the document updates." },
            { title: "Amount or quantity is not valid", description: "Use plain numbers such as 12.50 or 3; amounts allow 2 decimals, quantities up to 3, and neither can be negative." },
            { title: "Date order is wrong", description: "The second date (due, valid until or delivery) cannot be before the issue date. Pick a later date or clear it." },
        ],
        faqs: [
            { question: "Is a quote a request for payment?", answer: "No. The quote states it is an estimate; send an invoice once the customer accepts." },
            { question: "How do I save it as a PDF?", answer: "Click Print / Save as PDF and choose Save as PDF (or Microsoft Print to PDF) as the printer in your browser's print dialog." },
            { question: "Is my data uploaded?", answer: "No. The document is built in your browser and downloads are created locally; nothing is sent to a server." },
        ],
        relatedHrefs: ["/proforma-invoice", "/invoice-generator", "/purchase-order-generator", "/markup-calculator"],
    },
    "/purchase-order-generator": {
        toolName: "Purchase Order Generator",
        pagePath: "/purchase-order-generator",
        what: "Purchase Order Generator creates the order a buyer sends to a vendor. It lists the items, quantities and agreed prices, the delivery date and address, and totals the order with tax and shipping.",
        steps: [
            "Enter the document number, dates and the buyer, vendor and ship-to address.",
            "Add the items ordered with quantity and unit price.",
            "Add the vendor quote reference, tax and shipping.",
            "Check the totals and the live preview.",
            "Print / save as PDF, or download HTML or CSV.",
        ],
        errors: [
            { title: "Required field is empty", description: "The message names the field (for example the number, a party or a line description). Fill it in and the document updates." },
            { title: "Amount or quantity is not valid", description: "Use plain numbers such as 12.50 or 3; amounts allow 2 decimals, quantities up to 3, and neither can be negative." },
            { title: "Date order is wrong", description: "The second date (due, valid until or delivery) cannot be before the issue date. Pick a later date or clear it." },
        ],
        faqs: [
            { question: "Why include a PO number?", answer: "Vendors quote it on invoices and delivery notes so you can match them to the order." },
            { question: "How do I save it as a PDF?", answer: "Click Print / Save as PDF and choose Save as PDF (or Microsoft Print to PDF) as the printer in your browser's print dialog." },
            { question: "Is my data uploaded?", answer: "No. The document is built in your browser and downloads are created locally; nothing is sent to a server." },
        ],
        relatedHrefs: ["/quote-generator", "/packing-slip-generator", "/invoice-generator", "/proforma-invoice"],
    },
    "/proforma-invoice": {
        toolName: "Proforma Invoice",
        pagePath: "/proforma-invoice",
        what: "Proforma Invoice prepares a preliminary invoice that shows the buyer what they will be charged, for prepayment, customs or approval. It is clearly marked as not a tax invoice.",
        steps: [
            "Enter the document number, dates and the seller, buyer and optional ship-to.",
            "Add the goods or services with quantity and unit price.",
            "Set tax, discount, shipping and the valid-until date.",
            "Check the totals and the live preview.",
            "Print / save as PDF, or download HTML or CSV.",
        ],
        errors: [
            { title: "Required field is empty", description: "The message names the field (for example the number, a party or a line description). Fill it in and the document updates." },
            { title: "Amount or quantity is not valid", description: "Use plain numbers such as 12.50 or 3; amounts allow 2 decimals, quantities up to 3, and neither can be negative." },
            { title: "Date order is wrong", description: "The second date (due, valid until or delivery) cannot be before the issue date. Pick a later date or clear it." },
        ],
        faqs: [
            { question: "How is a proforma different from an invoice?", answer: "A proforma is an estimate sent before delivery; it is not a demand for payment or a tax invoice. Issue a final invoice afterwards." },
            { question: "How do I save it as a PDF?", answer: "Click Print / Save as PDF and choose Save as PDF (or Microsoft Print to PDF) as the printer in your browser's print dialog." },
            { question: "Is my data uploaded?", answer: "No. The document is built in your browser and downloads are created locally; nothing is sent to a server." },
        ],
        relatedHrefs: ["/invoice-generator", "/quote-generator", "/purchase-order-generator", "/packing-slip-generator"],
    },
    "/packing-slip-generator": {
        toolName: "Packing Slip Generator",
        pagePath: "/packing-slip-generator",
        what: "Packing Slip Generator lists what is in a shipment. Each line has an SKU, the quantity ordered and the quantity shipped, and it totals shipped and backordered items without showing any prices.",
        steps: [
            "Enter the slip number, ship date and order number.",
            "Fill in the shipped-from and ship-to addresses.",
            "Add each item with SKU, ordered and shipped quantity (blank shipped means all).",
            "Check the shipped and backordered totals in the preview.",
            "Print it for the box, or download HTML or CSV.",
        ],
        errors: [
            { title: "Shipped is more than ordered", description: "A line cannot ship more than was ordered. Lower the shipped quantity or raise the ordered one." },
            { title: "Quantity must be a whole number", description: "Packing slips count units, so use whole numbers such as 1, 2 or 10." },
            { title: "Required field is empty", description: "The message names the field (for example the number, a party or a line description). Fill it in and the document updates." },
        ],
        faqs: [
            { question: "Why are there no prices?", answer: "Packing slips go inside the parcel, often to someone other than the buyer, so they list contents only." },
            { question: "How are backorders shown?", answer: "Any ordered quantity not shipped is listed as backordered per line and in total." },
            { question: "Is my data uploaded?", answer: "No. The document is built in your browser and downloads are created locally; nothing is sent to a server." },
        ],
        relatedHrefs: ["/purchase-order-generator", "/proforma-invoice", "/invoice-generator", "/receipt-generator"],
    },
    "/credit-note-generator": {
        toolName: "Credit Note Generator",
        pagePath: "/credit-note-generator",
        what: "Credit Note Generator issues a credit that reduces what a customer owes on an earlier invoice. It references the original invoice, lists the credited items with tax, records the reason and states the total credit.",
        steps: [
            "Enter the document number, dates and who issues the credit and who receives it.",
            "Add the original invoice number and the credited items.",
            "Enter the reason for the credit and any tax rate.",
            "Check the totals and the live preview.",
            "Print / save as PDF, or download HTML or CSV.",
        ],
        errors: [
            { title: "Original invoice number is required", description: "A credit note must reference the invoice it adjusts. Enter that invoice's number." },
            { title: "Reason for credit is required", description: "Describe why the credit is issued, for example returned goods or an overcharge." },
            { title: "Amount or quantity is not valid", description: "Use plain numbers such as 12.50 or 3; amounts allow 2 decimals, quantities up to 3, and neither can be negative." },
        ],
        faqs: [
            { question: "Should amounts be negative?", answer: "No. Enter positive amounts; the document is labelled as a credit and states the total credited against the original invoice." },
            { question: "How do I save it as a PDF?", answer: "Click Print / Save as PDF and choose Save as PDF (or Microsoft Print to PDF) as the printer in your browser's print dialog." },
            { question: "Is my data uploaded?", answer: "No. The document is built in your browser and downloads are created locally; nothing is sent to a server." },
        ],
        relatedHrefs: ["/invoice-generator", "/receipt-generator", "/simple-bill-generator", "/proforma-invoice"],
    },
    "/timesheet-to-invoice": {
        toolName: "Timesheet To Invoice",
        pagePath: "/timesheet-to-invoice",
        what: "Timesheet To Invoice turns logged hours into a billable invoice. Paste rows from a spreadsheet or type them in, set a default hourly rate, and it totals hours and the amount due with optional tax and discount.",
        steps: [
            "Paste timesheet rows (date, task, hours, optional rate) and click Import rows, or type them in.",
            "Set a default hourly rate for rows without one.",
            "Enter the invoice number, dates and who it is from and to.",
            "Add tax or a discount if needed and check the totals.",
            "Print / save as PDF, or download HTML or CSV.",
        ],
        errors: [
            { title: "Rate is empty", description: "A row has no rate and no default rate is set. Enter a default hourly rate or a rate on that row." },
            { title: "Timesheet line needs 3 columns", description: "Each pasted line needs date, task and hours separated by commas or tabs." },
            { title: "Amount or quantity is not valid", description: "Use plain numbers such as 12.50 or 3; amounts allow 2 decimals, quantities up to 3, and neither can be negative." },
        ],
        faqs: [
            { question: "Can I enter hours as 1:30?", answer: "Yes. Hours accept decimals (1.5) or clock time (1:30), which both mean an hour and a half." },
            { question: "Can I paste from Excel or Google Sheets?", answer: "Yes. Copied cells are tab-separated and are read directly; a header row is skipped." },
            { question: "Is my data uploaded?", answer: "No. The document is built in your browser and downloads are created locally; nothing is sent to a server." },
        ],
        relatedHrefs: ["/time-card-calculator", "/invoice-generator", "/simple-bill-generator", "/expense-report"],
    },
    "/uppercase": {
        toolName: "Uppercase",
        pagePath: "/uppercase",
        what: "Uppercase converts the text you paste (hello world → HELLO WORLD) while keeping your spacing, punctuation and line breaks. It is Unicode aware, so accented letters, ß and non-Latin scripts convert correctly. Everything runs in your browser.",
        steps: [
            "Type or paste your text.",
            "Read the converted result as you type.",
            "Copy the result or download it as a .txt file.",
        ],
        errors: [
            { title: "Copy failed", description: "Your browser blocked clipboard access. Select the result and copy it manually." },
        ],
        faqs: [
            { question: "Does it work with accented and non-Latin letters?", answer: "Yes. It uses Unicode case mapping, so é, ß (to SS), Greek and Cyrillic letters all convert correctly." },
            { question: "Is my text uploaded?", answer: "No. The conversion runs entirely in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/case-converter", "/lowercase", "/title-case", "/sentence-case"],
    },
    "/lowercase": {
        toolName: "Lowercase",
        pagePath: "/lowercase",
        what: "Lowercase converts the text you paste (HELLO World → hello world) while keeping your spacing, punctuation and line breaks. It is Unicode aware, so accented letters, ß and non-Latin scripts convert correctly. Everything runs in your browser.",
        steps: [
            "Type or paste your text.",
            "Read the converted result as you type.",
            "Copy the result or download it as a .txt file.",
        ],
        errors: [
            { title: "Copy failed", description: "Your browser blocked clipboard access. Select the result and copy it manually." },
        ],
        faqs: [
            { question: "Does it work with accented and non-Latin letters?", answer: "Yes. It uses Unicode case mapping, so é, ß (to SS), Greek and Cyrillic letters all convert correctly." },
            { question: "Is my text uploaded?", answer: "No. The conversion runs entirely in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/case-converter", "/uppercase", "/title-case", "/sentence-case"],
    },
    "/title-case": {
        toolName: "Title Case",
        pagePath: "/title-case",
        what: "Title Case converts the text you paste (the lord of the rings → The Lord of the Rings) while keeping your spacing, punctuation and line breaks. It is Unicode aware, so accented letters, ß and non-Latin scripts convert correctly. Everything runs in your browser.",
        steps: [
            "Type or paste your text.",
            "Leave Keep acronyms ticked to preserve words like NASA or iPhone, or untick it to normalise them.",
            "Read the converted result as you type.",
            "Copy the result or download it as a .txt file.",
        ],
        errors: [
            { title: "Copy failed", description: "Your browser blocked clipboard access. Select the result and copy it manually." },
        ],
        faqs: [
            { question: "Does it work with accented and non-Latin letters?", answer: "Yes. It uses Unicode case mapping, so é, ß (to SS), Greek and Cyrillic letters all convert correctly." },
            { question: "Which words stay lowercase?", answer: "Short articles, conjunctions and prepositions such as a, an, the, and, of, on and to stay lowercase unless they are the first or last word or follow a colon." },
            { question: "Is my text uploaded?", answer: "No. The conversion runs entirely in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/case-converter", "/uppercase", "/lowercase", "/sentence-case"],
    },
    "/sentence-case": {
        toolName: "Sentence Case",
        pagePath: "/sentence-case",
        what: "Sentence Case converts the text you paste (HELLO THERE. HOW ARE YOU? → Hello there. How are you?) while keeping your spacing, punctuation and line breaks. It is Unicode aware, so accented letters, ß and non-Latin scripts convert correctly. Everything runs in your browser.",
        steps: [
            "Type or paste your text.",
            "Leave Keep acronyms ticked to preserve words like NASA or iPhone, or untick it to normalise them.",
            "Read the converted result as you type.",
            "Copy the result or download it as a .txt file.",
        ],
        errors: [
            { title: "Copy failed", description: "Your browser blocked clipboard access. Select the result and copy it manually." },
        ],
        faqs: [
            { question: "Does it work with accented and non-Latin letters?", answer: "Yes. It uses Unicode case mapping, so é, ß (to SS), Greek and Cyrillic letters all convert correctly." },
            { question: "How are sentences detected?", answer: "A new sentence starts at the beginning of the text, at each new line and after ., ! or ? followed by a space. The pronoun I is always capitalised." },
            { question: "Is my text uploaded?", answer: "No. The conversion runs entirely in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/case-converter", "/uppercase", "/lowercase", "/title-case"],
    },
    "/camel-case": {
        toolName: "Camel Case",
        pagePath: "/camel-case",
        what: "Camel Case turns phrases or existing identifiers into camel case (user first name → userFirstName). Words are split at spaces, punctuation, camelCase humps and acronym boundaries, and each line is converted separately so you can convert a whole list at once. Everything runs in your browser.",
        steps: [
            "Type or paste phrases or identifiers, one per line.",
            "Optionally tick Remove accents to get plain ASCII names.",
            "Read the converted result as you type.",
            "Copy the result or download it as a .txt file.",
        ],
        errors: [
            { title: "No letters or digits found", description: "The input only contains spaces or punctuation, so there are no words to join. Add some letters or numbers." },
            { title: "Copy failed", description: "Your browser blocked clipboard access. Select the result and copy it manually." },
        ],
        faqs: [
            { question: "How are acronyms handled?", answer: "An acronym is treated as one word, so XMLHttpRequest splits into XML, Http and Request before it is converted." },
            { question: "What happens to numbers?", answer: "Digits stay attached to the letters they touch, so utf8 stays one word; a capital letter after a digit starts a new word (item2Name → item2, Name)." },
            { question: "Is my text uploaded?", answer: "No. The conversion runs entirely in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/case-converter", "/pascal-case", "/snake-case", "/kebab-case"],
    },
    "/pascal-case": {
        toolName: "Pascal Case",
        pagePath: "/pascal-case",
        what: "Pascal Case turns phrases or existing identifiers into pascal case (user first name → UserFirstName). Words are split at spaces, punctuation, camelCase humps and acronym boundaries, and each line is converted separately so you can convert a whole list at once. Everything runs in your browser.",
        steps: [
            "Type or paste phrases or identifiers, one per line.",
            "Optionally tick Remove accents to get plain ASCII names.",
            "Read the converted result as you type.",
            "Copy the result or download it as a .txt file.",
        ],
        errors: [
            { title: "No letters or digits found", description: "The input only contains spaces or punctuation, so there are no words to join. Add some letters or numbers." },
            { title: "Copy failed", description: "Your browser blocked clipboard access. Select the result and copy it manually." },
        ],
        faqs: [
            { question: "How are acronyms handled?", answer: "An acronym is treated as one word, so XMLHttpRequest splits into XML, Http and Request before it is converted." },
            { question: "What happens to numbers?", answer: "Digits stay attached to the letters they touch, so utf8 stays one word; a capital letter after a digit starts a new word (item2Name → item2, Name)." },
            { question: "Is my text uploaded?", answer: "No. The conversion runs entirely in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/case-converter", "/camel-case", "/snake-case", "/kebab-case"],
    },
    "/snake-case": {
        toolName: "Snake Case",
        pagePath: "/snake-case",
        what: "Snake Case turns phrases or existing identifiers into snake case (userFirstName → user_first_name). Words are split at spaces, punctuation, camelCase humps and acronym boundaries, and each line is converted separately so you can convert a whole list at once. Everything runs in your browser.",
        steps: [
            "Type or paste phrases or identifiers, one per line.",
            "Optionally tick Remove accents to get plain ASCII names.",
            "Read the converted result as you type.",
            "Copy the result or download it as a .txt file.",
        ],
        errors: [
            { title: "No letters or digits found", description: "The input only contains spaces or punctuation, so there are no words to join. Add some letters or numbers." },
            { title: "Copy failed", description: "Your browser blocked clipboard access. Select the result and copy it manually." },
        ],
        faqs: [
            { question: "How are acronyms handled?", answer: "An acronym is treated as one word, so XMLHttpRequest splits into XML, Http and Request before it is converted." },
            { question: "What happens to numbers?", answer: "Digits stay attached to the letters they touch, so utf8 stays one word; a capital letter after a digit starts a new word (item2Name → item2, Name)." },
            { question: "Is my text uploaded?", answer: "No. The conversion runs entirely in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/case-converter", "/camel-case", "/pascal-case", "/kebab-case"],
    },
    "/kebab-case": {
        toolName: "Kebab Case",
        pagePath: "/kebab-case",
        what: "Kebab Case turns phrases or existing identifiers into kebab case (User First Name → user-first-name). Words are split at spaces, punctuation, camelCase humps and acronym boundaries, and each line is converted separately so you can convert a whole list at once. Everything runs in your browser.",
        steps: [
            "Type or paste phrases or identifiers, one per line.",
            "Optionally tick Remove accents to get plain ASCII names.",
            "Read the converted result as you type.",
            "Copy the result or download it as a .txt file.",
        ],
        errors: [
            { title: "No letters or digits found", description: "The input only contains spaces or punctuation, so there are no words to join. Add some letters or numbers." },
            { title: "Copy failed", description: "Your browser blocked clipboard access. Select the result and copy it manually." },
        ],
        faqs: [
            { question: "How are acronyms handled?", answer: "An acronym is treated as one word, so XMLHttpRequest splits into XML, Http and Request before it is converted." },
            { question: "What happens to numbers?", answer: "Digits stay attached to the letters they touch, so utf8 stays one word; a capital letter after a digit starts a new word (item2Name → item2, Name)." },
            { question: "Is my text uploaded?", answer: "No. The conversion runs entirely in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/case-converter", "/camel-case", "/pascal-case", "/snake-case"],
    },
    "/constant-case": {
        toolName: "Constant Case",
        pagePath: "/constant-case",
        what: "Constant Case turns phrases or existing identifiers into constant case (maxRetryCount → MAX_RETRY_COUNT). Words are split at spaces, punctuation, camelCase humps and acronym boundaries, and each line is converted separately so you can convert a whole list at once. Everything runs in your browser.",
        steps: [
            "Type or paste phrases or identifiers, one per line.",
            "Optionally tick Remove accents to get plain ASCII names.",
            "Read the converted result as you type.",
            "Copy the result or download it as a .txt file.",
        ],
        errors: [
            { title: "No letters or digits found", description: "The input only contains spaces or punctuation, so there are no words to join. Add some letters or numbers." },
            { title: "Copy failed", description: "Your browser blocked clipboard access. Select the result and copy it manually." },
        ],
        faqs: [
            { question: "How are acronyms handled?", answer: "An acronym is treated as one word, so XMLHttpRequest splits into XML, Http and Request before it is converted." },
            { question: "What happens to numbers?", answer: "Digits stay attached to the letters they touch, so utf8 stays one word; a capital letter after a digit starts a new word (item2Name → item2, Name)." },
            { question: "Is my text uploaded?", answer: "No. The conversion runs entirely in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/case-converter", "/camel-case", "/pascal-case", "/snake-case"],
    },
    "/dot-case": {
        toolName: "Dot Case",
        pagePath: "/dot-case",
        what: "Dot Case turns phrases or existing identifiers into dot case (appSettingsTheme → app.settings.theme). Words are split at spaces, punctuation, camelCase humps and acronym boundaries, and each line is converted separately so you can convert a whole list at once. Everything runs in your browser.",
        steps: [
            "Type or paste phrases or identifiers, one per line.",
            "Optionally tick Remove accents to get plain ASCII names.",
            "Read the converted result as you type.",
            "Copy the result or download it as a .txt file.",
        ],
        errors: [
            { title: "No letters or digits found", description: "The input only contains spaces or punctuation, so there are no words to join. Add some letters or numbers." },
            { title: "Copy failed", description: "Your browser blocked clipboard access. Select the result and copy it manually." },
        ],
        faqs: [
            { question: "How are acronyms handled?", answer: "An acronym is treated as one word, so XMLHttpRequest splits into XML, Http and Request before it is converted." },
            { question: "What happens to numbers?", answer: "Digits stay attached to the letters they touch, so utf8 stays one word; a capital letter after a digit starts a new word (item2Name → item2, Name)." },
            { question: "Is my text uploaded?", answer: "No. The conversion runs entirely in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/case-converter", "/camel-case", "/pascal-case", "/snake-case"],
    },
    "/path-case": {
        toolName: "Path Case",
        pagePath: "/path-case",
        what: "Path Case turns phrases or existing identifiers into path case (User Profile Settings → user/profile/settings). Words are split at spaces, punctuation, camelCase humps and acronym boundaries, and each line is converted separately so you can convert a whole list at once. Everything runs in your browser.",
        steps: [
            "Type or paste phrases or identifiers, one per line.",
            "Optionally tick Remove accents to get plain ASCII names.",
            "Read the converted result as you type.",
            "Copy the result or download it as a .txt file.",
        ],
        errors: [
            { title: "No letters or digits found", description: "The input only contains spaces or punctuation, so there are no words to join. Add some letters or numbers." },
            { title: "Copy failed", description: "Your browser blocked clipboard access. Select the result and copy it manually." },
        ],
        faqs: [
            { question: "How are acronyms handled?", answer: "An acronym is treated as one word, so XMLHttpRequest splits into XML, Http and Request before it is converted." },
            { question: "What happens to numbers?", answer: "Digits stay attached to the letters they touch, so utf8 stays one word; a capital letter after a digit starts a new word (item2Name → item2, Name)." },
            { question: "Is my text uploaded?", answer: "No. The conversion runs entirely in your browser and nothing is sent to a server." },
        ],
        relatedHrefs: ["/case-converter", "/camel-case", "/pascal-case", "/snake-case"],
    },
    "/sort-lines": {
        toolName: "Sort Lines",
        pagePath: "/sort-lines",
        what: "Sort Lines reorders every line of your text. Choose alphabetical, natural (item2 before item10), numeric or length order, flip the direction, and decide whether case matters.",
        steps: [
            "Paste your list into the input box.",
            "Pick how to sort: alphabetical, natural, numeric or length.",
            "Tick Reverse order or Case sensitive if needed.",
            "Copy or download the sorted lines.",
        ],
        errors: [
            { title: "Nothing in the output", description: "Paste or type text into the input box; the output updates as you type." },
            { title: "Numbers sort as text", description: "Use Natural or Numeric mode so 10 sorts after 2." },
        ],
        faqs: [
            { question: "Where do lines without a number go in numeric mode?", answer: "They are placed after all numbered lines, in alphabetical order." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/remove-duplicate-lines", "/remove-empty-lines", "/trim-whitespace", "/find-and-replace"],
    },
    "/shuffle-lines": {
        toolName: "Shuffle Lines",
        pagePath: "/shuffle-lines",
        what: "Shuffle Lines puts your lines in a random order using a Fisher-Yates shuffle, so every order is equally likely. Click Shuffle again for a new order.",
        steps: [
            "Paste your lines into the input box.",
            "Choose whether to drop empty lines.",
            "Click Shuffle again until you like the order.",
            "Copy or download the result.",
        ],
        errors: [
            { title: "Nothing in the output", description: "Paste or type text into the input box; the output updates as you type." },
        ],
        faqs: [
            { question: "Is the shuffle fair?", answer: "Yes. It uses the Fisher-Yates algorithm, which gives every ordering the same chance." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/sort-lines", "/remove-duplicate-lines", "/remove-empty-lines", "/trim-whitespace"],
    },
    "/reverse-lines": {
        toolName: "Reverse Lines",
        pagePath: "/reverse-lines",
        what: "Reverse Lines turns your text upside down line by line. You can also mirror the characters inside each line; emoji stay intact.",
        steps: [
            "Paste your text.",
            "Optionally tick Also reverse characters in each line.",
            "Copy or download the reversed text.",
        ],
        errors: [
            { title: "Nothing in the output", description: "Paste or type text into the input box; the output updates as you type." },
        ],
        faqs: [
            { question: "Does it break emoji when reversing characters?", answer: "No. Characters are reversed by code point, so emoji are kept whole." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/sort-lines", "/remove-duplicate-lines", "/remove-empty-lines", "/trim-whitespace"],
    },
    "/remove-duplicate-lines": {
        toolName: "Remove Duplicate Lines",
        pagePath: "/remove-duplicate-lines",
        what: "Remove Duplicate Lines keeps one copy of each line and tells you how many were removed. Matching can ignore case and surrounding spaces, and you can keep the first or last occurrence.",
        steps: [
            "Paste your list.",
            "Choose whether to keep the first or last occurrence.",
            "Set Case sensitive and whitespace options.",
            "Copy or download the unique lines.",
        ],
        errors: [
            { title: "Nothing in the output", description: "Paste or type text into the input box; the output updates as you type." },
            { title: "Near-duplicates still shown", description: "Turn off Case sensitive or turn on Ignore leading and trailing spaces." },
        ],
        faqs: [
            { question: "Does it keep the original order?", answer: "Yes. Unique lines stay in the order they first (or last) appeared." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/sort-lines", "/remove-empty-lines", "/trim-whitespace", "/find-and-replace"],
    },
    "/remove-empty-lines": {
        toolName: "Remove Empty Lines",
        pagePath: "/remove-empty-lines",
        what: "Remove Empty Lines deletes blank lines, including lines that contain only spaces or tabs. You can instead keep single blank lines between paragraphs.",
        steps: [
            "Paste your text.",
            "Choose whether whitespace-only lines count as empty.",
            "Optionally keep single blank lines between paragraphs.",
            "Copy or download the result.",
        ],
        errors: [
            { title: "Nothing in the output", description: "Paste or type text into the input box; the output updates as you type." },
        ],
        faqs: [
            { question: "Can I keep paragraph breaks?", answer: "Yes. Tick Keep single blank lines between paragraphs to collapse runs of blank lines into one." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/sort-lines", "/remove-duplicate-lines", "/trim-whitespace", "/find-and-replace"],
    },
    "/trim-whitespace": {
        toolName: "Trim Whitespace",
        pagePath: "/trim-whitespace",
        what: "Trim Whitespace strips spaces and tabs from the start, the end or both ends of every line, and can drop blank lines at the top and bottom of the text.",
        steps: [
            "Paste your text.",
            "Choose to trim both ends, the start or the end.",
            "Copy or download the trimmed text.",
        ],
        errors: [
            { title: "Nothing in the output", description: "Paste or type text into the input box; the output updates as you type." },
            { title: "Spaces inside lines remain", description: "Trimming only touches line ends; use Remove Extra Spaces to collapse inner spaces." },
        ],
        faqs: [
            { question: "Does it remove spaces between words?", answer: "No, only at line starts and ends. Use Remove Extra Spaces for double spaces." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/remove-extra-spaces", "/remove-empty-lines", "/sort-lines", "/find-and-replace"],
    },
    "/remove-extra-spaces": {
        toolName: "Remove Extra Spaces",
        pagePath: "/remove-extra-spaces",
        what: "Remove Extra Spaces replaces runs of spaces with a single space line by line, so paragraphs and line breaks stay. It can also convert tabs and non-breaking spaces and fix spaces before punctuation.",
        steps: [
            "Paste your text.",
            "Choose whether to convert tabs and trim each line.",
            "Optionally remove spaces before punctuation.",
            "Copy or download the cleaned text.",
        ],
        errors: [
            { title: "Nothing in the output", description: "Paste or type text into the input box; the output updates as you type." },
        ],
        faqs: [
            { question: "Are line breaks kept?", answer: "Yes. Only spaces within each line are collapsed." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/trim-whitespace", "/remove-empty-lines", "/find-and-replace", "/word-counter"],
    },
    "/line-numbers": {
        toolName: "Line Numbers",
        pagePath: "/line-numbers",
        what: "Line Numbers prefixes each line with a number. Set the starting number and step, pick a separator, pad numbers to equal width and optionally skip empty lines.",
        steps: [
            "Paste your text.",
            "Set Start at and Step.",
            "Choose a separator and padding.",
            "Copy or download the numbered text.",
        ],
        errors: [
            { title: "Start must be a whole number", description: "Enter an integer such as 1 or 0 in Start at." },
            { title: "Step must be a non-zero whole number", description: "Enter an integer such as 1, 2 or -1 in Step." },
        ],
        faqs: [
            { question: "Can I count down?", answer: "Yes. Use a negative step such as -1." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/add-prefix-suffix", "/line-counter", "/sort-lines", "/remove-empty-lines"],
    },
    "/add-prefix-suffix": {
        toolName: "Add Prefix Suffix",
        pagePath: "/add-prefix-suffix",
        what: "Add Prefix Suffix wraps every line with the text you choose, for example to quote list items, add trailing commas for code, or turn lines into bullets.",
        steps: [
            "Paste your lines.",
            "Type a prefix, a suffix or both.",
            "Choose whether to skip empty lines.",
            "Copy or download the result.",
        ],
        errors: [
            { title: "Nothing in the output", description: "Paste or type text into the input box; the output updates as you type." },
        ],
        faqs: [
            { question: "How do I make a quoted, comma-separated list?", answer: "Use ' as the prefix and ', as the suffix." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/line-numbers", "/sort-lines", "/remove-duplicate-lines", "/find-and-replace"],
    },
    "/character-counter": {
        toolName: "Character Counter",
        pagePath: "/character-counter",
        what: "Character Counter counts characters as you type, with and without spaces, and breaks down letters, digits, spaces and punctuation. Set a limit to see how many characters are left.",
        steps: [
            "Paste or type your text.",
            "Optionally enter a character limit.",
            "Read the counts, then copy or download them.",
        ],
        errors: [
            { title: "Character limit must be a positive whole number", description: "Enter a value such as 280, or leave the field empty." },
        ],
        faqs: [
            { question: "Do emoji count as one character?", answer: "Yes. Each visible character, including emoji, counts once; the UTF-8 byte size is shown separately." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/word-counter", "/sentence-counter", "/paragraph-counter", "/line-counter"],
    },
    "/sentence-counter": {
        toolName: "Sentence Counter",
        pagePath: "/sentence-counter",
        what: "Sentence Counter splits text into sentences while ignoring common abbreviations and decimals, then reports average, longest and shortest sentence length plus question and exclamation counts.",
        steps: [
            "Paste your text.",
            "Read the sentence count and length stats.",
            "Copy or download the results.",
        ],
        errors: [
            { title: "Count looks too high", description: "Unusual abbreviations followed by a period may be treated as sentence ends." },
        ],
        faqs: [
            { question: "Does Dr. or 3.5 end a sentence?", answer: "No. Common abbreviations and decimal numbers are ignored." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/word-counter", "/character-counter", "/paragraph-counter", "/line-counter"],
    },
    "/paragraph-counter": {
        toolName: "Paragraph Counter",
        pagePath: "/paragraph-counter",
        what: "Paragraph Counter counts paragraphs separated by blank lines, or by every line break if you choose, and shows words per paragraph.",
        steps: [
            "Paste your text.",
            "Choose whether each line break starts a new paragraph.",
            "Read the stats, then copy or download them.",
        ],
        errors: [
            { title: "Everything counts as one paragraph", description: "Separate paragraphs with a blank line, or tick Count every line break as a new paragraph." },
        ],
        faqs: [
            { question: "What separates paragraphs?", answer: "By default a blank line; optionally every line break." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/word-counter", "/character-counter", "/sentence-counter", "/line-counter"],
    },
    "/line-counter": {
        toolName: "Line Counter",
        pagePath: "/line-counter",
        what: "Line Counter counts every line in your text, splits them into empty and non-empty, counts unique lines and reports the longest and average line length.",
        steps: [
            "Paste your text.",
            "Read the line counts.",
            "Copy or download the results.",
        ],
        errors: [
            { title: "Nothing in the output", description: "Paste or type text into the input box; the output updates as you type." },
        ],
        faqs: [
            { question: "Does it handle Windows line endings?", answer: "Yes. CRLF, LF and CR endings are all counted correctly." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/word-counter", "/character-counter", "/sentence-counter", "/paragraph-counter"],
    },
    "/reading-time-calculator": {
        toolName: "Reading Time Calculator",
        pagePath: "/reading-time-calculator",
        what: "Reading Time Calculator estimates silent reading time and speaking time from the word count. Adjust both speeds to match your audience.",
        steps: [
            "Paste your text.",
            "Adjust reading and speaking speeds if needed.",
            "Read the estimates, then copy or download them.",
        ],
        errors: [
            { title: "Reading speed must be a positive number", description: "Enter a words-per-minute value above zero, such as 238." },
        ],
        faqs: [
            { question: "What speed is used by default?", answer: "238 words per minute for silent reading and 150 for speaking, typical adult averages." },
            { question: "Is my text uploaded anywhere?", answer: "No. Everything runs in your browser; the text never leaves your device." },
        ],
        relatedHrefs: ["/word-counter", "/character-counter", "/sentence-counter", "/paragraph-counter"],
    },
    "/discount-calculator": {
        toolName: "Discount Calculator",
        pagePath: "/discount-calculator",
        what: "Work out the sale price, how much you save and the final price after tax.",
        steps: [
          "Enter the original price.",
          "Enter the discount percentage.",
          "Optionally add a sales tax rate.",
          "Read the savings, sale price and final price."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "The saving is the price times the discount percentage. Tax, if given, is applied to the discounted price." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/vat-sales-tax-calculator","/profit-margin-calculator"],
    },
    "/cagr-calculator": {
        toolName: "CAGR Calculator",
        pagePath: "/cagr-calculator",
        what: "Calculate the compound annual growth rate between a beginning and ending value.",
        steps: [
          "Enter the beginning value.",
          "Enter the ending value.",
          "Enter the number of years.",
          "Read the CAGR and total growth."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "CAGR is (ending value ÷ beginning value)^(1 ÷ years) − 1, the steady yearly rate that turns the start value into the end value." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/compound-interest-calculator","/roi-calculator"],
    },
    "/ctr-calculator": {
        toolName: "CTR Calculator",
        pagePath: "/ctr-calculator",
        what: "Calculate click-through rate from clicks and impressions.",
        steps: [
          "Enter the number of clicks.",
          "Enter the number of impressions.",
          "Read the click-through rate."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "CTR is clicks divided by impressions, shown as a percentage." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/cpc-calculator","/cpm-calculator"],
    },
    "/cpm-calculator": {
        toolName: "CPM Calculator",
        pagePath: "/cpm-calculator",
        what: "Calculate the cost per thousand impressions of an ad campaign.",
        steps: [
          "Enter the campaign cost.",
          "Enter the number of impressions.",
          "Read the CPM."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "CPM is the cost divided by impressions, multiplied by 1,000." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/cpc-calculator","/ctr-calculator"],
    },
    "/cpc-calculator": {
        toolName: "CPC Calculator",
        pagePath: "/cpc-calculator",
        what: "Calculate the cost per click of an ad campaign.",
        steps: [
          "Enter the campaign cost.",
          "Enter the number of clicks.",
          "Read the cost per click."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "CPC is the total cost divided by the number of clicks." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/cpm-calculator","/ctr-calculator"],
    },
    "/conversion-rate-calculator": {
        toolName: "Conversion Rate Calculator",
        pagePath: "/conversion-rate-calculator",
        what: "Calculate the conversion rate, and revenue per visitor and per conversion.",
        steps: [
          "Enter the number of visitors.",
          "Enter the number of conversions.",
          "Optionally enter the revenue.",
          "Read the conversion rate."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "The conversion rate is conversions divided by visitors, shown as a percentage." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/ctr-calculator","/roas-calculator"],
    },
    "/compound-interest-calculator": {
        toolName: "Compound Interest Calculator",
        pagePath: "/compound-interest-calculator",
        what: "Project the future value of savings with compound interest and monthly contributions.",
        steps: [
          "Enter the initial deposit.",
          "Enter the annual interest rate and number of years.",
          "Choose how often interest compounds.",
          "Optionally add a monthly contribution.",
          "Read the future value and interest earned."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "Each period the balance grows by the annual rate divided by the number of compounding periods, then the contribution for that period is added." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/simple-interest-calculator","/cagr-calculator"],
    },
    "/commission-calculator": {
        toolName: "Commission Calculator",
        pagePath: "/commission-calculator",
        what: "Calculate sales commission and total pay with an optional base salary.",
        steps: [
          "Enter the sales amount.",
          "Enter the commission rate.",
          "Optionally add base pay.",
          "Read the commission and total pay."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "Commission is the sales amount times the commission rate. Total pay adds any base pay." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/salary-converter","/profit-margin-calculator"],
    },
    "/break-even-calculator": {
        toolName: "Break-Even Calculator",
        pagePath: "/break-even-calculator",
        what: "Find how many units you must sell to cover fixed costs.",
        steps: [
          "Enter fixed costs.",
          "Enter the price per unit.",
          "Enter the variable cost per unit.",
          "Read the break-even units and revenue."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "Break-even units are fixed costs divided by the contribution margin (price minus variable cost), rounded up to a whole unit." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/profit-margin-calculator","/payback-period-calculator"],
    },
    "/loan-calculator": {
        toolName: "Loan Calculator",
        pagePath: "/loan-calculator",
        what: "Calculate the monthly payment, total paid and total interest of a loan.",
        steps: [
          "Enter the loan amount.",
          "Enter the annual interest rate.",
          "Enter the loan term in years.",
          "Read the monthly payment and total interest."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "The monthly payment uses the standard amortization formula with the annual rate divided by 12." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/mortgage-calculator","/emi-calculator"],
    },
    "/inflation-calculator": {
        toolName: "Inflation Calculator",
        pagePath: "/inflation-calculator",
        what: "See how inflation changes prices and purchasing power over time.",
        steps: [
          "Enter an amount.",
          "Enter the expected annual inflation rate.",
          "Enter the number of years.",
          "Read the future cost and purchasing power."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "Prices grow by (1 + rate)^years. Purchasing power is the amount divided by that same factor." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/compound-interest-calculator","/savings-goal-calculator"],
    },
    "/meeting-cost-calculator": {
        toolName: "Meeting Cost Calculator",
        pagePath: "/meeting-cost-calculator",
        what: "Estimate what a meeting costs from attendees, hourly cost and duration.",
        steps: [
          "Enter the number of attendees.",
          "Enter the average hourly cost per person.",
          "Enter the meeting length in minutes.",
          "Optionally enter how often it repeats each week."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "Cost is attendees × hourly cost × hours. A weekly repeat count gives a 52-week yearly cost." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/salary-converter","/freelance-rate-calculator"],
    },
    "/freelance-rate-calculator": {
        toolName: "Freelance Rate Calculator",
        pagePath: "/freelance-rate-calculator",
        what: "Work out the hourly and day rate you need to reach a target income.",
        steps: [
          "Enter your target take-home income.",
          "Add yearly business expenses and your tax rate.",
          "Enter billable hours per week and working weeks per year.",
          "Read the hourly and day rate."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "Revenue needed is income ÷ (1 − tax rate) plus expenses. Divide that by billable hours per year for the hourly rate." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/salary-converter","/meeting-cost-calculator"],
    },
    "/eoq-calculator": {
        toolName: "EOQ Calculator",
        pagePath: "/eoq-calculator",
        what: "Calculate the economic order quantity that minimises ordering and holding costs.",
        steps: [
          "Enter annual demand in units.",
          "Enter the cost of placing one order.",
          "Enter the yearly holding cost per unit.",
          "Read the EOQ and orders per year."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "EOQ is the square root of (2 × annual demand × cost per order ÷ holding cost per unit)." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/break-even-calculator","/profit-margin-calculator"],
    },
    "/depreciation-calculator": {
        toolName: "Depreciation Calculator",
        pagePath: "/depreciation-calculator",
        what: "Build a straight-line or double-declining balance depreciation schedule.",
        steps: [
          "Enter the asset cost and salvage value.",
          "Enter the useful life in years.",
          "Choose a method.",
          "Read the yearly depreciation and book value."
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is it calculated?", answer: "Straight line spreads (cost − salvage) evenly. Double-declining applies twice the straight-line rate to the remaining book value, never going below salvage." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/payback-period-calculator","/npv-irr-calculator"],
    },
    "/tip-calculator": {
        toolName: "Tip Calculator",
        pagePath: "/tip-calculator",
        what: "Enter a bill amount, a tip percentage and how many people are paying to see the tip, the total and what each person owes.",
        steps: [
            "Enter the bill amount.",
            "Set the tip percentage.",
            "Enter how many people are splitting the bill.",
            "Read the tip, total and per-person amounts.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is the tip calculated?", answer: "The tip is the bill multiplied by the tip percentage. The total is the bill plus the tip, and both are divided evenly by the number of people." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/split-bill-calculator", "/markup-calculator"],
    },
    "/simple-interest-calculator": {
        toolName: "Simple Interest Calculator",
        pagePath: "/simple-interest-calculator",
        what: "Calculate simple interest on a principal at an annual rate over a number of years, along with the total amount due and the interest per year.",
        steps: [
            "Enter the principal.",
            "Enter the annual interest rate.",
            "Enter the time in years (decimals allowed).",
            "Read the interest and total amount.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What is the simple interest formula?", answer: "Interest = Principal × Rate × Time ÷ 100. Unlike compound interest, interest is never added back to the principal." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/emi-calculator", "/rule-of-72"],
    },
    "/savings-goal-calculator": {
        toolName: "Savings Goal Calculator",
        pagePath: "/savings-goal-calculator",
        what: "Enter a savings goal, what you have saved already, an expected annual return and how many months you have, and see the monthly deposit that reaches the goal.",
        steps: [
            "Enter your goal amount.",
            "Enter your current savings.",
            "Enter an expected annual return (0 for none).",
            "Enter how many months until you need the money.",
            "Read the monthly deposit needed.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is interest handled?", answer: "Returns compound monthly and deposits are made at the end of each month. With a 0% return the goal is simply divided across the months." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/sip-calculator", "/net-worth-calculator"],
    },
    "/salary-converter": {
        toolName: "Salary Converter",
        pagePath: "/salary-converter",
        what: "Enter a pay amount and its period to see the equivalent hourly, daily, weekly, bi-weekly, monthly and annual pay, based on your hours, days and weeks worked.",
        steps: [
            "Enter your pay amount.",
            "Choose the period it is paid in.",
            "Adjust hours per week, days per week and weeks per year.",
            "Read the pay for every period.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "Is this before or after tax?", answer: "The converter works with whatever amount you enter, so it gives gross pay for gross input and net pay for net input. It does not apply taxes." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/tip-calculator", "/savings-goal-calculator"],
    },
    "/rule-of-72": {
        toolName: "Rule of 72 Calculator",
        pagePath: "/rule-of-72",
        what: "Enter an annual rate of return to see how long money takes to double using the Rule of 72, compared with the exact compound-interest answer.",
        steps: [
            "Enter the annual rate of return.",
            "Read the Rule of 72 estimate.",
            "Compare it with the exact years and the Rule of 114 for tripling.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How accurate is the Rule of 72?", answer: "It is a mental shortcut. It is closest to the exact answer for rates around 6% to 10%; the exact value uses ln(2) ÷ ln(1 + rate)." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/simple-interest-calculator", "/sip-calculator"],
    },
    "/roi-calculator": {
        toolName: "ROI Calculator",
        pagePath: "/roi-calculator",
        what: "Compare what you put into an investment with what you got back to see the net gain, the ROI percentage and, with a time period, the annualized ROI.",
        steps: [
            "Enter the amount invested.",
            "Enter the final value or amount returned.",
            "Optionally enter how many years it was held.",
            "Read the ROI and annualized ROI.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What is annualized ROI?", answer: "It is the yearly compound rate that turns the amount invested into the amount returned over the period: (returned ÷ invested)^(1 ÷ years) − 1." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/roas-calculator", "/payback-period-calculator"],
    },
    "/roas-calculator": {
        toolName: "ROAS Calculator",
        pagePath: "/roas-calculator",
        what: "Enter ad spend and the revenue it generated to get ROAS as a ratio and percentage. Add your profit margin to see break-even ROAS and profit after ad spend.",
        steps: [
            "Enter what you spent on ads.",
            "Enter the revenue those ads brought in.",
            "Optionally enter your profit margin.",
            "Read the ROAS and break-even ROAS.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What is a good ROAS?", answer: "Any ROAS above your break-even ROAS (100 ÷ profit margin %) makes money after ad costs. At a 40% margin, break-even is 2.5x." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/roi-calculator", "/profit-margin-calculator"],
    },
    "/profit-margin-calculator": {
        toolName: "Profit Margin Calculator",
        pagePath: "/profit-margin-calculator",
        what: "Enter cost and revenue to see the profit, the profit margin as a share of revenue, and the markup as a share of cost.",
        steps: [
            "Enter the cost.",
            "Enter the revenue or selling price.",
            "Read the profit, margin and markup.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What is the difference between margin and markup?", answer: "Margin is profit divided by revenue; markup is profit divided by cost. A 25% markup equals a 20% margin." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/markup-calculator", "/revenue-calculator"],
    },
    "/payback-period-calculator": {
        toolName: "Payback Period Calculator",
        pagePath: "/payback-period-calculator",
        what: "Enter an initial investment and the cash it returns each year to see how many years it takes to recover the cost, plus the discounted payback period when you add a discount rate.",
        steps: [
            "Enter the initial investment.",
            "Enter the expected annual cash inflow.",
            "Optionally enter a discount rate.",
            "Read the payback and discounted payback periods.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What does 'Never' mean for discounted payback?", answer: "At that discount rate the present value of the inflows never adds up to the investment, so the project does not pay back in present-value terms." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/npv-irr-calculator", "/roi-calculator"],
    },
    "/npv-irr-calculator": {
        toolName: "NPV and IRR Calculator",
        pagePath: "/npv-irr-calculator",
        what: "List cash flows starting with the initial investment at period 0 and enter a discount rate to get the net present value and the internal rate of return.",
        steps: [
            "Enter the discount rate.",
            "List cash flows, starting with the initial investment as a negative number.",
            "Read the NPV and IRR.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "When is IRR not defined?", answer: "IRR needs at least one negative and one positive cash flow. Without a sign change there is no rate where NPV is zero." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/payback-period-calculator", "/roi-calculator"],
    },
    "/net-worth-calculator": {
        toolName: "Net Worth Calculator",
        pagePath: "/net-worth-calculator",
        what: "List what you own and what you owe, one item per line, to see total assets, total liabilities, net worth and your debt-to-asset ratio.",
        steps: [
            "List your assets with their values.",
            "List your liabilities with their balances.",
            "Read your net worth and debt-to-asset ratio.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "Is my financial data saved or sent anywhere?", answer: "No. The lists stay in this tab and are not stored or uploaded." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/savings-goal-calculator", "/mortgage-calculator"],
    },
    "/mortgage-calculator": {
        toolName: "Mortgage Calculator",
        pagePath: "/mortgage-calculator",
        what: "Enter the home price, down payment, interest rate and term to estimate the monthly principal and interest, the full monthly payment with tax and insurance, and total interest.",
        steps: [
            "Enter the home price and down payment.",
            "Enter the interest rate and loan term.",
            "Optionally add annual property tax and insurance.",
            "Read the monthly payment and total interest.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "Does this include PMI or HOA fees?", answer: "No. It covers principal, interest, property tax and home insurance. Add other monthly costs separately." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/emi-calculator", "/net-worth-calculator"],
    },
    "/emi-calculator": {
        toolName: "EMI Calculator",
        pagePath: "/emi-calculator",
        what: "Enter a loan amount, annual interest rate and tenure in months to calculate the equated monthly instalment, the total interest and the total amount repaid.",
        steps: [
            "Enter the loan amount.",
            "Enter the annual interest rate.",
            "Enter the tenure in months.",
            "Read the EMI and totals.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What is an EMI?", answer: "An equated monthly instalment is the fixed monthly payment that repays a loan and its interest over the tenure." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/mortgage-calculator", "/simple-interest-calculator"],
    },
    "/sip-calculator": {
        toolName: "SIP Calculator",
        pagePath: "/sip-calculator",
        what: "Enter a monthly investment, an expected annual return and a time period to estimate the amount invested, the returns and the future value of a SIP.",
        steps: [
            "Enter the monthly investment.",
            "Enter the expected annual return.",
            "Enter how many years you will invest.",
            "Read the future value.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "Are SIP returns guaranteed?", answer: "No. The calculator assumes a constant return; real market returns vary from year to year." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/savings-goal-calculator", "/rule-of-72"],
    },
    "/vat-sales-tax-calculator": {
        toolName: "VAT and Sales Tax Calculator",
        pagePath: "/vat-sales-tax-calculator",
        what: "Add VAT or sales tax to a price before tax, or extract the tax from a price that already includes it, and see the net, tax and gross amounts.",
        steps: [
            "Choose whether to add or remove tax.",
            "Enter the amount.",
            "Enter the tax rate.",
            "Read the net, tax and gross amounts.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "Why can't I just subtract the rate to remove tax?", answer: "Tax is charged on the net price, so the net amount is gross ÷ (1 + rate). Subtracting 20% from a gross of 120 gives 96, not the correct 100." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/markup-calculator", "/profit-margin-calculator"],
    },
    "/saas-metrics-calculator": {
        toolName: "SaaS Metrics Calculator",
        pagePath: "/saas-metrics-calculator",
        what: "Enter monthly recurring revenue, customer counts, churn, acquisition cost and gross margin to get the core SaaS unit economics in one place.",
        steps: [
            "Enter MRR and customers at the start of the month.",
            "Enter how many customers churned.",
            "Enter CAC and gross margin.",
            "Read ARR, churn, LTV, LTV:CAC and CAC payback.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "How is LTV calculated?", answer: "LTV = ARPU × gross margin ÷ monthly churn rate. It is undefined when churn is zero." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/revenue-calculator", "/roi-calculator"],
    },
    "/revenue-calculator": {
        toolName: "Revenue Calculator",
        pagePath: "/revenue-calculator",
        what: "Enter a unit price and units sold to see gross revenue, and add a discount and unit cost to see net revenue, gross profit and gross margin.",
        steps: [
            "Enter the price per unit.",
            "Enter the number of units sold.",
            "Optionally add an average discount and cost per unit.",
            "Read revenue, profit and margin.",
        ],
        errors: [
            { title: "Check your input", description: "Fields accept plain numbers; commas and currency symbols are ignored. The message under the form names the field to fix." },
        ],
        faqs: [
            { question: "What is the difference between gross and net revenue here?", answer: "Gross revenue is price × units. Net revenue subtracts discounts. Gross profit then subtracts the cost of the units sold." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/profit-margin-calculator", "/saas-metrics-calculator"],
    },
    "/social-image-size-guide": {
        toolName: "Social Image Size Guide",
        pagePath: "/social-image-size-guide",
        what: "Social Image Size Guide lists the recommended image sizes and aspect ratios for posts, stories, covers, banners, thumbnails and profile pictures on Instagram, Facebook, X, LinkedIn, YouTube, Pinterest, TikTok and Threads. Enter your image's width and height, or drop an image, to see which placements it already fits, which need a larger image, and the exact crop for the rest. Only the image's size is read, in your browser.",
        steps: [
            "Pick a platform or search for a placement such as story, banner or 1080x1920.",
            "Read the recommended size and aspect ratio in the table.",
            "Type your image size, for example 1080x1350, or drop an image to read its size.",
            "Check each placement: Ready, Too small, or Crop needed with the crop size.",
        ],
        errors: [
            { title: "That is not a size", description: "Enter width and height in whole pixels, separated by x, ×, a comma or a space, for example 1080x1350." },
            { title: "Could not read the image", description: "The file is not an image the browser can open. Use a PNG, JPEG, WebP, GIF or AVIF file." },
            { title: "Too small", description: "The aspect ratio matches but the image has fewer pixels than recommended, so the platform will scale it up and it may look soft." },
        ],
        faqs: [
            { question: "What does Crop needed mean?", answer: "Your image has a different aspect ratio. The tool shows the largest centred crop with the right ratio; after cropping, resize it to the recommended size." },
            { question: "How close does the aspect ratio have to be?", answer: "Within 2%, so sizes such as 1200 × 630 and 1200 × 627 count as the same shape." },
            { question: "Is my image uploaded?", answer: "No. Only its width and height are read, in this tab." },
            { question: "Do these sizes change?", answer: "Platforms update them from time to time. These are the commonly recommended sizes; check the platform's help pages for anything critical." },
        ],
        relatedHrefs: ["/social-image-resizer", "/image-resizer", "/aspect-ratio-calculator"],
    },

    "/headline-analyzer": {
        toolName: "Headline Analyzer",
        pagePath: "/headline-analyzer",
        what: "Score a headline from 0 to 100 based on word count, character length, value words, and reader engagement signals.",
        steps: [
            "Type or paste your headline.",
            "Check the score, grade, word count, and character count.",
            "Apply the suggestions to tighten length or clarity.",
        ],
        errors: [
            { title: "No headline entered", description: "Enter a headline to generate a score and suggestions." },
        ],
        faqs: [
            { question: "What is an ideal headline length?", answer: "Generally 6–12 words and 40–65 characters so it reads quickly without truncating in search results." },
            { question: "Does my data leave my device?", answer: "No. Scoring runs locally in your browser." },
        ],
        relatedHrefs: ["/keyword-density-checker", "/meta-tag-generator"],
    },

    "/blank-character-copier": {
        toolName: "Blank Character Copier",
        pagePath: "/blank-character-copier",
        what: "Copy invisible Unicode characters such as Hangul Filler (U+3164), Braille Pattern Blank (U+2800), and Zero Width Space (U+200B).",
        steps: [
            "Choose an invisible Unicode character and repeat count.",
            "Click Copy Blank Text (or Copy 1 on any character row).",
            "Paste where needed.",
        ],
        errors: [
            { title: "Clipboard blocked", description: "If clipboard access is restricted, check browser permissions and try again." },
        ],
        faqs: [
            { question: "Which blank character works best for bios or captions?", answer: "Hangul Filler (U+3164) and Braille Pattern Blank (U+2800) are widely preserved on social platforms." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/fancy-to-plain-text", "/social-character-counter"],
    },

    "/sitemap-xml-generator": {
        toolName: "Sitemap XML Generator",
        pagePath: "/sitemap-xml-generator",
        what: "Build a valid sitemap.xml file from a list of HTTP or HTTPS URLs with optional lastmod, changefreq, and priority tags.",
        steps: [
            "Paste one URL per line into the input box.",
            "Optionally set lastmod (YYYY-MM-DD), changefreq, and priority (0.0 to 1.0).",
            "Copy or download the generated sitemap.xml file.",
        ],
        errors: [
            { title: "Invalid URLs skipped", description: "Only valid http:// and https:// URLs without embedded credentials are included." },
        ],
        faqs: [
            { question: "Are duplicate URLs removed?", answer: "Yes. Duplicate URLs are automatically deduplicated while preserving order." },
            { question: "Does my data leave my device?", answer: "No. Everything runs locally in your browser." },
        ],
        relatedHrefs: ["/robots-txt-generator", "/meta-tag-generator"],
    },
    "/markup-calculator": {
        toolName: "Markup Calculator",
        pagePath: "/markup-calculator",
        what: "Compute selling price, profit, markup percentage, and gross margin percentage from cost and either markup % or selling price.",
        steps: [
            "Choose whether to enter Cost + Markup % or Cost + Selling Price.",
            "Enter your values.",
            "Review Selling Price, Profit, Markup %, and Gross Margin %.",
        ],
        errors: [
            { title: "Check your input", description: "Enter valid non-negative numbers for cost and selling price." },
        ],
        faqs: [
            { question: "What is the difference between markup and gross margin?", answer: "Markup is profit divided by cost; gross margin is profit divided by selling price." },
            { question: "Does my data leave my device?", answer: "No. Calculations happen locally in your browser." },
        ],
        relatedHrefs: ["/split-bill-calculator", "/triangle-calculator"],
    },

    "/keyword-density-checker": {
        toolName: "Keyword Density Checker",
        pagePath: "/keyword-density-checker",
        what: "Measure word counts, top single words, 2-word phrases, and target keyword density percentages for any draft.",
        steps: [
            "Paste your article or page copy into the text box.",
            "Optionally enter a target keyword or phrase to measure.",
            "Review word frequency and density percentages.",
        ],
        errors: [
            { title: "Empty text", description: "Paste at least one word to calculate keyword counts and density." },
        ],
        faqs: [
            { question: "Can I include common stopwords?", answer: "Yes. Uncheck 'Ignore common stopwords' to include words like 'the' and 'and' in the top list." },
            { question: "Does my data leave my device?", answer: "No. Analysis happens locally in your browser." },
        ],
        relatedHrefs: ["/word-counter", "/headline-analyzer"],
    },
    "/triangle-calculator": {
        toolName: "Triangle Calculator",
        pagePath: "/triangle-calculator",
        what: "Calculate the area of any valid triangle from its three side lengths using Heron's formula, directly in your browser.",
        steps: [
            "Enter the lengths of Side a, Side b, and Side c.",
            "Ensure all three sides are positive numbers that satisfy the triangle inequality.",
            "Read the calculated triangle area immediately.",
        ],
        errors: [
            { title: "Check your input", description: "All three sides must be positive numbers, and the sum of any two sides must be greater than the third side." },
        ],
        faqs: [
            { question: "How is the triangle area calculated?", answer: "It uses Heron's formula from the semiperimeter s = (a + b + c) / 2 and area = sqrt(s(s - a)(s - b)(s - c))." },
            { question: "Does my data leave my device?", answer: "No. Everything is calculated locally in your browser." },
        ],
        relatedHrefs: ["/split-bill-calculator", "/time-card-calculator"],
    },
    "/roman-numeral-converter": {
        toolName: "Roman Numeral Converter",
        pagePath: "/roman-numeral-converter",
        what: "Roman Numeral Converter turns numbers from 1 to 3999 into Roman numerals and Roman numerals back into numbers. Type either one and it works out the direction. It only accepts correctly formed numerals, so a non-standard spelling such as IIII is rejected with the correct form (IV) instead of being guessed at. Everything runs in your browser.",
        steps: [
            "Type a whole number from 1 to 3999, such as 2024, or a Roman numeral, such as MCMXCIV. Upper or lower case both work.",
            "Read the result as you type. The label shows which way it converted.",
            "Click Copy result, or Convert back to check the conversion in the other direction.",
        ],
        errors: [
            { title: "Outside 1 to 3999", description: "Standard Roman numerals have no zero, no negatives and nothing above MMMCMXCIX (3999). Enter a number in that range." },
            { title: "Not a valid Roman numeral", description: "The letters are right but the form is not standard, such as IIII, VV or IC. The message shows the correct spelling when there is one." },
            { title: "Not a Roman numeral letter", description: "Only I, V, X, L, C, D and M are Roman numerals. Remove any other letters or symbols." },
            { title: "Enter a whole number", description: "Roman numerals have no fractions. Use a whole number, such as 12 instead of 12.5." },
        ],
        faqs: [
            { question: "What is the largest Roman numeral?", answer: "In the standard form it is MMMCMXCIX, which is 3999. Larger numbers used special overline marks that are not part of the standard letters." },
            { question: "Why is IIII rejected when some clocks use it?", answer: "Clock faces often use IIII for decoration, but the standard form of 4 is IV. This tool checks numerals strictly, so it tells you the standard spelling." },
            { question: "How do I write a year in Roman numerals?", answer: "Type the year, for example 2024, and read MMXXIV. Type a numeral from a film or building, such as MCMXCIV, to get the year back (1994)." },
            { question: "Is anything uploaded?", answer: "No. The conversion runs in your browser." },
        ],
        relatedHrefs: ["/unit-converter", "/case-converter", "/time-calculator"],
    },
    "/split-bill-calculator": {
        toolName: "Split Bill Calculator",
        pagePath: "/split-bill-calculator",
        what: "Split a bill and optional tip evenly between a group. Any remainder is distributed in whole cents so the individual amounts add up to the total.",
        steps: ["Enter the bill amount.","Enter a tip percentage, or leave it at zero.","Enter the number of people.","Review the total and each share."],
        errors: [{ title: "Check your input", description: "Use a non-negative amount with up to two decimal places and a whole number of people from 1 to 1000." }],
        faqs: [{ question: "How are fractional cents handled?", answer: "The tip is rounded to cents and any remaining cents are assigned to individual shares." }, { question: "Does my data leave my device?", answer: "No. Processing happens locally in your browser." }],
        relatedHrefs: ["/word-counter", "/case-converter"],
    },
    "/meta-tag-generator": {
        toolName: "Meta Tag Generator",
        pagePath: "/meta-tag-generator",
        what: "Create HTML title and description tags along with Open Graph metadata for a page. Optional absolute URLs add canonical and social image tags.",
        steps: ["Enter a title and description.","Optionally enter your page and image URLs.","Review the generated HTML tags.","Copy the tags into the head of your page."],
        errors: [{ title: "Check your input", description: "Enter a title and description, and use absolute HTTP or HTTPS URLs without credentials." }],
        faqs: [{ question: "Are special characters escaped?", answer: "Yes. The generator escapes HTML special characters in titles, descriptions and URLs." }, { question: "Does my data leave my device?", answer: "No. Processing happens locally in your browser." }],
        relatedHrefs: ["/word-counter", "/case-converter"],
    },
    "/fancy-to-plain-text": {
        toolName: "Fancy to Plain Text",
        pagePath: "/fancy-to-plain-text",
        what: "Normalize compatible Unicode styles into ordinary characters using Unicode compatibility normalization. Optional overlay removal strips common strike and underline marks.",
        steps: ["Paste styled text into the input.","Optionally remove common overlays.","Review the normalized result.","Copy the result or clear the input."],
        errors: [{ title: "Check your input", description: "Some decorative characters have no compatibility equivalent and remain unchanged." }],
        faqs: [{ question: "Does normalization change anything else?", answer: "It can change ligatures and full-width characters as well as supported styled text." }, { question: "Does my data leave my device?", answer: "No. Processing happens locally in your browser." }],
        relatedHrefs: ["/word-counter", "/case-converter"],
    },
    "/hashtag-formatter": {
        toolName: "Hashtag Formatter",
        pagePath: "/hashtag-formatter",
        what: "Format lists of words and hashtags for posts. Choose spaces or new lines and optionally remove duplicates without sending text to a server.",
        steps: ["Enter words or hashtags separated by spaces, commas or new lines.","Choose how to separate the output.","Choose whether to remove duplicates.","Copy the formatted hashtags."],
        errors: [{ title: "Check your input", description: "Use only letters, digits and underscores, with at least one letter or underscore per tag." }],
        faqs: [{ question: "Does this add hashtags automatically?", answer: "Yes. Each accepted word or tag is prefixed with a single hash sign." }, { question: "Does my data leave my device?", answer: "No. Processing happens locally in your browser." }],
        relatedHrefs: ["/word-counter", "/case-converter"],
    },



    "/html-preview": {
        toolName: "HTML Live Preview",
        pagePath: "/html-preview",
        what: "The HTML Live Preview renders your markup in a sandboxed iframe as you type, with one-click toggles for Bootstrap 5.3 and the Tailwind CDN so you can prototype against either framework without a build step. JavaScript inside your HTML runs too, so interactive snippets behave like they would in a real page.",
        steps: [
            "Paste or write your HTML in the source panel.",
            "Toggle \"BS\" for Bootstrap 5 or \"TW\" for Tailwind if your markup depends on either framework's classes.",
            "Watch the preview pane update as you type.",
            "Use \"Full Page\" to open the rendered result in its own browser tab.",
            "Download the HTML file or copy it to your clipboard when you're done.",
        ],
        errors: [
            { title: "Styles from Bootstrap/Tailwind aren't applying", description: "Make sure the matching toggle (BS or TW) is switched on — without it, only your own inline styles and <style> tags are used." },
            { title: "My script tag doesn't run as expected", description: "The preview loads your HTML into a fresh, sandboxed iframe document. Scripts run, but they can't reach the parent page, and cookies and localStorage are unavailable because the frame has its own isolated origin." },
        ],
        faqs: [
            { question: "Is the preview sandboxed?", answer: "Yes. Your HTML renders in an iframe sandboxed with a unique, opaque origin, so scripts in it can't read this site's cookies, storage, or page content. The Full Page view uses the same sandbox." },
            { question: "Can I preview Bootstrap and Tailwind together?", answer: "Yes, both toggles can be enabled at once, though the two frameworks' default styles may conflict as they would on any real page." },
            { question: "Does it support live reload for external files?", answer: "No — this is a single-document previewer; it doesn't fetch or watch external HTML/CSS/JS files." },
            { question: "Is my HTML sent to a server to render?", answer: "No, everything renders locally in your browser via an iframe." },
        ],
        relatedHrefs: ["/xml-formatter", "/svg-viewer", "/editor"],
    },


    "/csv-viewer": {
        toolName: "CSV Viewer",
        pagePath: "/csv-viewer",
        what: "The CSV Viewer turns comma-separated text into an editable spreadsheet-style table, using the first row as column headers. Edit cells directly in the table and the underlying CSV text updates automatically.",
        steps: [
            "Paste your CSV data into the source panel, with the header row first.",
            "Switch to the table view to see it as a spreadsheet.",
            "Click any cell to edit its value directly.",
            "Copy the CSV text or download it as a .csv file when you're done.",
        ],
        errors: [
            { title: "Unterminated quoted field", description: "A value opens with a double quote but never closes it, so the rest of the file is read as one cell. Close the quote, and write a literal quote inside a quoted value as two quotes (\"\")." },
            { title: "First row is treated as data instead of headers", description: "The table always uses row 1 as column names; if your file doesn't have a header row, add one before pasting." },
        ],
        faqs: [
            { question: "Does it handle quoted fields with commas inside them?", answer: "Yes. Parsing follows RFC 4180, so quoted fields can contain commas, line breaks and escaped quotes (\"\"), and they are quoted again correctly when you edit the table and export." },
            { question: "Can I convert CSV to JSON?", answer: "Yes. Choose Convert → CSV to JSON in the source toolbar; each row becomes an object keyed by the header row." },
            { question: "Can I edit cells and export the changes?", answer: "Yes, editing a cell in the table updates the CSV text immediately, which you can then copy or download." },
            { question: "What delimiter does it expect?", answer: "Comma-separated values; semicolon- or tab-separated files will need to be converted first." },
            { question: "Is my CSV uploaded anywhere?", answer: "No, parsing and editing happen entirely in your browser." },
        ],
        relatedHrefs: ["/json-formatter", "/dummy", "/editor"],
    },


    "/android-xml-viewer": {
        toolName: "Android XML Viewer",
        pagePath: "/android-xml-viewer",
        what: "The Android XML Viewer adds attribute-aware syntax highlighting for Android layout and resource files — the XML that defines Views, dimensions, and styles in native Android projects.",
        steps: [
            "Paste your layout or resource XML (e.g. activity_main.xml) into the source panel.",
            "Review the highlighted attributes and structure in the viewer.",
            "Fix any unclosed tags or malformed attribute values.",
            "Copy the XML or download it.",
        ],
        errors: [
            { title: "Unclosed tag", description: "Every View or resource element needs a matching close (or self-closing /) — the same rule as any XML document." },
            { title: "Namespace prefix not recognized", description: "Attributes like android:layout_width rely on the xmlns:android declaration on the root element; make sure it's present if you're pasting a fragment." },
        ],
        faqs: [
            { question: "Is this different from the generic XML formatter?", answer: "Yes, it highlights Android-specific attributes and structure; use the plain XML Formatter for other kinds of XML." },
            { question: "Can I preview the actual layout visually?", answer: "No, this shows the XML source with highlighting, not a rendered Android UI." },
            { question: "Does it validate against Android's attribute schema?", answer: "No, it checks that the XML itself is well-formed, not that every attribute value is valid for its View type." },
        ],
        relatedHrefs: ["/xml-formatter", "/json-formatter", "/editor"],
    },

    "/react-preview": {
        toolName: "React (JSX) Viewer",
        pagePath: "/react-preview",
        what: "The React (JSX/TSX) viewer gives you syntax-highlighted, formatted code for React components — useful for cleaning up minified or oddly-indented JSX before pasting it into a project. It formats and highlights code; it does not execute or render the component live.",
        steps: [
            "Paste your JSX or TSX code into the source panel.",
            "Run the format action to apply Prettier's formatting rules.",
            "Read the syntax-highlighted result in the code viewer.",
            "Copy the formatted code or download it as a file.",
        ],
        errors: [
            { title: "Format action does nothing or throws a parse error", description: "The formatter expects valid JSX/TSX syntax; an unclosed tag or mismatched bracket stops it from formatting the file." },
        ],
        faqs: [
            { question: "Does this render my component live?", answer: "No — it formats and highlights the code only. Use a sandbox like CodeSandbox or your own dev server to render components." },
            { question: "Does it support TypeScript syntax (TSX)?", answer: "Yes, formatting uses Prettier's Babel-TS parser, which understands both JSX and TypeScript." },
            { question: "Is my code uploaded anywhere?", answer: "No, formatting happens locally using Prettier compiled to run in the browser." },
        ],
        relatedHrefs: ["/editor", "/json-formatter", "/html-preview"],
    },

    "/time": {
        toolName: "Epoch Converter",
        pagePath: "/time",
        what: "The Epoch Converter turns Unix timestamps (seconds or milliseconds) into human-readable dates and back, with a searchable timezone picker and a 12/24-hour display toggle — built for debugging logs, JWTs, and API responses that use epoch time.",
        steps: [
            "Type a Unix timestamp, or a date string, into the input field.",
            "The converter detects whether you entered seconds or milliseconds and shows the parsed date instantly.",
            "Search for and select a timezone from the picker to see the same instant in a different region.",
            "Switch between 12-hour and 24-hour display using the clock format toggle.",
            "Use the +/- second controls to nudge the timestamp, or the date picker to jump to a specific day.",
        ],
        errors: [
            { title: "Invalid date format", description: "Shown when the input isn't a recognizable timestamp or date string; double-check for stray characters or an incomplete number." },
            { title: "Timezone not found", description: "Search using the city or region name (e.g. America/New_York) rather than an abbreviation like EST, since abbreviations are ambiguous across regions." },
        ],
        faqs: [
            { question: "Does it know whether I typed seconds or milliseconds?", answer: "Yes, it inspects the length/magnitude of the number you enter and parses it as seconds or milliseconds accordingly." },
            { question: "Can I convert a date to epoch time instead of the other way around?", answer: "Yes, the same input field accepts a human-readable date and shows its epoch value." },
            { question: "Does it support timezones other than UTC?", answer: "Yes, use the timezone picker to see the same moment displayed in any IANA timezone." },
            { question: "Is 'epoch time' the same as 'Unix time'?", answer: "Yes, both refer to the number of seconds (or milliseconds) since 00:00:00 UTC on January 1, 1970." },
            { question: "Is my timestamp sent anywhere?", answer: "No, all conversion happens locally in JavaScript using your browser's Date and Intl APIs." },
        ],
        relatedHrefs: ["/crypto", "/dummy", "/editor"],
    },

    "/crypto": {
        toolName: "UUID Generator",
        pagePath: "/crypto",
        what: "The UUID Generator creates version-4 (random) UUIDs — 128-bit identifiers formatted as 36-character strings — using your browser's built-in crypto.randomUUID() for cryptographically strong randomness, with a fallback for older browsers.",
        steps: [
            "Choose how many UUIDs to generate at once (1, 5, 10, 20, or 50).",
            "Click \"Generate New\" to create a fresh batch.",
            "Click the copy icon next to any UUID to copy it to your clipboard.",
            "Generate again whenever you need more — nothing is saved between visits.",
        ],
        errors: [
            { title: "UUIDs look different from what my database expects", description: "v4 UUIDs use the standard 8-4-4-4-12 hyphenated format; if your system expects a different UUID version (v1, v5) or no hyphens, you'll need to reformat or use a different generator." },
        ],
        faqs: [
            { question: "What UUID version does this generate?", answer: "Version 4 (random), the most common choice for generating unique IDs without coordination between systems." },
            { question: "Are these UUIDs cryptographically secure?", answer: "Yes, they're generated with crypto.randomUUID() where available, which uses the browser's secure random number generator." },
            { question: "Can two generated UUIDs collide?", answer: "Practically no — v4 UUIDs have 122 random bits, making collisions astronomically unlikely even at huge scale." },
            { question: "Are the UUIDs sent anywhere or logged?", answer: "No, generation happens entirely in your browser; nothing is transmitted or stored on our servers." },
        ],
        relatedHrefs: ["/password", "/time", "/dummy"],
    },

    "/password": {
        toolName: "Password Tool",
        pagePath: "/password",
        what: "The Password Tool has two parts: a generator that creates strong random passwords with configurable length and character sets, and a hash cracker that checks a password against a database of the top 1 million leaked passwords — entirely offline, using WebAssembly.",
        steps: [
            "Open the Generator tab to create a new password, adjusting length and character options as needed.",
            "Review the strength assessment shown alongside the generated password.",
            "Switch to the Hash Cracker tab to test a password against the leaked-password database.",
            "Wait for the WebAssembly engine and database to finish loading (shown by the \"Initializing\" indicator) before running a check.",
            "Copy the result you need.",
        ],
        errors: [
            { title: "\"Initializing engine and loading databases...\" never finishes", description: "This step downloads a WebAssembly module and a roughly 1M-entry password list; a slow connection or blocked request can leave it stuck. Try refreshing the page." },
            { title: "Password not found in database", description: "This means the password wasn't in the top 1 million most common leaked passwords, not that it's necessarily strong — always check the strength meter as well." },
        ],
        faqs: [
            { question: "Does the hash cracker send my password to a server?", answer: "No, the comparison runs locally in your browser via WebAssembly against a downloaded password list — nothing you type is transmitted." },
            { question: "How is password strength calculated?", answer: "It's based on length and character variety (uppercase, lowercase, numbers, symbols), shown alongside each generated password." },
            { question: "What does it mean if my password isn't found in the cracker?", answer: "It means it isn't one of the million most commonly leaked passwords, which is a good sign, but strength still depends on length and randomness." },
            { question: "Can I generate a password without symbols?", answer: "Yes, character set options (letters, numbers, symbols) are configurable in the Generator tab." },
        ],
        relatedHrefs: ["/crypto", "/time"],
    },

    "/dummy": {
        toolName: "Dummy File Generator",
        pagePath: "/dummy",
        what: "The Dummy File Generator creates placeholder files of an exact size and extension entirely in your browser — useful for testing upload limits, storage handling, or slow-network behavior without needing a real file lying around.",
        steps: [
            "Enter a file name and extension (e.g. test-file.bin).",
            "Set the target size and choose its unit — KB, MB, or GB.",
            "Click generate and watch the progress indicator.",
            "Cancel generation at any time if you change your mind.",
            "Save the generated file once it's ready.",
        ],
        errors: [
            { title: "Generation is slow or the tab feels unresponsive for large sizes", description: "Very large files (multiple GB) are built and held in browser memory before saving, so size is limited by your device's available RAM." },
            { title: "The downloaded file won't open in the target application", description: "The contents are placeholder bytes, not a valid file of that format — use it to test size and handling, not to open as real media." },
        ],
        faqs: [
            { question: "What's actually inside the generated file?", answer: "Placeholder byte content sized to exactly match your target size — it isn't a valid image, video, or document internally, just the right number of bytes." },
            { question: "Is there a maximum file size?", answer: "It's limited by your browser's available memory rather than a fixed cap — very large sizes (multiple GB) may be slow or fail on lower-memory devices." },
            { question: "Is the file uploaded anywhere during generation?", answer: "No, it's generated and saved locally; nothing is sent to a server." },
            { question: "Why would I need a fake file like this?", answer: "Common uses are testing upload size limits, verifying progress bars, or checking how an app handles large attachments without using real data." },
        ],
        relatedHrefs: ["/json-formatter", "/editor", "/crypto"],
    },

    "/editor": {
        toolName: "Text Editor",
        pagePath: "/editor",
        what: "The Text Editor works like Notepad++ in your browser: open several documents in tabs, switch between them with a click, and give each tab its own language for syntax highlighting. It runs on Monaco, the engine behind VS Code, starts as plain text, and saves your tabs automatically on your device.",
        steps: [
            "Type or paste into the first tab, or click + to open a new one.",
            "Click a tab to switch to it; double-click it to rename it.",
            "Pick the tab's language in the bottom-right corner for syntax highlighting (Plain Text by default).",
            "Use full screen for distraction-free writing; press Esc to leave it.",
            "Copy the tab's text or download it as a file when you're done.",
        ],
        errors: [
            { title: "My tabs disappeared", description: "Tabs are saved in your browser's local storage, which is cleared if you clear site data or use a private/incognito window." },
            { title: "No colours in my code", description: "New tabs start as Plain Text. Choose the language for that tab in the bottom-right corner of the editor." },
        ],
        faqs: [
            { question: "Which languages does the editor support?", answer: "Plain text, Markdown, JSON, YAML, XML, HTML, CSS, JavaScript, TypeScript, SQL, Python, Java, C++, Go, Rust and shell scripts, chosen per tab." },
            { question: "Is my text saved anywhere besides my browser?", answer: "No, tabs are saved in local storage on your device — nothing is uploaded." },
            { question: "Can I use this for large files?", answer: "Monaco handles reasonably large files well, but very large files (tens of thousands of lines) may feel slower in the browser." },
        ],
        relatedHrefs: ["/json-formatter", "/draw", "/sql-visualization", "/code-video"],
    },

    "/draw": {
        toolName: "Quick Draw",
        pagePath: "/draw",
        what: "Quick Draw is a canvas-based sketching tool for quick diagrams, flowcharts, and whiteboards, rendered in a hand-drawn sketch style with shapes, connectors, and text you can style, move, and export as an image.",
        steps: [
            "Pick a tool (shape, connector, or text) from the toolbar.",
            "Draw on the canvas and connect shapes with edges.",
            "Adjust color and style from the style panel.",
            "Zoom and pan using the zoom controls to work on larger diagrams.",
            "Export your diagram as a PNG image when you're done.",
        ],
        errors: [
            { title: "Exported image looks cropped", description: "The export captures the current canvas viewport; zoom out or fit-to-view before exporting if elements are cut off." },
        ],
        faqs: [
            { question: "Is this the same as Excalidraw?", answer: "No — it's a custom canvas built with React Flow, styled with a hand-drawn look, not an Excalidraw embed." },
            { question: "Can I export my diagram?", answer: "Yes, as a PNG image." },
            { question: "Is my diagram saved anywhere?", answer: "Diagrams live in the canvas for your current session; export to PNG to keep a copy." },
        ],
        relatedHrefs: ["/editor", "/sql-visualization", "/code-video"],
    },

    "/sql-visualization": {
        toolName: "SQL Visualizer",
        pagePath: "/sql-visualization",
        what: "The SQL Visualizer turns CREATE TABLE statements into an ER diagram showing tables, columns, and foreign-key relationships, and turns SELECT queries into a readable step-by-step execution pipeline — useful for understanding schemas and queries you didn't write.",
        steps: [
            "Paste one or more CREATE TABLE statements into the ER tab to generate a relationship diagram.",
            "Switch to the Query tab and paste a SELECT statement to see its execution steps laid out visually.",
            "Use the Format tab to clean up and re-indent SQL you paste in.",
            "Pan and zoom the generated diagram to explore larger schemas.",
        ],
        errors: [
            { title: "No relationships shown between tables", description: "Foreign keys need to be declared explicitly (e.g. REFERENCES other_table(id)) in the CREATE TABLE statement for the parser to draw a connection." },
            { title: "Query fails to visualize", description: "The parser expects standard SQL syntax; database-specific extensions or syntax errors can prevent it from building the pipeline." },
        ],
        faqs: [
            { question: "What SQL dialect does it expect?", answer: "Standard SQL is best supported; some database-specific syntax may not parse correctly." },
            { question: "Does it run my SQL against a real database?", answer: "No, it only parses the SQL text to build a diagram — nothing is executed against any database." },
            { question: "Can I visualize a query without also defining its tables?", answer: "Yes, the Query tab visualizes SELECT statements independently of the ER diagram." },
        ],
        relatedHrefs: ["/editor", "/draw", "/code-video"],
    },

    "/code-video": {
        toolName: "Code Typing Video Generator",
        pagePath: "/code-video",
        what: "The Code Typing Video Generator turns a pasted code snippet into a typing-animation clip — a syntax-highlighted, macOS-style code window that types itself out with a realistic human rhythm. Pick a syntax theme, background, typing speed, resolution, and frame rate, scrub through the animation with playback controls, then export it as an MP4 (up to 4K at 120fps) or grab a PNG of the finished code block. Rendering happens with WebCodecs and canvas directly in your browser, so the code never leaves your machine.",
        steps: [
            "Paste your code into the source editor on the left and pick its language.",
            "Choose a syntax theme, background, window style, and typing speed from the settings panel.",
            "Pick an export resolution (up to 4K, landscape or vertical) and frame rate (up to 120fps).",
            "Use the play/pause button and scrubber under the preview to check the animation before exporting.",
            "Click Export Video to render and download an MP4 (or WebM, on browsers without WebCodecs), or Download PNG to save the fully-typed code block as an image.",
        ],
        errors: [
            { title: "Export video is grayed out", description: "It's disabled until the video font finishes loading — this only takes a moment on first load." },
            { title: "Export failed at 4K/120fps", description: "Some browsers can't hardware-encode that exact resolution/frame-rate combination. Try a lower frame rate (60fps) or resolution (1080p), or use an up-to-date Chrome/Edge build." },
            { title: "Video exported as WebM instead of MP4", description: "Your browser doesn't support the WebCodecs video encoder used for fast MP4 export, so it fell back to a real-time WebM recording — the output is still a valid, playable video." },
        ],
        faqs: [
            { question: "Does my code get uploaded anywhere to render the video?", answer: "No. Tokenizing, animating, and encoding all happen locally in your browser using Canvas and the WebCodecs API — nothing is sent to a server." },
            { question: "What's the maximum resolution and frame rate?", answer: "Up to 4K (3840×2160, or 2160×3840 vertical) at up to 120fps, limited by what your browser's video encoder supports at that combination." },
            { question: "Can I export a still image instead of a video?", answer: "Yes — Download PNG renders the fully-typed code block, auto-sized to fit every line, as a shareable image." },
            { question: "Which languages are supported for syntax highlighting?", answer: "JavaScript, TypeScript (including JSX/TSX), Python, Java, C, C++, C#, Go, Rust, Ruby, PHP, Swift, Kotlin, SQL, JSON, YAML, Bash, HTML, CSS, and Markdown." },
            { question: "Why does the typing look human instead of a robotic constant speed?", answer: "Each character's delay is randomized within a range around your chosen typing speed, with pauses after newlines and faster spacing on whitespace, so the animation reads like a real person typing." },
        ],
        relatedHrefs: ["/editor", "/draw", "/sql-visualization"],
    },

    "/uml": {
        toolName: "UML Diagram Editor",
        pagePath: "/uml",
        what: "The UML Diagram Editor turns plain-text diagram descriptions into UML diagrams as you type: class, sequence, activity, state and use case diagrams. It uses Mermaid syntax, so the same text works in GitHub, GitLab and many documentation tools, and the diagram is rendered in your browser without uploading anything. Diagrams-as-text are easy to review in pull requests and keep in version control next to the code they describe.",
        steps: [
            "Pick a starting point from Examples, or start typing your own diagram in the editor.",
            "The preview re-renders shortly after you stop typing.",
            "If the text has a mistake, the error message names the line, and the last working diagram stays visible.",
            "Download the result as an SVG for documents and wikis, or as a PNG for slides and chat.",
            "Use Copy to put the diagram source on your clipboard and paste it into a README or pull request.",
        ],
        errors: [
            { title: "Parse error on line N", description: "The line named in the message doesn't match the diagram's syntax, often a missing arrow, an unclosed bracket or brace, or a keyword written differently (for example sequenceDiagram is one word)." },
            { title: "No diagram type detected", description: "The first line must name the diagram type: classDiagram, sequenceDiagram, flowchart TD (activity), stateDiagram-v2 or usecase-beta." },
            { title: "Labels with special characters break the diagram", description: "Wrap labels that contain brackets, colons or quotes in double quotes, for example A[\"Total: $10 (incl. tax)\"]." },
        ],
        faqs: [
            { question: "Which UML diagrams are supported?", answer: "Class, sequence, activity (flowchart), state and use case diagrams. Use case diagrams use Mermaid's newer usecase-beta syntax, which may still change." },
            { question: "Is my diagram uploaded to a server?", answer: "No. Mermaid parses and renders the diagram in your browser, and the text is only kept in this browser tab's session storage." },
            { question: "Can I use the same text on GitHub?", answer: "Yes. GitHub, GitLab and many Markdown tools render Mermaid code blocks, so you can paste the source into a fenced block marked mermaid. Very new diagram types such as usecase-beta may need a recent Mermaid version on those sites." },
            { question: "Does it support PlantUML syntax?", answer: "No. PlantUML needs a server to render, while Mermaid runs entirely in the browser. Most PlantUML class and sequence diagrams translate to Mermaid with small syntax changes." },
            { question: "Can I export a high-resolution image?", answer: "SVG export is vector, so it stays sharp at any size. PNG export is rendered at twice the on-screen size." },
        ],
        relatedHrefs: ["/draw", "/sql-visualization", "/code-visualizer", "/editor"],
    },

    "/code-visualizer": {
        toolName: "Code Visualizer",
        pagePath: "/code-visualizer",
        what: "The Code Visualizer runs a short JavaScript or Python program one step at a time and draws what happens: the line being executed, the call stack with each frame's local variables, and the objects and arrays on the heap with arrows for references. It is built for understanding recursion, closures, and aliasing bugs, and for teaching how code actually executes. JavaScript runs in a sandboxed interpreter and Python runs on Pyodide (CPython compiled to WebAssembly), both inside your browser.",
        steps: [
            "Pick JavaScript or Python, then write code in the editor or load the sample program.",
            "The program is traced automatically shortly after you stop typing.",
            "Step forward and backward through execution, or drag the step slider to jump anywhere in the run.",
            "Watch the highlighted line, the call stack frames, and the heap diagram change at each step.",
            "Read printed output in the output panel; runtime errors are reported with their message below it.",
        ],
        errors: [
            { title: "Trace stopped early", description: "Tracing records at most 2,000 steps so infinite loops can't freeze the tab. Shrink the input (for example a smaller n for a recursive function) to see the whole run." },
            { title: "Python takes a few seconds the first time", description: "The Python runtime (Pyodide, several megabytes) downloads once and is then cached by the browser. Your code still runs locally; only the runtime is fetched." },
            { title: "Import or module not found", description: "Only the standard library is available. Third-party packages, network access, and file system access are not supported in the visualizer." },
        ],
        faqs: [
            { question: "Is my code sent to a server to run?", answer: "No. JavaScript is interpreted in the browser and Python runs on Pyodide, a WebAssembly build of CPython, in your browser tab." },
            { question: "Which languages are supported?", answer: "JavaScript and Python. Stick to standard-library code; DOM APIs, network calls and third-party packages aren't available while tracing." },
            { question: "How is this different from a normal debugger?", answer: "A debugger pauses a running program; the visualizer records every step first, so you can move backward as well as forward and see references between objects drawn as arrows." },
            { question: "Why is there a step limit?", answer: "Recording every step of a long-running program would use a lot of memory, so traces stop after 2,000 steps. That is enough for typical teaching examples and interview-style problems." },
        ],
        relatedHrefs: ["/editor", "/code-video", "/sql-visualization"],
    },

    "/video-editor": {
        toolName: "Video Editor",
        pagePath: "/video-editor",
        what: "The Video Editor trims a clip and applies simple corrections (brightness, contrast, saturation, grayscale, sepia, invert, rotation, and flips), then exports the result as a WebM video. The video is decoded, filtered on a canvas, and re-encoded with your browser's built-in MediaRecorder, so the file is never uploaded.",
        steps: [
            "Open a video file from your device.",
            "Set the trim start and end points on the timeline.",
            "Adjust color, rotation, flip, and volume; the preview updates live.",
            "Export the clip and wait while it records in real time.",
            "Download the finished WebM file.",
        ],
        errors: [
            { title: "Export button is unavailable", description: "Exporting needs MediaRecorder and canvas capture support. Current Chrome, Edge, and Firefox support both; some older or embedded browsers do not." },
            { title: "Export takes as long as the clip", description: "Encoding happens by playing the trimmed section in real time, so a 30-second clip takes about 30 seconds. Keep the tab in the foreground while it runs." },
            { title: "The video won't open", description: "The browser has to be able to play the file natively. If a codec isn't supported (some HEVC/H.265 or ProRes files), convert it to MP4 (H.264) or WebM first." },
        ],
        faqs: [
            { question: "Is my video uploaded?", answer: "No. Decoding, filtering, and encoding all happen in your browser tab; nothing leaves your device." },
            { question: "What format does it export?", answer: "WebM (VP9 or VP8 video with Opus audio, depending on what your browser supports). WebM plays in all modern browsers and in VLC." },
            { question: "Is there a file size limit?", answer: "There is no fixed limit, but the whole clip is processed in memory, so very long or very high-resolution videos may be slow on low-memory devices." },
            { question: "Can I add text, music, or join multiple clips?", answer: "Not currently. The editor handles one clip at a time with trimming, color adjustments, rotation, flips, and volume." },
        ],
        relatedHrefs: ["/image-editor", "/code-video", "/draw"],
    },

    "/image-editor": {
        toolName: "Image Editor",
        pagePath: "/image-editor",
        what: "The Image Editor crops, resizes, and rotates images and adjusts brightness, contrast, saturation, and blur, with grayscale, sepia, and invert filters. Edits are applied on an HTML canvas in your browser and exported as PNG or JPEG with an adjustable quality setting.",
        steps: [
            "Open an image from your device.",
            "Crop by dragging the crop box, or resize by entering new dimensions.",
            "Rotate or flip the image and adjust the color sliders.",
            "Choose PNG for lossless output or JPEG with a quality level for smaller files.",
            "Export and download the edited image.",
        ],
        errors: [
            { title: "Exported JPEG has a black background", description: "JPEG has no transparency, so transparent areas are flattened. Export as PNG to keep transparency." },
            { title: "The image won't open", description: "The file must be an image format your browser can display, such as PNG, JPEG, WebP, GIF, or AVIF. HEIC photos from iPhones may need converting first in some browsers." },
        ],
        faqs: [
            { question: "Are my images uploaded?", answer: "No. Every edit happens on a canvas in your browser and the export is generated locally." },
            { question: "Does exporting keep the photo's EXIF metadata?", answer: "No. Canvas exports contain only pixel data, so camera details and GPS location are removed, which is useful before sharing a photo publicly." },
            { question: "PNG or JPEG: which should I choose?", answer: "PNG is lossless and keeps transparency, which suits screenshots and graphics. JPEG produces much smaller files for photos; lower the quality setting to shrink them further." },
            { question: "Can I undo an edit?", answer: "Use Reset adjustments to clear the color sliders, or Reset all to return to the image as it was opened. The original file on your device is never modified." },
        ],
        relatedHrefs: ["/video-editor", "/draw", "/code-video"],
    },
    "/qr": {
        toolName: "QR Code Generator",
        pagePath: "/qr",
        what: "The QR Code Generator turns a link, plain text, an email address, a phone number or Wi-Fi login details into a QR code you can print or share. You pick the colors, see a live preview as you type, and download the code as a PNG (256 to 1024 pixels) or as a scalable SVG for print. The code is drawn in your browser, so the Wi-Fi password or link you enter is never sent anywhere.",
        steps: [
            "Choose what the code should hold: Text or URL, Email, Phone, or Wi-Fi.",
            "Fill in the fields. For Wi-Fi, enter the network name (SSID), the password and the security type.",
            "Pick a QR color and a background color. Keep strong contrast so phones can scan it.",
            "Choose the PNG output size, or use SVG if the code will be printed large.",
            "Download the code as PNG or SVG, or copy the QR content.",
        ],
        errors: [
            { title: "This QR generator supports up to 106 UTF-8 bytes", description: "The generator makes small codes with low error correction. Shorten the text, or use a shorter link. Non-English characters take 2 to 4 bytes each." },
            { title: "The code does not scan", description: "Light QR colors on a light background confuse scanners. Use a dark color on a light background and leave space around the code." },
        ],
        faqs: [
            { question: "Do these QR codes expire?", answer: "No. The data is stored in the code itself, not on a server, so the code works for as long as the link or text inside it is valid." },
            { question: "Can I make a QR code for my Wi-Fi network?", answer: "Yes. Choose Wi-Fi and enter the SSID, password and security type. Phones that scan it offer to join the network. The password stays in your browser." },
            { question: "PNG or SVG: which should I download?", answer: "PNG is easiest for documents, chats and websites. SVG is a vector file that stays sharp at any size, so use it for posters and print." },
            { question: "Why is there a length limit?", answer: "This tool builds small QR codes with low error correction, which hold up to 106 bytes. That covers most links and Wi-Fi details, and small codes scan quickly." },
        ],
        relatedHrefs: ["/crypto", "/password", "/url-encoder", "/image-editor"],
    },

    "/api-client": {
        toolName: "API Client",
        pagePath: "/api-client",
        privacy: "Requests go straight from your browser to the API you call. Web Utils does not proxy, log or store them. Your request history is kept only in this browser's local storage.",
        what: "The API Client is a lightweight Postman-style tool for testing HTTP APIs from the browser. Send GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS requests with query parameters, headers and a JSON or plain-text body, then inspect the status, headers and response body. It can also copy any request as a cURL command.",
        steps: [
            "Pick the HTTP method and enter the request URL.",
            "Add query parameters and headers in the Params and Headers tabs.",
            "For POST, PUT or PATCH, choose JSON or Plain text in the Body tab and enter the payload.",
            "Press Send, or Ctrl+Enter, and read the status, response headers and body.",
            "Copy the request as cURL to run it in a terminal, or reopen it later from the history list.",
        ],
        errors: [
            { title: "The request failed before a response arrived", description: "Usually the server does not allow cross-origin (CORS) requests from a browser, or it is unreachable. The same request can still work from cURL, which does not enforce CORS. Copy it as cURL to check." },
            { title: "Mixed content blocked", description: "An https page cannot call a plain http API. Use the https URL of the API, or test it with the copied cURL command." },
        ],
        faqs: [
            { question: "Do my requests go through a Web Utils server?", answer: "No. The browser sends them directly to the URL you enter. That is also why some APIs fail here: they do not send the CORS headers browsers require." },
            { question: "Where is my request history stored?", answer: "In your browser's local storage on this device. Use Clear history to remove it." },
            { question: "Can I export a request to use elsewhere?", answer: "Yes. Copy it as a cURL command and paste it into a terminal, a script or another API tool." },
            { question: "Is it safe to use API keys here?", answer: "Keys are sent only to the API you call and kept only in this browser's history. Avoid production secrets on a shared computer, and clear the history when you are done." },
        ],
        relatedHrefs: ["/json-formatter", "/url-encoder", "/base64", "/signature"],
    },

    "/signature": {
        toolName: "Digital Signature Tool",
        pagePath: "/signature",
        what: "The Digital Signature Tool creates a key pair, signs text or a file, and verifies signatures with the Web Crypto API built into your browser. It supports ECDSA P-256 with SHA-256, ECDSA P-384 with SHA-384, Ed25519 and RSA-PSS 2048 with SHA-256. Use it to learn how signatures work, test signature code, or check that a message or file has not been changed.",
        steps: [
            "Choose an algorithm and click Generate new key pair, or paste an existing private key in PEM format.",
            "Enter the text to sign, or choose a file. Files are read in this tab and never uploaded.",
            "Sign it and copy the base64 signature.",
            "To verify, paste the public key, the same text or file, and the signature, then run Verify.",
            "Copy or download the keys if you want to reuse them.",
        ],
        errors: [
            { title: "Generate a key pair or paste a private key first", description: "Signing needs a private key. Generate one, or paste a PEM private key that matches the selected algorithm." },
            { title: "The signature is not valid base64", description: "The pasted signature has characters outside base64, often from a line break or a URL-safe encoding. Paste it exactly as produced." },
            { title: "Verification fails for data you just signed", description: "One changed character, a trailing newline or a different algorithm makes the check fail. Use the same algorithm and the exact same input." },
        ],
        faqs: [
            { question: "Are my private keys sent anywhere?", answer: "No. Keys are generated and used by your browser's Web Crypto API and stay on this page. Copy them somewhere safe if you need them later." },
            { question: "Which algorithm should I pick?", answer: "Ed25519 gives short keys and fast signatures. ECDSA P-256 is the most widely supported. RSA-PSS suits systems that require RSA." },
            { question: "What does a valid result prove?", answer: "That this exact data was signed by whoever holds the private key matching the public key. It does not prove who that person is; that needs a certificate or another trusted way to share the public key." },
        ],
        relatedHrefs: ["/hash-generator", "/crypto", "/password", "/base64"],
    },

    "/ai-image-checker": {
        toolName: "AI Image Checker",
        pagePath: "/ai-image-checker",
        what: "The AI Image Checker reads the labels that AI generators and editing apps write into image files. It looks for C2PA Content Credentials, the IPTC digital source type in XMP (which marks media created by a generative AI model), generator settings stored in PNG text chunks, and generator names such as DALL·E, Midjourney or Stable Diffusion in EXIF. It does not analyse the pixels, so it shows what a file says about itself.",
        steps: [
            "Drop a PNG, JPEG or WebP image, paste it, or click to choose one.",
            "Read the result: each marker found, where it was found, and what it means.",
            "Look at the raw metadata text to see exactly what the verdict is based on.",
            "If a C2PA manifest is found, open the file in a Content Credentials verifier for the signed edit history.",
        ],
        errors: [
            { title: "No markers found", description: "Screenshots, re-saving and most social networks strip metadata, so a missing marker does not prove the image is real. It only means the file carries no label." },
            { title: "The file is not read", description: "Only PNG, JPEG and WebP are supported. Convert other formats first, keeping the metadata." },
        ],
        faqs: [
            { question: "Can this prove an image was made by AI?", answer: "No tool can prove it from metadata alone. A marker shows the file says it came from a generator. The lack of one is not evidence either way." },
            { question: "Does it detect invisible watermarks like SynthID?", answer: "No. Watermarks hidden in the pixels need the vendor's own detector and cannot be read in a browser." },
            { question: "Is my image uploaded?", answer: "No. The file is read in your browser tab." },
            { question: "What is C2PA?", answer: "C2PA (Content Credentials) is an open standard for signed provenance data. Cameras, Adobe tools and some AI generators attach it to record how an image was made and edited." },
        ],
        relatedHrefs: ["/image-editor", "/signature", "/hash-generator"],
    },

    "/system-design": {
        toolName: "System Design Diagram Tool",
        pagePath: "/system-design",
        what: "The System Design Diagram Tool helps you sketch software architecture: clients, DNS, CDNs, load balancers, API gateways, services, workers, databases, caches, queues, event streams and more. Start from a template (three-tier web app, URL shortener, chat or media upload pipeline) or a blank canvas, connect the boxes, and export the result as SVG for docs or JSON to edit later. It is handy for interview practice and design reviews.",
        steps: [
            "Pick a template or start from a blank canvas.",
            "Drag components from the palette onto the canvas.",
            "Drag between the edges of two boxes to connect them. Select a box or a connection and press Delete to remove it.",
            "Your diagram is saved in this browser automatically, so you can come back to it.",
            "Export SVG for documents and slides, or Save JSON to keep an editable copy you can open again.",
        ],
        errors: [
            { title: "A diagram needs \"nodes\" and \"edges\" arrays", description: "The JSON file you opened was not saved by this tool, or was edited by hand. Open a file created with Save JSON." },
            { title: "My diagram is gone on another device", description: "Autosave uses this browser's local storage. Save JSON to move a diagram between devices or browsers." },
        ],
        faqs: [
            { question: "Is this good for system design interview practice?", answer: "Yes. The palette covers the building blocks interviews expect, and the templates show common patterns such as a URL shortener and a chat service." },
            { question: "Can I put the diagram in a document?", answer: "Export SVG. It stays sharp at any size and works in Google Docs, Notion, Confluence and slide decks." },
            { question: "Is my diagram stored online?", answer: "No. It is kept in this browser's local storage, plus any JSON or SVG files you download." },
        ],
        relatedHrefs: ["/draw", "/uml", "/code-visualizer"],
    },

    "/circuit": {
        toolName: "Circuit Simulator",
        pagePath: "/circuit",
        what: "The Circuit Simulator lets you build and run electronic circuits in the browser. The analog mode has batteries, AC sources, resistors, capacitors, inductors, diodes, LEDs, NPN and PNP transistors, potentiometers, bulbs, motors, buzzers and fuses, plus voltmeters, ammeters and an oscilloscope. The logic mode has gates, flip-flops, clocks and a timing diagram. Ready-made examples, from an LED with a resistor to a 4-bit counter with a 7-segment display, help students see how circuits behave.",
        steps: [
            "Choose the analog or logic simulator.",
            "Start from an example circuit, or drag parts onto the canvas.",
            "Wire the parts by dragging between their terminals.",
            "Select a part to change its values, such as resistance or capacitance.",
            "Run the simulation and watch the meters, the oscilloscope or the timing diagram.",
        ],
        errors: [
            { title: "Nothing happens when the circuit runs", description: "Analog circuits need a closed loop back to the source. Check that every wire ends on a terminal and the loop is complete." },
        ],
        faqs: [
            { question: "Is this suitable for learning electronics?", answer: "Yes. The examples cover series and parallel bulbs, RC charging, rectifiers, transistors, adders and counters, and you can change values and watch the effect." },
            { question: "Can it simulate digital logic?", answer: "Yes. The logic mode has gates, D and JK flip-flops, clocks and outputs, with a timing diagram of the signals." },
            { question: "Do I need to install anything?", answer: "No. The simulator runs in the browser tab." },
        ],
        relatedHrefs: ["/code-visualizer", "/draw", "/system-design"],
    },

    "/merge-pdf": {
        toolName: "Merge PDF",
        pagePath: "/merge-pdf",
        what: "Merge PDF combines several PDF files into one document, keeping every page as it is. Pages are copied in the order the files are listed, so a report, its appendix and a signed form can become a single file to send or print. The PDFs are processed with pdf-lib in your browser, so confidential contracts or statements never leave your device.",
        steps: [
            "Drop your PDF files on the page or click Choose file. Select several at once.",
            "Check the list: files are merged top to bottom in that order.",
            "Click Merge.",
            "Save the downloaded merged.pdf.",
        ],
        errors: [
            { title: "The document is encrypted", description: "Password-protected PDFs cannot be read without the password. Open the file in a PDF reader, remove the password, save a copy, then merge that copy." },
            { title: "Failed to parse PDF", description: "The file is damaged or is not really a PDF (for example a renamed image). Re-export it from the original app and try again." },
        ],
        faqs: [
            { question: "Is it safe to merge confidential PDFs here?", answer: "Yes. The files are read and combined inside your browser tab. Nothing is uploaded to a server." },
            { question: "Is there a limit on files or size?", answer: "There is no fixed limit. Everything is held in memory, so very large files can be slow on phones or low-memory computers." },
            { question: "How do I change the order?", answer: "Files are merged in the order you select them. To change it, select them again in the order you want." },
            { question: "Does merging reduce quality?", answer: "No. Pages are copied as they are, including text, images and vector graphics." },
        ],
        relatedHrefs: ["/split-pdf", "/rotate-pdf", "/images-to-pdf", "/zip-maker"],
    },

    "/split-pdf": {
        toolName: "Split PDF",
        pagePath: "/split-pdf",
        what: "Split PDF saves every page of a PDF as its own file and packs them into one zip download. It is the quickest way to pull single pages out of a scanned bundle or a long statement. The PDF is split with pdf-lib inside your browser, so the document is never uploaded.",
        steps: [
            "Drop a PDF on the page or click Choose file.",
            "Click Split.",
            "Save the downloaded pages.zip.",
            "Unzip it: pages are named page-1.pdf, page-2.pdf and so on.",
        ],
        errors: [
            { title: "This PDF has no pages", description: "The file is empty or damaged. Re-export it from the original app." },
            { title: "The document is encrypted", description: "Remove the password in a PDF reader first, save a copy, and split that copy." },
        ],
        faqs: [
            { question: "Can I extract only some pages?", answer: "This tool splits every page. Keep the pages you need from the zip, then use Merge PDF to combine them back into one file." },
            { question: "Are my files uploaded?", answer: "No. Splitting happens in your browser and the zip is created on your device." },
            { question: "Does splitting change the pages?", answer: "No. Each page is copied unchanged into its own PDF." },
        ],
        relatedHrefs: ["/merge-pdf", "/rotate-pdf", "/zip-extractor", "/pdf-page-counter"],
    },

    "/rotate-pdf": {
        toolName: "Rotate PDF",
        pagePath: "/rotate-pdf",
        what: "Rotate PDF turns every page of a PDF by 90, 180 or 270 degrees and saves a new copy. Use it to fix scans that came out sideways or upside down. The rotation is added to each page's existing rotation, and the PDF is processed in your browser without uploading it.",
        steps: [
            "Drop a PDF on the page or click Choose file.",
            "Choose the rotation: 90°, 180° or 270°.",
            "Click Rotate.",
            "Save the downloaded rotated.pdf.",
        ],
        errors: [
            { title: "The document is encrypted", description: "Remove the password in a PDF reader, save a copy, then rotate that copy." },
            { title: "Only some pages were sideways", description: "This tool rotates every page. Split the PDF, rotate the pages that need it, then merge them back." },
        ],
        faqs: [
            { question: "Does rotating reduce quality?", answer: "No. The page content is untouched; only each page's rotation setting changes." },
            { question: "Which way is 90 degrees?", answer: "Clockwise. Use 270° to turn pages counterclockwise." },
            { question: "Is the PDF uploaded?", answer: "No. It is read and saved in your browser tab." },
        ],
        relatedHrefs: ["/merge-pdf", "/split-pdf", "/images-to-pdf"],
    },

    "/images-to-pdf": {
        toolName: "Images to PDF",
        pagePath: "/images-to-pdf",
        what: "Images to PDF puts JPG and PNG images into one PDF, one image per page, with each page sized to its image. It is a quick way to turn phone photos of receipts, IDs or handwritten notes into a single document. The PDF is built in your browser, so your photos are never uploaded.",
        steps: [
            "Drop JPG or PNG images on the page or click Choose file. Select several at once.",
            "Check the order: each image becomes a page, top to bottom.",
            "Click Run.",
            "Save the downloaded images.pdf.",
        ],
        errors: [
            { title: "The image cannot be embedded", description: "Only JPG and PNG are supported. Convert HEIC, WebP or GIF images to JPG or PNG first." },
            { title: "The PDF is very large", description: "Pages keep the full image resolution. Resize large photos before converting to get a smaller PDF." },
        ],
        faqs: [
            { question: "What image formats work?", answer: "JPG/JPEG and PNG." },
            { question: "What page size is used?", answer: "Each page matches its image's dimensions, so nothing is cropped or stretched." },
            { question: "Are my photos uploaded?", answer: "No. The PDF is created in your browser tab." },
        ],
        relatedHrefs: ["/merge-pdf", "/rotate-pdf", "/image-editor"],
    },

    "/word-counter": {
        toolName: "Word Counter",
        pagePath: "/word-counter",
        what: "Word Counter counts words, characters (with and without spaces), lines, sentences and paragraphs as you type, and estimates reading time at about 238 words per minute. It helps with essays, articles, SEO titles and descriptions, and social posts that have length limits. Text is counted in your browser and is never sent anywhere.",
        steps: [
            "Type or paste your text into the box.",
            "Read the counts below it; they update as you type.",
            "Edit until you hit the word or character limit you need.",
        ],
        errors: [
            { title: "Sentence count looks too low", description: "A sentence is counted when it ends with ., ! or ?. Headings and bullet points without end punctuation are not counted as sentences." },
            { title: "Character count differs from another tool", description: "Characters are counted as Unicode code points, so most emoji and accented letters count as one. Some tools count UTF-16 units instead, which counts many emoji as two." },
        ],
        faqs: [
            { question: "How is a word counted?", answer: "Any run of characters between spaces or line breaks counts as one word, so hyphenated words and URLs count as one." },
            { question: "How is reading time calculated?", answer: "Word count divided by 238, a common average adult reading speed, rounded to whole minutes." },
            { question: "Is my text stored or uploaded?", answer: "No. Counting happens in your browser and nothing is saved." },
        ],
        relatedHrefs: ["/case-converter", "/markdown-preview", "/extract-emails"],
    },

    "/case-converter": {
        toolName: "Case Converter",
        pagePath: "/case-converter",
        what: "Case Converter changes text between UPPER CASE, lower case, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case and CONSTANT_CASE. Writers use it to fix headings, and developers use it to rename variables, keys and file names between naming conventions. Conversion happens in your browser.",
        steps: [
            "Paste your text into the input box.",
            "Choose the target case from the list.",
            "Copy the converted text from the result box.",
        ],
        errors: [
            { title: "camelCase merges words I wanted apart", description: "Code cases join words and drop spaces and punctuation by design. Use Title or Sentence case for normal text." },
        ],
        faqs: [
            { question: "What is the difference between camelCase and PascalCase?", answer: "camelCase starts with a lowercase letter (userName); PascalCase capitalises the first word too (UserName)." },
            { question: "When should I use snake_case or kebab-case?", answer: "snake_case is common for Python variables and database columns; kebab-case for URLs, CSS classes and file names. CONSTANT_CASE is used for constants and environment variables." },
            { question: "Is my text uploaded?", answer: "No. It is converted in your browser tab." },
        ],
        relatedHrefs: ["/word-counter", "/url-encoder", "/base64"],
    },

    "/base64": {
        toolName: "Base64 Encoder and Decoder",
        pagePath: "/base64",
        what: "This tool encodes text to Base64 and decodes Base64 back to text, with full UTF-8 support so accented letters, non-Latin scripts and emoji survive the round trip. Decoding also accepts the URL-safe alphabet (- and _) and missing = padding, as used in JWTs and data URLs. Everything runs in your browser.",
        steps: [
            "Paste the text or the Base64 string into the input box.",
            "Choose Encode or Decode.",
            "Click Convert.",
            "Copy the result from the output box.",
        ],
        errors: [
            { title: "That is not valid base64", description: "The input has characters outside the Base64 alphabet, such as spaces in the middle or stray quotes. Paste only the encoded value." },
            { title: "Decoded text looks garbled", description: "The data is binary (an image, a zip or encrypted bytes), not text. It decoded correctly but cannot be shown as readable text." },
        ],
        faqs: [
            { question: "Is Base64 encryption?", answer: "No. Base64 is an encoding that anyone can reverse. Never use it to hide passwords or secrets." },
            { question: "Does it support URL-safe Base64?", answer: "Yes for decoding: - and _ are read as + and /, and missing padding is added. Encoding produces standard Base64." },
            { question: "Why is the encoded text longer?", answer: "Base64 turns every 3 bytes into 4 characters, so output is about a third larger than the input." },
        ],
        relatedHrefs: ["/url-encoder", "/hash-generator", "/html-entity-encoder", "/json-formatter"],
    },

    "/hash-generator": {
        toolName: "Hash Generator",
        pagePath: "/hash-generator",
        what: "The Hash Generator computes SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text with the Web Crypto API built into your browser, shown as a lowercase hexadecimal string. Use it to check a checksum, compare two pieces of text, or create a test value for code. The text is UTF-8 encoded and never leaves your device.",
        steps: [
            "Paste or type the text to hash.",
            "Choose the algorithm: SHA-1, SHA-256 (default), SHA-384 or SHA-512.",
            "Click Hash.",
            "Copy the hexadecimal hash from the result box.",
        ],
        errors: [
            { title: "The hash does not match another tool", description: "Any difference in the input changes the hash completely, including a trailing newline or space, Windows line endings, or a different text encoding. Check that the input is byte-for-byte identical." },
        ],
        faqs: [
            { question: "Which algorithm should I use?", answer: "SHA-256 for almost everything. SHA-1 is broken for security uses and is only here for legacy checksums." },
            { question: "Can I hash a file?", answer: "This tool hashes text. To verify a download, use your operating system's command, for example sha256sum on Linux or Get-FileHash in PowerShell." },
            { question: "Can I hash passwords with SHA-256?", answer: "Not for storage. Passwords need a slow, salted algorithm such as bcrypt, scrypt or Argon2. Plain SHA hashes are too fast to resist guessing." },
            { question: "Is MD5 supported?", answer: "No. MD5 is not in the browser's Web Crypto API and is unsafe for security. Use SHA-256." },
        ],
        relatedHrefs: ["/base64", "/signature", "/password", "/crypto"],
    },

    "/url-encoder": {
        toolName: "URL Encoder and Decoder",
        pagePath: "/url-encoder",
        what: "The URL Encoder percent-encodes text so it is safe to use in a URL query string or path segment, and decodes percent-encoded text back to readable form. Encoding uses encodeURIComponent, so spaces, &, =, ?, / and non-ASCII characters are escaped, which is what you want for query parameter values. It runs in your browser.",
        steps: [
            "Paste the text or the encoded URL into the input box.",
            "Click Encode to percent-encode it, or Decode to turn %XX sequences back into characters.",
            "Copy the result.",
        ],
        errors: [
            { title: "That is not a valid encoded URL", description: "A % sign is not followed by two hex digits, or the escapes form invalid UTF-8. Fix or remove the broken % sequence and decode again." },
            { title: "The whole URL got encoded", description: "Encode only the values you put into a URL, not the full address, or its :// and / characters will be escaped too." },
        ],
        faqs: [
            { question: "What is URL encoding?", answer: "Replacing characters that are not allowed or have special meaning in URLs with % followed by their byte value in hex. For example, a space becomes %20." },
            { question: "Why does a space become %20 and not +?", answer: "%20 is the standard encoding everywhere in a URL. + means a space only in HTML form data." },
            { question: "Is my text sent anywhere?", answer: "No. Encoding and decoding happen in your browser tab." },
        ],
        relatedHrefs: ["/base64", "/html-entity-encoder", "/api-client", "/qr"],
    },

    "/zip-extractor": {
        toolName: "ZIP Extractor",
        pagePath: "/zip-extractor",
        what: "The ZIP Extractor opens a .zip archive in your browser and downloads each file inside it. It is handy on a computer where you cannot install software, or for a quick look at an archive. The archive is unpacked with fflate on your device and is never uploaded.",
        steps: [
            "Drop a .zip file on the page or click Choose file.",
            "Click Extract.",
            "Allow multiple downloads if your browser asks; each file in the archive downloads separately.",
        ],
        errors: [
            { title: "The browser blocks some downloads", description: "Browsers ask before a page downloads many files at once. Allow multiple downloads for this site and try again." },
            { title: "The archive cannot be read", description: "Password-protected zips and other formats such as RAR or 7z are not supported." },
        ],
        faqs: [
            { question: "Are my files uploaded?", answer: "No. The zip is unpacked in your browser tab." },
            { question: "Can I create a zip too?", answer: "Yes, with the ZIP Maker tool." },
        ],
        relatedHrefs: ["/zip-maker", "/split-pdf", "/merge-pdf"],
    },

    "/bold-text-generator": {
        toolName: "Bold Text Generator",
        pagePath: "/bold-text-generator",
        what: "The Bold Text Generator turns ordinary letters and numbers into Unicode Mathematical Bold characters, in a serif (𝐀𝐛𝐜) or sans-serif (𝗔𝗯𝗰) style. Because the result is made of real Unicode characters rather than formatting, it stays bold when you paste it into places that don't support styling, such as social media bios, posts, comments and usernames. Letters A–Z, a–z and digits 0–9 are converted; punctuation, spaces, emoji and accented letters are kept exactly as typed.",
        steps: [
            "Type or paste your text into the Text box.",
            "Choose Bold serif or Bold sans serif in the Style menu.",
            "Read the converted result in the Bold text box as you type.",
            "Press Copy and paste the bold text wherever you need it.",
            "Press Clear to start again with new text.",
        ],
        errors: [
            { title: "Some characters are not bold", description: "Only the 26 basic Latin letters and the digits 0–9 have bold Unicode equivalents. Accented letters (é, ñ), other alphabets, punctuation and emoji are left unchanged on purpose." },
            { title: "Could not copy", description: "Some browsers block clipboard access in private windows or on insecure pages. Select the text in the Bold text box and copy it with Ctrl+C or Cmd+C instead." },
        ],
        faqs: [
            { question: "Will the bold text work on Instagram, X or LinkedIn?", answer: "Usually, yes. The characters are standard Unicode, so any app that displays Unicode shows them. A few fonts lack these symbols and show empty boxes instead." },
            { question: "Is Unicode bold text accessible?", answer: "Not always. Screen readers may read each character by its Unicode name or skip it, so avoid using it for important information or whole paragraphs." },
            { question: "Can search engines read the bold text?", answer: "Search engines treat these as different characters from normal letters, so a word written in Unicode bold may not match searches for that word. Keep key words in plain text." },
            { question: "Is my text sent anywhere?", answer: "No. The conversion is a simple character mapping that runs in your browser; nothing is uploaded." },
        ],
        relatedHrefs: ["/cursive-text-generator", "/bubble-text-generator", "/case-converter", "/word-counter"],
    },

    "/cursive-text-generator": {
        toolName: "Cursive Text Generator",
        pagePath: "/cursive-text-generator",
        what: "The Cursive Text Generator converts plain text into Unicode script and calligraphy-style characters: Mathematical Script (𝒜𝒷𝒸), Bold Script (𝓐𝓫𝓬), Italic Serif, Bold Italic and Gothic Fraktur. Each style is a set of real Unicode characters, so the result keeps its look when pasted into bios, captions, messages and usernames that don't allow formatting. You can compare every style at once, change the letter case and turn digits bold.",
        steps: [
            "Type or paste your text into the input box.",
            "Pick a style, or scan the live comparison to see your text in every style at once.",
            "Optionally change the case (keep as typed, Title Case, lower case or UPPER CASE) and choose whether digits turn bold.",
            "Copy the style you like with one click.",
            "Download the result as a .txt file if you want to keep it.",
        ],
        errors: [
            { title: "Some letters look plain", description: "Not every character has a script version. Punctuation, emoji, accented letters and other alphabets are kept unchanged." },
            { title: "Boxes or question marks after pasting", description: "The app or font you pasted into doesn't include these Unicode symbols. Try a different style; Bold Script and Bold Italic are the most widely supported." },
        ],
        faqs: [
            { question: "Is this a real cursive font?", answer: "No. It swaps each letter for a look-alike Unicode character, which is why it works in places where you can't choose a font." },
            { question: "Can screen readers read cursive Unicode text?", answer: "Often not well. Some read the characters one by one by their Unicode names, so keep important text in plain letters." },
            { question: "Which style works on the most platforms?", answer: "Bold Script and Bold Italic display on most modern phones and browsers. Gothic Fraktur is the most likely to show as boxes on older devices." },
            { question: "Does my text leave my device?", answer: "No. All conversion happens in your browser tab." },
        ],
        relatedHrefs: ["/bold-text-generator", "/bubble-text-generator", "/case-converter"],
    },

    "/robots-txt-generator": {
        toolName: "Robots.txt Generator",
        pagePath: "/robots-txt-generator",
        what: "The Robots.txt Generator builds a valid robots.txt file that tells search engine crawlers which parts of your site they may visit. You set a user agent (* for all crawlers, or a name such as Googlebot), list the paths to allow and disallow, and optionally add your sitemap URL. The tool checks every line as you type, so the file you copy or download follows the robots.txt standard (RFC 9309).",
        steps: [
            "Enter the crawler in User agent: * for every crawler, or a name like Googlebot.",
            "Add the paths to allow and to disallow, one per line, each starting with /.",
            "Optionally enter the full URL of your XML sitemap.",
            "Check the generated file in the robots.txt box.",
            "Copy it, or download robots.txt and upload it to the root of your site (https://example.com/robots.txt).",
        ],
        errors: [
            { title: "Paths must start with / and contain no spaces or #", description: "Each Allow or Disallow line must be a path on your site, such as /private or /*.pdf$. Remove the domain, spaces and anything after #." },
            { title: "Enter an absolute HTTP or HTTPS sitemap URL", description: "The sitemap line needs a complete address such as https://example.com/sitemap.xml, without a username, password or #fragment." },
            { title: "Enter * or a crawler name", description: "The user agent may only contain letters, numbers, hyphens and underscores, or be a single *." },
        ],
        faqs: [
            { question: "What happens if I leave every path empty?", answer: "The file contains an empty Disallow: line, which allows crawlers to visit the whole site." },
            { question: "Does robots.txt keep a page out of Google?", answer: "No. It stops crawling, not indexing; a blocked page can still be listed if other sites link to it. Use a noindex meta tag on a crawlable page to keep it out of search results." },
            { question: "Can I use wildcards?", answer: "Yes. * matches any sequence of characters and $ marks the end of a URL, for example Disallow: /*.pdf$. Major search engines support both." },
            { question: "Where do I put the file?", answer: "At the root of your domain, so it loads at https://your-site.com/robots.txt. Crawlers don't look for it in subfolders." },
        ],
        relatedHrefs: ["/gitignore-generator", "/html-validator", "/url-encoder"],
    },

    "/ascii-table": {
        toolName: "ASCII Table",
        pagePath: "/ascii-table",
        what: "The ASCII Table lists all 128 standard 7-bit ASCII characters (codes 0–127) with their decimal, hexadecimal, octal and binary values, C and JavaScript escape sequences and HTML entities. You can filter by category (control characters, digits, letters, punctuation) and look up any entry by the character itself, by its code in any base (65, 0x41, 0b01000001, 0o101) or by a control mnemonic such as LF, NUL or ESC.",
        steps: [
            "Browse the full table, or pick a category to narrow it down.",
            "Type a character, a code (65, 0x41, 0b01000001 or 0o101) or a mnemonic (LF, ESC) to look it up.",
            "Read every representation of the character in its row.",
            "Copy the table as TSV for a spreadsheet, or download it as CSV.",
        ],
        errors: [
            { title: "Code out of range", description: "ASCII only covers codes 0–127. Values above 127 belong to extended or Unicode character sets, which this table doesn't include." },
            { title: "Nothing matches", description: "Check the prefix of the number: 0x for hexadecimal, 0b for binary and 0o for octal. A plain number is read as decimal." },
        ],
        faqs: [
            { question: "What is the difference between ASCII and Unicode?", answer: "ASCII defines 128 characters. Unicode includes all of them with the same codes and adds over a hundred thousand more, so every ASCII character is also a Unicode character." },
            { question: "What are control characters?", answer: "Codes 0–31 and 127 are non-printing control codes, such as LF (line feed, 10), CR (carriage return, 13) and ESC (escape, 27). They are shown with their mnemonics." },
            { question: "Is extended ASCII (128–255) included?", answer: "No. Codes 128–255 differ between code pages, so the table sticks to the 7-bit standard." },
            { question: "Does the lookup work offline?", answer: "Yes. The table is built into the page, so nothing is fetched or uploaded." },
        ],
        relatedHrefs: ["/html-entity-encoder", "/url-encoder", "/base64", "/hash-generator"],
    },

    "/gitignore-generator": {
        toolName: "Gitignore Generator",
        pagePath: "/gitignore-generator",
        what: "The Gitignore Generator builds a .gitignore file for your project by combining 24 built-in templates, including Node.js, Python, Java, Go, Rust, Next.js, Docker, VS Code, macOS, Windows and Linux, with your own rules. Duplicate patterns are removed automatically, each template gets its own section header, and you can sort the rules alphabetically before copying or downloading the file.",
        steps: [
            "Select the templates for your languages, frameworks, editors and operating systems.",
            "Add any custom patterns, one per line.",
            "Choose whether to keep section headers and sort the rules.",
            "Review the combined .gitignore in the preview.",
            "Copy it, or download .gitignore and save it in the root of your repository.",
        ],
        errors: [
            { title: "Files are still tracked after adding them to .gitignore", description: ".gitignore only affects untracked files. Stop tracking a committed file with git rm --cached <file>, then commit." },
            { title: "The downloaded file is named gitignore", description: "Some browsers strip the leading dot. Rename the file to .gitignore before committing it." },
        ],
        faqs: [
            { question: "Can I combine several templates?", answer: "Yes. Pick as many as you need; patterns that appear in more than one template are kept only once." },
            { question: "Does a pattern ending in / match files?", answer: "No. A trailing slash matches only directories, so build/ ignores the build folder but not a file named build." },
            { question: "How do I make an exception to a rule?", answer: "Add a line starting with !, for example !.env.example after .env*, to keep that file tracked." },
            { question: "Is my project information uploaded?", answer: "No. The templates are bundled with the page and the file is assembled in your browser." },
        ],
        relatedHrefs: ["/git-command-reference", "/robots-txt-generator", "/json-formatter"],
    },

    "/html-entity-encoder": {
        toolName: "HTML Entity Encoder",
        pagePath: "/html-entity-encoder",
        what: "The HTML Entity Encoder converts special characters into HTML entities so text displays correctly and safely inside HTML. It can output named entities (&amp;, &copy;), decimal (&#38;) or hexadecimal (&#x26;) references, and handles quotes and Unicode symbols, including emoji made of surrogate pairs. Scope options let you encode only the HTML special characters, only non-ASCII characters or everything, and existing entities can be left untouched.",
        steps: [
            "Paste the text or HTML snippet you want to encode.",
            "Choose the entity format: named, decimal or hexadecimal.",
            "Choose the scope: HTML special characters, non-ASCII characters, or all characters.",
            "Decide whether quotes are encoded and whether existing entities are preserved.",
            "Copy the encoded result.",
        ],
        errors: [
            { title: "Entities are encoded twice (&amp;amp;)", description: "The input already contained entities. Turn on preserving existing entities so &amp; and &#169; are kept as they are." },
            { title: "No named entity for a character", description: "Many Unicode symbols have no named entity. The encoder falls back to a numeric reference, which every browser understands." },
        ],
        faqs: [
            { question: "Which characters must be encoded in HTML?", answer: "& and < always in text; > is recommended; and \" or ' inside attribute values that use the same quote. Encoding them prevents the browser from reading text as markup." },
            { question: "Does encoding entities prevent XSS?", answer: "Encoding output for the right context is one important defence, but secure apps also need context-aware escaping in attributes, URLs and scripts, plus a Content Security Policy." },
            { question: "Named, decimal or hexadecimal: which should I use?", answer: "All three display the same. Named entities are easiest to read; numeric references work for every character." },
            { question: "Is my text uploaded?", answer: "No. Encoding happens in your browser tab." },
        ],
        relatedHrefs: ["/url-encoder", "/base64", "/html-formatter", "/ascii-table"],
    },

    "/code-to-image": {
        toolName: "Code To Image",
        pagePath: "/code-to-image",
        what: "Code To Image turns source code into a polished, syntax-highlighted image for slides, documentation and social posts. It detects the language automatically, offers 8 colour themes, gradient or transparent backdrops, macOS, minimal or frameless window styles, line numbers and highlighted lines, and exports PNG, SVG, WebP or JPEG at 1×, 2× or 3× scale.",
        steps: [
            "Paste your code into the editor; the language is detected automatically, or choose it yourself.",
            "Pick a theme, backdrop and window style.",
            "Turn on line numbers and list any lines to highlight, such as 3-5,8.",
            "Choose the export format and scale.",
            "Download the image, or copy it straight to the clipboard.",
        ],
        errors: [
            { title: "Code exceeds the character limit", description: "Very long snippets make large, slow images. Trim the code to the part you want to show." },
            { title: "Copy image is not available", description: "Copying images needs clipboard support that some browsers lack. Download the PNG instead." },
        ],
        faqs: [
            { question: "Which format should I choose?", answer: "PNG for crisp sharing, SVG for documents that need to scale, WebP for smaller files on the web, and JPEG when a tool doesn't accept the others." },
            { question: "Why use 2× or 3× scale?", answer: "Higher scales render more pixels, so text stays sharp on high-resolution screens and in slides." },
            { question: "Can I make the background transparent?", answer: "Yes. Choose the transparent backdrop and export as PNG, SVG or WebP. JPEG doesn't support transparency." },
            { question: "Is my code uploaded?", answer: "No. Highlighting and rendering happen in your browser." },
        ],
        relatedHrefs: ["/html-formatter", "/json-formatter", "/editor"],
    },

    "/social-character-counter": {
        toolName: "Social Character Counter",
        pagePath: "/social-character-counter",
        what: "Social Character Counter checks your draft against real character and grapheme limits for X/Twitter (280 weighted chars with 23-char t.co URLs), Bluesky (300 Unicode graphemes), Meta Threads (500), Mastodon (500), Instagram (2,200), LinkedIn (3,000), TikTok (4,000), and YouTube Titles/Descriptions right in your browser. It also tracks hashtags, mentions, links, UTF-8 bytes, and preview truncation folds.",
        steps: [
            "Paste or type your social post or caption into the text box, or load a sample draft.",
            "Inspect top-level totals (characters, no-space characters, graphemes, words, hashtags, mentions, URLs, and UTF-8 bytes).",
            "Check each platform card for remaining space, over-limit alerts, or \"See more\" fold warnings.",
            "Copy your edited post, copy the multi-platform count summary, or download social-character-report.txt.",
        ],
        errors: [
            { title: "Over platform character limit", description: "Highlighted in red whenever your draft exceeds a network's cap so you can trim copy for that target before publishing." },
            { title: "Instagram hashtag limit warning", description: "Shown when a caption contains more than 30 hashtags, which Instagram rejects when posting." },
        ],
        faqs: [
            { question: "Why is my X/Twitter count smaller than the raw character count?", answer: "X/Twitter shortens every http/https link to 23 characters via t.co, so long URLs only count as 23 weighted characters toward your 280-character post budget." },
            { question: "Why does Bluesky use graphemes instead of UTF-16 code units?", answer: "Bluesky measures post length in Unicode grapheme clusters (300 max), meaning multi-code-point emoji like family or flag sequences count as 1 character rather than 4–11 code units." },
            { question: "Does my draft text leave the browser?", answer: "No. Every metric and platform check runs 100% locally in JavaScript." },
        ],
        relatedHrefs: ["/youtube-chapters-formatter", "/word-counter", "/bold-text-generator"],
    },

    "/thread-splitter": {
        toolName: "Thread Splitter",
        pagePath: "/thread-splitter",
        what: "Thread Splitter turns long essays, release notes, or scripts into numbered posts formatted for X/Twitter (280 chars), Bluesky (300 chars), Meta Threads (500 chars), Mastodon (500 chars), or any custom character limit directly in your browser. It reserves exact space for 1/N thread counters before splitting on sentence boundaries, supports manual `---` breakpoints, and accounts for X/Twitter's 23-character t.co URL shortening.",
        steps: [
            "Paste your long-form draft into the editor, or load one of the built-in samples.",
            "Choose a target platform preset (X/Twitter, Bluesky, Threads, Mastodon) or set a custom character limit.",
            "Select post numbering placement (end, start, or none) and split mode (Smart, per-paragraph, or manual `---` dividers).",
            "Copy individual posts one by one as you publish, copy the full thread, or download thread-posts.txt.",
        ],
        errors: [
            { title: "Manual post exceeds character limit", description: "Shown in Manual split mode when a section between `---` markers is longer than the selected platform cap. Split the section with another `---` line or switch back to Smart mode." },
            { title: "Custom character limit must be between 40 and 10,000", description: "Raised when Custom limit is below 40 characters or above 10,000 characters." },
        ],
        faqs: [
            { question: "Does post numbering push a chunk over the 280-character limit?", answer: "No. In Smart and Paragraph modes, Thread Splitter reserves room for the longest index marker (for example `12/12`) before packing sentences so every generated post fits inside the chosen limit." },
            { question: "Can I choose exact split points myself?", answer: "Yes. Put `---` on its own line wherever you want a forced break — Smart mode respects manual dividers first, and Manual mode splits exclusively on `---`." },
            { question: "How does X/Twitter handle links in a thread?", answer: "X wraps every http/https link to 23 characters via t.co regardless of actual URL length. Keep 'Count URLs as 23 chars' enabled for X threads." },
        ],
        relatedHrefs: ["/youtube-chapters-formatter", "/word-counter", "/find-and-replace"],
    },

    "/youtube-chapters-formatter": {
        toolName: "Youtube Chapters Formatter",
        pagePath: "/youtube-chapters-formatter",
        what: "Youtube Chapters Formatter cleans messy editing timestamps into properly formatted YouTube video chapters right in your browser. It parses bracketed or dashed timestamps, trailing timestamps, and hour-long timestamps, lets you shift all markers forward or backward by a fixed offset, sorts chapters chronologically, and checks YouTube's requirements (starting at 0:00, at least 3 chapters, and at least 10 seconds per chapter).",
        steps: [
            "Paste your raw timestamps and chapter titles into the input editor, or load one of the built-in samples.",
            "Choose your preferred separator (space, dash, pipe, or em dash) and timestamp format (auto, zero-padded MM:SS, or H:MM:SS).",
            "Optionally enter a positive or negative second offset after trimming an intro, or supply total video duration to check the final chapter length.",
            "Review the validation checklist and chapter timeline table, then copy the formatted chapters or download youtube-chapters.txt.",
        ],
        errors: [
            { title: "YouTube requires the first chapter to start at 0:00", description: "YouTube ignores video chapters unless the very first timestamp is 0:00. Enable 'Auto-insert 0:00 Intro if missing' or adjust your first row to 0:00." },
            { title: "Chapter shorter than 10 seconds", description: "YouTube requires every chapter interval to last at least 10 seconds. Merge short intervals or adjust adjacent timestamps." },
            { title: "Applying offset puts timestamp before 0:00", description: "Raised when a negative second shift pushes a timestamp below 0:00. Reduce the negative shift or remove pre-roll entries before formatting." },
        ],
        faqs: [
            { question: "What rules does YouTube require for video chapters to appear?", answer: "Your description must include a timestamp starting at 0:00, contain at least three timestamps in ascending chronological order, and each chapter must be at least 10 seconds long." },
            { question: "Can I shift all timestamps if I trimmed the start of my video?", answer: "Yes. Enter a negative or positive integer in 'Shift offset (seconds)' to adjust every timestamp in one step." },
            { question: "Are my video notes or timestamps uploaded anywhere?", answer: "No. Everything is parsed, formatted, and validated locally inside your browser." },
        ],
        relatedHrefs: ["/word-counter", "/find-and-replace", "/time-calculator"],
    },

    "/graphql-formatter": {
        toolName: "Graphql Formatter",
        pagePath: "/graphql-formatter",
        what: "Graphql Formatter parses and reformats GraphQL queries, mutations, subscriptions, fragments, and SDL schemas in your browser. Pick 2-space, 4-space, or tab indentation and 60–120 column line wrapping, switch to Minify mode to strip comments and optional commas while preserving strings and block strings, inspect operation/definition counts, and spot syntax errors with exact line and column numbers.",
        steps: [
            "Paste a GraphQL query, mutation, fragment, or SDL schema into the input box, or load a sample or local .graphql file.",
            "Choose Format (Pretty) to indent and wrap fields, or Minify (Compact) to compress the document.",
            "Set your preferred indentation (2 spaces, 4 spaces, or tab) and line width (60–120 columns) when formatting.",
            "Check the formatted preview and operation/definition counts, or fix any syntax error highlighted by line and column.",
            "Copy the formatted GraphQL or download it as a .graphql file.",
        ],
        errors: [
            { title: "GraphQL syntax error at line X, column Y", description: "Raised when braces, parentheses, arguments, or type definitions are malformed. Jump to the reported line and column to close the block or fix the token." },
            { title: "GraphQL input exceeds 500,000 characters", description: "Large schema dumps above 500 KB are rejected so the browser stays responsive. Split the schema into smaller modules before formatting." },
        ],
        faqs: [
            { question: "Does it format both queries and GraphQL schemas (SDL)?", answer: "Yes. Queries, mutations, subscriptions, named/inline fragments, variables, directives, and SDL declarations (type, interface, input, enum, scalar, union) are all parsed and formatted cleanly." },
            { question: "What does Minify mode remove or keep?", answer: "Minify validates your GraphQL first, then strips # comments, redundant commas, and whitespace outside strings and triple-quoted block strings while keeping token boundaries intact." },
            { question: "Can I load a local .graphql or .gql file?", answer: "Yes. Click Load file to read a local .graphql, .gql, or .txt file under 512 KB straight into the editor." },
            { question: "Is my GraphQL query or schema uploaded anywhere?", answer: "No. All parsing, formatting, and minifying happen locally in your browser tab." },
        ],
        relatedHrefs: ["/json-formatter", "/yaml-formatter", "/html-formatter", "/api-client"],
    },

    "/extract-emails": {
        toolName: "Extract Emails",
        pagePath: "/extract-emails",
        what: "Extract Emails pulls every email address out of a block of text, such as a pasted document, an email thread, a web page or a spreadsheet export. It removes duplicates, can lowercase and sort the addresses, and lets you choose how they are separated, so you get a clean list ready to copy or download.",
        steps: [
            "Paste the text that contains email addresses into the Text box.",
            "Keep Remove duplicates on, and turn on Lowercase addresses if case doesn't matter to you.",
            "Choose the order and the separator for the list.",
            "Review the extracted email addresses.",
            "Copy the list or download it as a file.",
        ],
        errors: [
            { title: "No email addresses found in that text", description: "The text contains nothing shaped like name@domain.tld. Obfuscated addresses such as name [at] domain [dot] com aren't detected." },
            { title: "An address is cut short", description: "Addresses split across lines or with spaces inside can't be matched. Rejoin them in the input and extract again." },
        ],
        faqs: [
            { question: "Does it check that the addresses exist?", answer: "No. It only finds text in email format; it never contacts a mail server." },
            { question: "Can I use the list for marketing emails?", answer: "Only with the recipients' consent. Laws such as GDPR and CAN-SPAM restrict emailing people who haven't opted in." },
            { question: "Are duplicates detected regardless of case?", answer: "Turn on Lowercase addresses so Name@Example.com and name@example.com count as the same address." },
            { question: "Is the pasted text uploaded?", answer: "No. Extraction happens in your browser tab." },
        ],
        relatedHrefs: ["/email-list-cleaner", "/find-and-replace", "/word-counter"],
    },

    "/facebook-cover-image": {
        toolName: "Facebook Cover Image",
        pagePath: "/facebook-cover-image",
        what: "The Facebook Cover Image maker crops, zooms and pans a photo, or designs a banner from scratch, at the exact sizes Facebook uses: Profile and Page (851 × 315), Page HD (1640 × 624), Group (1640 × 856) and Event (1920 × 1005). Preview-only guides show the mobile safe zone and where the profile picture covers the banner, and you can add solid or gradient themes and text overlays before exporting PNG, JPEG or WebP at 1× or 2×.",
        steps: [
            "Choose the cover type: Profile/Page, Page HD, Group or Event.",
            "Upload a photo and zoom and drag it into place, or start from a solid or gradient theme.",
            "Add text and keep it inside the mobile safe-zone guide.",
            "Check that the profile picture area doesn't hide anything important.",
            "Export as PNG, JPEG or WebP at 1× or 2× and upload it to Facebook.",
        ],
        errors: [
            { title: "The file is empty or not an image", description: "Choose a JPEG, PNG or WebP photo. An empty or damaged file can't be opened." },
            { title: "Text is cut off on phones", description: "Facebook crops the sides of covers on mobile. Keep text and faces inside the safe-zone guide." },
        ],
        faqs: [
            { question: "What size is a Facebook cover photo?", answer: "Profile and Page covers display at 851 × 315 on desktop. Page HD at 1640 × 624 stays sharper on high-resolution screens." },
            { question: "Do the guides appear in the exported image?", answer: "No. The safe-zone and profile-picture guides are only shown in the preview." },
            { question: "PNG or JPEG?", answer: "PNG keeps text and logos crisp; JPEG gives smaller files for photos." },
            { question: "Are my photos uploaded?", answer: "No. Cropping and rendering happen in your browser." },
        ],
        relatedHrefs: ["/image-editor", "/image-color-picker", "/images-to-pdf"],
    },

    "/pdf-page-counter": {
        toolName: "PDF Page Counter",
        pagePath: "/pdf-page-counter",
        what: "The PDF Page Counter shows how many pages a PDF has and how large the file is, without opening it in a reader. Drop one file or several at once to get the page count and size of each, with combined totals across all of them, which is handy for print quotes, submission limits and invoices.",
        steps: [
            "Drop one or more PDF files onto the page, or choose them from your device.",
            "Read the page count and file size for each PDF.",
            "Check the combined total when you added several files.",
            "Copy the result for an email, quote or spreadsheet.",
        ],
        errors: [
            { title: "This PDF is empty", description: "The file has no content. Check that it downloaded completely and choose it again." },
            { title: "The PDF can't be read", description: "The file is damaged, isn't really a PDF, or is password-protected in a way that hides its page tree. Re-save it from the original app and try again." },
        ],
        faqs: [
            { question: "Can I count pages in many PDFs at once?", answer: "Yes. Add several files and you get each count plus the totals." },
            { question: "Does it count blank pages?", answer: "Yes. Every page in the document counts, whether or not it has content." },
            { question: "Are my PDFs uploaded?", answer: "No. Counting happens in your browser tab, so private documents stay on your device." },
        ],
        relatedHrefs: ["/pdf-page-dimensions", "/merge-pdf", "/split-pdf", "/pdf-to-text"],
    },

    "/pdf-to-text": {
        toolName: "PDF to Text",
        pagePath: "/pdf-to-text",
        what: "PDF to Text extracts the text embedded in a PDF, page by page in reading order, so you can search it, quote it or reuse it elsewhere. The extracted text appears in a preview that you can copy or download as a .txt file. It works with PDFs created from documents, such as exports from Word or Google Docs; scanned pages are images and contain no text to extract.",
        steps: [
            "Choose the PDF you want to extract text from.",
            "Wait while the text of every page is read in your browser.",
            "Review the extracted text in the preview.",
            "Copy the text, or download it as a .txt file.",
        ],
        errors: [
            { title: "No text found", description: "The PDF is probably a scan or contains only images. Run OCR (optical character recognition) on it first, then extract the text." },
            { title: "Copy failed", description: "Your browser blocked clipboard access. Select the extracted text and copy it manually." },
        ],
        faqs: [
            { question: "Will the formatting be kept?", answer: "No. The output is plain text: fonts, tables and images are dropped, and columns may be read line by line." },
            { question: "Can it read password-protected PDFs?", answer: "Only PDFs that open without a password. Remove the protection in a PDF reader first." },
            { question: "Is my PDF uploaded?", answer: "No. The text is extracted in your browser tab." },
        ],
        relatedHrefs: ["/pdf-page-counter", "/merge-pdf", "/word-counter"],
    },

    "/time-card-calculator": {
        toolName: "Time Card Calculator",
        pagePath: "/time-card-calculator",
        what: "The Time Card Calculator adds up shifts from a simple list, one per line with the date, clock-in, clock-out and optional unpaid break minutes. It totals net hours per day, splits daily overtime (after 8 hours by default) and weekly overtime (after 40 regular hours by default), can round each shift, and prices the card at your hourly rate with an overtime multiplier. Overnight shifts that end after midnight are handled automatically.",
        steps: [
            "Enter one shift per line: date, clock-in time, clock-out time and optional break minutes.",
            "Set the daily and weekly overtime thresholds if they differ from 8 and 40 hours.",
            "Choose a rounding rule if your employer rounds punches.",
            "Enter the hourly rate and overtime multiplier.",
            "Read the hours per day, regular and overtime totals and the pay, then copy the result.",
        ],
        errors: [
            { title: "A line can't be read", description: "Each line needs a date followed by two times. Use 24-hour times like 17:30 or include am/pm, and separate the parts with spaces or commas." },
            { title: "Negative or very long hours", description: "Check for a typo in a time. A clock-out earlier than the clock-in is treated as an overnight shift ending the next day." },
        ],
        faqs: [
            { question: "How is weekly overtime calculated?", answer: "Hours already counted as daily overtime don't count toward the weekly limit, so the same hour is never paid as overtime twice." },
            { question: "Are breaks paid?", answer: "Break minutes you enter are treated as unpaid and subtracted from that shift." },
            { question: "Does it follow my state's overtime law?", answer: "The thresholds are adjustable, but labour rules vary. Check local law or your employment contract for the exact rules." },
            { question: "Is my time data stored?", answer: "No. Everything is calculated in your browser tab." },
        ],
        relatedHrefs: ["/time-calculator", "/epoch-converter", "/word-counter"],
    },

    "/csv-to-xlsx": {
        toolName: "CSV to Excel",
        pagePath: "/csv-to-xlsx",
        what: "CSV to Excel converts comma-separated text into a real Excel workbook (.xlsx) that opens in Excel, Google Sheets, Numbers and LibreOffice. Paste the CSV and download the workbook; quoted fields that contain commas or line breaks are kept intact.",
        steps: [
            "Paste your CSV into the input box; the first row is usually the column headings.",
            "Check that each row has the same number of fields.",
            "Press the convert button to download table.xlsx.",
            "Open the workbook in Excel or upload it to Google Sheets.",
        ],
        errors: [
            { title: "Everything lands in one column", description: "The data is separated by semicolons or tabs, not commas. Convert the delimiter first, then paste it again." },
            { title: "Rows are misaligned", description: "A field contains a comma or line break without quotes around it. Wrap such fields in double quotes." },
        ],
        faqs: [
            { question: "Are leading zeros kept?", answer: "Values are written as they appear in the CSV; check columns like ZIP codes or IDs after opening, since spreadsheet apps may reformat numbers." },
            { question: "Can I convert Excel back to CSV?", answer: "Yes, with the Excel to CSV tool." },
            { question: "Is my data uploaded?", answer: "No. The workbook is built in your browser tab." },
        ],
        relatedHrefs: ["/xlsx-to-csv", "/excel-viewer", "/csv-viewer", "/json-formatter"],
    },

    "/xlsx-to-csv": {
        toolName: "Excel to CSV",
        pagePath: "/xlsx-to-csv",
        what: "Excel to CSV exports the sheets of an .xlsx workbook as CSV files. A workbook with one sheet downloads as a single CSV named after the sheet; a workbook with several sheets downloads as a zip containing one CSV per sheet, so no data is left behind.",
        steps: [
            "Choose the .xlsx workbook you want to convert.",
            "Press the convert button.",
            "Get the CSV for a single-sheet workbook, or sheets.zip with one CSV per sheet.",
            "Open the CSV in any spreadsheet app or import it into a database.",
        ],
        errors: [
            { title: "The file can't be read", description: "Only modern .xlsx workbooks are supported. Re-save older .xls files as .xlsx in Excel or LibreOffice first." },
            { title: "Formulas show values, not formulas", description: "CSV stores plain values, so each cell holds the last calculated result of its formula." },
        ],
        faqs: [
            { question: "What happens to formatting?", answer: "CSV has no formatting, colours, merged cells or charts; only cell values are exported." },
            { question: "Why did I get a zip file?", answer: "Your workbook has more than one sheet, and CSV can only hold one table, so each sheet becomes its own CSV." },
            { question: "Is my workbook uploaded?", answer: "No. It is read and converted in your browser tab." },
        ],
        relatedHrefs: ["/csv-to-xlsx", "/excel-viewer", "/excel-to-pdf", "/csv-viewer"],
    },

    "/excel-viewer": {
        toolName: "Excel Viewer",
        pagePath: "/excel-viewer",
        what: "The Excel Viewer opens an .xlsx workbook in your browser and shows each sheet as a table, without Excel or an account. Switch between sheets to read their contents, which is useful on a computer without Office or for a quick look at a file someone sent you.",
        steps: [
            "Choose the .xlsx workbook you want to open.",
            "Wait a moment while the workbook is read.",
            "Switch between sheets with the buttons above the table.",
            "Scroll the table to read the rows.",
        ],
        errors: [
            { title: "The workbook can't be opened", description: "The file may be an older .xls file, password-protected or damaged. Save it as .xlsx without a password and try again." },
            { title: "Formulas show results only", description: "The viewer displays the stored value of each cell, not the formula behind it." },
        ],
        faqs: [
            { question: "Can I edit the workbook?", answer: "No, the viewer is read-only. Use Excel to CSV to get editable data." },
            { question: "Are charts and images shown?", answer: "No. Only cell values are displayed." },
            { question: "Is the file uploaded?", answer: "No. The workbook is opened in your browser tab and nothing is sent to a server." },
        ],
        relatedHrefs: ["/xlsx-to-csv", "/excel-to-pdf", "/csv-to-xlsx", "/csv-viewer"],
    },

    "/excel-to-pdf": {
        toolName: "Excel to PDF",
        pagePath: "/excel-to-pdf",
        what: "Excel to PDF prints a CSV file or an Excel sheet as a PDF table, ready to share, email or archive. The table is laid out across pages automatically so anyone can read it without a spreadsheet app.",
        steps: [
            "Choose the .xlsx workbook or .csv file.",
            "Press the convert button.",
            "Download the PDF and check the table.",
            "Share or print the PDF.",
        ],
        errors: [
            { title: "The file can't be read", description: "Use a .csv file or a modern .xlsx workbook. Re-save older .xls files as .xlsx first." },
            { title: "Columns are very narrow", description: "Wide sheets with many columns are squeezed to fit the page. Remove columns you don't need and convert again." },
        ],
        faqs: [
            { question: "Is cell formatting kept?", answer: "No. The PDF shows cell values in a plain table; colours, fonts and charts aren't carried over." },
            { question: "Can I convert CSV files too?", answer: "Yes. Both .csv and .xlsx files are accepted." },
            { question: "Is my spreadsheet uploaded?", answer: "No. The PDF is created in your browser tab." },
        ],
        relatedHrefs: ["/excel-viewer", "/xlsx-to-csv", "/merge-pdf", "/images-to-pdf"],
    },

    "/zip-maker": {
        toolName: "Zip Maker",
        pagePath: "/zip-maker",
        what: "Zip Maker packs files into a single .zip archive in your browser. Add as many files as you like and download archive.zip, which every operating system can open without extra software. It is a quick way to bundle files for email or upload without installing an archiver.",
        steps: [
            "Add the files you want to include.",
            "Check the list of files to be archived.",
            "Press the button to create and download archive.zip.",
            "Send or upload the zip; the recipient can open it with the built-in tools on Windows, macOS or Linux.",
        ],
        errors: [
            { title: "Add a file first", description: "The archive needs at least one file. Choose or drop files, then create the zip again." },
            { title: "The browser runs out of memory", description: "Very large files are held in memory while zipping. Split the job into several smaller archives." },
        ],
        faqs: [
            { question: "Can I password-protect the zip?", answer: "Not with this tool. Archives are created without encryption." },
            { question: "Can I add folders?", answer: "Add the files themselves; they are stored at the top level of the archive." },
            { question: "Are my files uploaded?", answer: "No. The archive is built in your browser tab and downloaded straight to your device." },
            { question: "How do I open a zip?", answer: "Double-click it on most systems, or use the Zip Extractor tool." },
        ],
        relatedHrefs: ["/zip-extractor", "/merge-pdf", "/images-to-pdf"],
    },

    "/video-to-mp3": {
        toolName: "Video To MP3",
        pagePath: "/video-to-mp3",
        what: "Video To MP3 extracts audio from video or audio files and encodes a real MP3 track directly in your browser. Choose a constant bitrate from 64 to 320 kbps, keep stereo or downmix to mono, trim a start and end range, optionally peak-normalize quiet audio to -1 dBFS, and preview the encoded MP3 player before downloading.",
        steps: [
            "Drop a video or audio file (MP4, WebM, MOV, MKV, WAV, M4A, OGG, FLAC, MP3) onto the page or click to choose one.",
            "Pick an MP3 bitrate (192 kbps default) and audio channel mode (Auto, Stereo, or Mono).",
            "Optionally enter start and end trim times in seconds or turn on peak normalization.",
            "Click Convert to MP3 to decode and encode the audio track inside a Web Worker with live progress.",
            "Listen to the encoded MP3 preview player and click Download to save the .mp3 file.",
        ],
        errors: [
            { title: "Could not extract an audio track from this file", description: "Either the video has no audio stream, or the file uses an audio codec your browser cannot decode. Try converting to WebM or MP4 (H.264/AAC) first." },
            { title: "End time must be strictly after the start time", description: "Check the Start time and End time inputs in seconds so the start timestamp comes before the end timestamp and stays within the media duration." },
        ],
        faqs: [
            { question: "Does Video To MP3 upload my video to a server?", answer: "No. Decoding runs via the Web Audio API and MP3 frame encoding runs in a local Web Worker inside your browser tab." },
            { question: "Which MP3 bitrates are supported?", answer: "You can choose 64, 96, 128, 192, 256, or 320 kbps constant bitrate MP3 output." },
            { question: "Can I extract just part of a video as MP3?", answer: "Yes. Enter Start time and End time in seconds before clicking Convert to MP3." },
            { question: "Why does conversion fail on some MOV or MKV files?", answer: "Browsers only decode codecs they natively support. If your browser cannot decode an exotic codec like AC-3 or DTS, convert the track with a desktop tool first." },
        ],
        relatedHrefs: ["/video-converter", "/stereo-mono-converter", "/video-to-gif"],
    },

    "/pdf-page-dimensions": {
        toolName: "PDF Page Dimensions",
        pagePath: "/pdf-page-dimensions",
        what: "PDF Page Dimensions lists the width and height of every page in a PDF, in points and millimetres, with its orientation, rotation and paper size. Use it to check a file before printing or submitting it, or to find the one landscape or Letter-sized page in an A4 document. The PDF is read in your browser and never uploaded.",
        steps: [
            "Drop a PDF on the page or choose one from your device.",
            "Click Show page dimensions.",
            "Read the table: page number, size in points and millimetres, paper, orientation and rotation.",
            "Click Copy report to copy the table, or Download CSV to save it as a spreadsheet.",
        ],
        errors: [
            { title: "The paper says Custom", description: "The page does not match A3, A4, A5, Letter, Legal or Tabloid. The exact size is still shown in points and millimetres." },
            { title: "Orientation looks wrong when printed", description: "Rotation shows the page's /Rotate value. A portrait page rotated by 90 degrees prints as landscape." },
            { title: "Could not copy the report", description: "The browser blocked clipboard access. Select the text in the table and copy it manually, or use Download CSV." },
        ],
        faqs: [
            { question: "Which paper sizes does it recognise?", answer: "A3, A4, A5, Letter, Legal and Tabloid. Any other size is labelled Custom." },
            { question: "What is a PDF point?", answer: "1/72 of an inch. An A4 page is about 595 × 842 points, or 210 × 297 mm." },
            { question: "Is my PDF uploaded?", answer: "No. The file is read in this browser tab only." },
        ],
        relatedHrefs: ["/pdf-page-counter", "/rotate-pdf", "/split-pdf"],
    },

    "/image-color-picker": {
        toolName: "Image Color Picker",
        pagePath: "/image-color-picker",
        what: "Image Color Picker shows an image and gives you the hex colour of any pixel you click. It can also give the centre pixel, the average colour or the dominant colour of the whole image, which is useful for matching a brand colour or building a palette from a photo. The image is read in your browser and never uploaded.",
        steps: [
            "Drop a PNG, JPEG, WebP or GIF image on the page, or click Choose an image.",
            "Click any pixel in the preview to pick its colour.",
            "Or use the buttons for the centre pixel, average colour or dominant colour.",
            "Click Copy hex to copy the value.",
        ],
        errors: [
            { title: "Could not read this image", description: "The file is not an image the browser can decode. Try a PNG, JPEG or WebP file." },
            { title: "Could not copy", description: "The browser blocked clipboard access. Select the hex value and copy it manually." },
        ],
        faqs: [
            { question: "How is the dominant colour found?", answer: "Pixels are grouped into buckets of similar colours, the largest bucket wins, and its colours are averaged into one hex value." },
            { question: "What is the difference between average and dominant?", answer: "Average mixes every pixel, so a photo often averages to a muddy grey or brown. Dominant is the colour that covers the most area." },
            { question: "Is my image uploaded?", answer: "No. It is decoded in this tab only." },
        ],
        relatedHrefs: ["/image-color-blindness-preview", "/image-editor", "/halftone-effect"],
    },

    "/image-combiner": {
        toolName: "Image Combiner",
        pagePath: "/image-combiner",
        what: "Image Combiner joins two images into one PNG: side by side, stacked top to bottom, or with the second image laid over the first. Use it for before-and-after comparisons, joining two screenshots, or a simple watermark. The images are combined in your browser and never uploaded.",
        steps: [
            "Drop two images on the page or click Choose images. The first goes on the left or on top.",
            "Choose a Layout: Side by side, Stacked (top to bottom) or Overlay.",
            "Set the gap between images in pixels, or the second image's opacity for Overlay.",
            "Click Combine images, check the preview, then download the PNG.",
        ],
        errors: [
            { title: "Image Combiner joins two images", description: "It takes exactly two images. Remove one to add another." },
            { title: "Only image files can be combined", description: "Other file types were skipped. Use PNG, JPEG or WebP." },
            { title: "These settings cannot be used", description: "Use a whole-number gap from 0 to 1000 pixels and an opacity from 0 to 100." },
        ],
        faqs: [
            { question: "What if the images are different sizes?", answer: "Each image keeps its own size. The canvas grows to fit both, the smaller image is centred, and any empty space stays transparent in the PNG." },
            { question: "Can I combine more than two images?", answer: "Not here. Use the Sprite Sheet Generator to arrange many images in a grid." },
            { question: "Are my images uploaded?", answer: "No. They are combined in this tab only." },
        ],
        relatedHrefs: ["/sprite-sheet-generator", "/image-editor", "/images-to-pdf"],
    },

    "/sprite-sheet-generator": {
        toolName: "Sprite Sheet Generator",
        pagePath: "/sprite-sheet-generator",
        what: "Sprite Sheet Generator packs several images into one PNG grid, in the order you add them. Game developers use sprite sheets for animation frames, and web developers use them to load many icons in one request. The sheet is built in your browser and never uploaded.",
        steps: [
            "Drop PNG, JPEG or WebP images on the page or click Choose images.",
            "Set Columns, or leave 0 for an automatic, roughly square grid.",
            "Set the padding around each sprite and the margin around the whole sheet, in pixels.",
            "Click Create sprite sheet. The PNG downloads automatically, and a preview appears.",
        ],
        errors: [
            { title: "Could not read an image", description: "One file is not an image the browser can decode. Try PNG, JPEG or WebP files." },
            { title: "No sprite sheet was created", description: "Add at least one image before creating the sheet." },
        ],
        faqs: [
            { question: "In what order are images placed?", answer: "Left to right, then top to bottom, in the order they were added." },
            { question: "What if my images are different sizes?", answer: "Each cell is sized to fit the largest image, so the grid stays even." },
            { question: "Does it export a JSON or CSS map?", answer: "No. It exports the PNG only. With equal cells, each frame's position is its column and row multiplied by the cell size." },
        ],
        relatedHrefs: ["/image-combiner", "/video-to-gif", "/image-editor"],
    },

    "/tiff-to-png": {
        toolName: "TIFF to PNG",
        pagePath: "/tiff-to-png",
        what: "TIFF to PNG converts a .tif or .tiff image to PNG, keeping transparency. Browsers cannot show TIFF files, so converting to PNG lets you preview, share or upload scans and print files anywhere. The file is decoded in your browser and never uploaded.",
        steps: [
            "Drop a .tif or .tiff file on the page or click Choose a TIFF file.",
            "Wait for the preview to appear.",
            "Download the PNG.",
        ],
        errors: [
            { title: "LZW-compressed TIFFs are not supported", description: "Re-save the file as uncompressed or PackBits TIFF in an image editor, then try again." },
            { title: "The file is corrupt or truncated", description: "A tag or image data points outside the file. Re-save the TIFF and try again." },
            { title: "Planar or mixed bit depth TIFFs fail", description: "Only single-plane images with one bit depth for every channel are supported. Re-save with standard settings." },
        ],
        faqs: [
            { question: "Which TIFF files work?", answer: "Uncompressed or PackBits TIFFs with 1, 8 or 16 bits per sample, in grayscale, RGB or palette colour." },
            { question: "Does it convert every page of a multi-page TIFF?", answer: "No. It converts the first image in the file." },
            { question: "Is the TIFF uploaded?", answer: "No. It is decoded and re-encoded in this tab only." },
        ],
        relatedHrefs: ["/image-editor", "/images-to-pdf", "/image-color-picker"],
    },

    "/screen-recorder": {
        toolName: "Screen Recorder",
        pagePath: "/screen-recorder",
        what: "Screen Recorder captures a screen, window or browser tab straight from your browser, with no app or extension to install. It is handy for short bug reports, demos and walkthroughs. Recordings stop after 60 seconds, are previewed on the page, and download as a WebM video. Nothing is uploaded.",
        steps: [
            "Click Start Recording.",
            "In the browser's picker, choose a screen, window or tab. To include sound, tick the option to share audio if your browser shows one.",
            "Do what you want to record, then click Stop recording or stop sharing from the browser bar. It stops on its own after 60 seconds.",
            "Watch the preview, then click Download to save the WebM file.",
        ],
        errors: [
            { title: "Permission denied", description: "Screen sharing was blocked or cancelled. Click Start Recording again and allow sharing in the browser's picker." },
            { title: "Unsupported", description: "This browser cannot record the screen as WebM. Use a recent Chrome, Edge or Firefox on a desktop computer." },
            { title: "Screen could not be read", description: "The capture was interrupted. Close other screen-capture apps and try again." },
        ],
        faqs: [
            { question: "Is there a time limit?", answer: "Yes. Each recording stops automatically after 60 seconds." },
            { question: "Does it record sound?", answer: "Only audio the browser agrees to share. Chrome and Edge can share a tab's audio, and on Windows the whole system's audio. The microphone is not recorded." },
            { question: "Why WebM and not MP4?", answer: "WebM is the format browsers record natively. Use the Video Converter to turn it into MP4 if your browser supports that." },
            { question: "Does it work on phones?", answer: "Mobile browsers generally do not allow screen capture from a web page, so use a desktop browser." },
        ],
        relatedHrefs: ["/video-converter", "/video-to-gif", "/video-editor"],
    },

    "/secret-key-generator": {
        toolName: "Secret Key Generator",
        pagePath: "/secret-key-generator",
        what: "Secret Key Generator creates cryptographically random keys for JWT signing, AES encryption, webhooks, framework sessions, and API tokens using your browser's Web Crypto CSPRNG (crypto.getRandomValues). Choose presets or configure encoding, byte length, prefixes, grouping, and batch count, then copy or export to .env, .txt, or JSON locally without sending secrets over a network.",
        steps: [
            "Pick a preset (such as JWT HS256, AES-256, Webhook Secret, or API Key) or choose an encoding format and byte strength directly.",
            "Optionally set a prefix (for example whsec_ or sk_live_), grouping separator, quantity (1 to 50), or .env variable name.",
            "Click Generate New Key to draw fresh random bytes via Web Crypto, or toggle Mask to hide values on screen.",
            "Copy an individual key, inspect the same secret in Hex/Base64/Base64URL/Base32, or export as .txt, .env, or .json.",
        ],
        errors: [
            { title: "Byte length must be a whole number between 8 and 512", description: "Choose an integer byte count from 8 bytes (64 bits) up to 512 bytes (4096 bits), except UUID v4 which is fixed at 16 bytes." },
            { title: "Prefix may only contain letters, digits, underscores, hyphens, and dots", description: "Spaces, quotes, equals signs, and newlines are rejected so prefixed tokens remain safe in URLs, headers, and .env files." },
            { title: "Environment variable name is invalid", description: "Use a standard identifier starting with a letter or underscore followed by letters, digits, or underscores." },
        ],
        faqs: [
            { question: "Where do the random bytes come from?", answer: "Every key is generated directly in your browser using crypto.getRandomValues(), with rejection sampling for Base62 and unambiguous alphabets so there is no modulo bias." },
            { question: "Which format and length should I use for JWTs or AES-256?", answer: "Use 32 bytes (256 bits) in Base64URL for JWT HS256/session secrets, 32 bytes in Hex for raw AES-256 keys, and 64 bytes (512 bits) for HS512." },
            { question: "Are generated keys uploaded or logged?", answer: "No. Everything is generated in memory inside your browser tab and discarded when you close or refresh the page." },
        ],
        relatedHrefs: ["/totp-generator", "/password", "/hash-generator"],
    },

    "/stereo-mono-converter": {
        toolName: "Stereo to Mono Converter",
        pagePath: "/stereo-mono-converter",
        what: "Stereo to Mono Converter mixes the channels of a WAV file down to a single mono channel and saves a new WAV. Mono files are half the size of stereo and are what many voice, podcast and phone systems expect. The audio is processed in your browser and never uploaded.",
        steps: [
            "Drop a .wav file on the page or click Choose file.",
            "Click Run.",
            "Save the downloaded file, named after the original with -mono.wav at the end.",
        ],
        errors: [
            { title: "This converter reads uncompressed WAV audio", description: "The file is MP3, AAC, compressed WAV or another format. Convert it to PCM WAV first, for example with the Video Converter's WAV audio output." },
        ],
        faqs: [
            { question: "Which WAV files work?", answer: "Uncompressed PCM WAV with 8, 16, 24 or 32-bit samples, with any number of channels." },
            { question: "Does it change the sample rate?", answer: "No. The sample rate and bit depth stay the same; only the channel count changes." },
            { question: "Is my audio uploaded?", answer: "No. The file is read and written in this tab only." },
        ],
        relatedHrefs: ["/video-converter", "/video-to-mp3", "/tap-tempo"],
    },

    "/subtitle-sync-shifter": {
        toolName: "Subtitle Sync Shifter",
        pagePath: "/subtitle-sync-shifter",
        what: "Subtitle Sync Shifter fixes subtitles that appear too early or too late. Shift every cue by a fixed offset, or set when the first cue should start and the rest follow. It reads SRT, VTT, ASS and SSA files and keeps the same format. Everything runs in your browser.",
        steps: [
            "Drop a subtitle file on the page, click Choose subtitle, or paste the text into the box.",
            "Choose a shift mode: a fixed offset, or align so the first cue starts at a time you set.",
            "Enter the time in seconds (for example -2.5) or as a timecode (00:00:01.500).",
            "Click Shift subtitles or Align subtitles, then download the result.",
        ],
        errors: [
            { title: "The offset moves a cue before 0:00", description: "A negative offset pushed a cue before the start. Use a smaller offset, or tick Clamp at 0:00. Cues that end before 0:00 are then dropped." },
            { title: "A cue is missing a valid timing line", description: "The file has a block without a line like 00:00:01,000 --> 00:00:04,000. Fix that block in a text editor." },
            { title: "VTT files must start with WEBVTT", description: "Add WEBVTT as the first line of the file." },
            { title: "No subtitle cues found", description: "The text is not an SRT, VTT, ASS or SSA subtitle file." },
        ],
        faqs: [
            { question: "Should I use a positive or negative offset?", answer: "Positive makes subtitles appear later. Negative makes them appear earlier." },
            { question: "What if the subtitles drift more over time?", answer: "That is a frame-rate mismatch, not a fixed offset. This tool shifts all cues by the same amount, so it fixes constant delays only." },
            { question: "Is my file uploaded?", answer: "No. The file is read and rewritten in this tab only." },
        ],
        relatedHrefs: ["/video-converter", "/youtube-chapters-formatter", "/find-and-replace"],
    },

    "/tap-tempo": {
        toolName: "Tap Tempo",
        pagePath: "/tap-tempo",
        what: "Tap Tempo measures the tempo of a song in beats per minute. Tap the big button or the Space key in time with the beat, clap into the microphone, or tap along to an audio or video file you load. It shows the BPM with the median interval, consistency and the milliseconds per beat, and can play a metronome at the measured tempo.",
        steps: [
            "Tap the big button or press Space in time with the beat. Tap at least twice.",
            "Or load an audio or video file, press play and tap along, or turn on the microphone and clap.",
            "Read the BPM. More taps give a steadier result.",
            "Turn on the metronome to check the tempo by ear, or copy the tempo report.",
        ],
        errors: [
            { title: "Microphone permission was denied", description: "Allow microphone access in your browser settings, or use the tap button or Space key instead." },
            { title: "No microphone was found", description: "Connect a microphone, or use the tap button or Space key." },
            { title: "Quiet claps are missed, or noise counts as taps", description: "Raise the microphone sensitivity to catch quiet claps, or lower it if room noise registers as taps." },
        ],
        faqs: [
            { question: "How many taps do I need?", answer: "Two give a first reading. Eight or more give a much steadier BPM." },
            { question: "What happens if I pause?", answer: "After the pause time you set, the next tap starts a new measurement." },
            { question: "Is the audio file or microphone uploaded?", answer: "No. Files play only in this browser, and the microphone is only used to detect claps." },
        ],
        relatedHrefs: ["/stopwatch", "/stereo-mono-converter", "/video-to-mp3"],
    },

    "/video-converter": {
        toolName: "Video Converter",
        pagePath: "/video-converter",
        what: "Video Converter re-encodes a video to WebM or MP4, or extracts its audio track as WAV. You can scale it down to 1080p, 720p or 480p, pick 30, 24 or 15 frames per second, and trade quality for file size. It uses your browser's own decoder and encoder, so the file never leaves your device.",
        steps: [
            "Drop a video or audio file on the page, or click to choose one. Files up to 2 GB work.",
            "Choose the output format: WebM video, MP4 video or WAV audio.",
            "For video, choose resolution, frame rate and quality, and whether to keep the audio track.",
            "Click Convert, wait for it to finish, then preview and download the result.",
        ],
        errors: [
            { title: "MP4 video is not in the format list", description: "This browser cannot record MP4, so only WebM and WAV are offered. Recent Chrome and Edge can record MP4." },
            { title: "The file will not load", description: "The browser cannot decode this codec. Most browsers do not play AVI, MKV with exotic codecs, or HEVC without hardware support." },
            { title: "Conversion is slow", description: "Video is re-encoded in real time while it plays, so a 10-minute video takes about 10 minutes. A lower resolution does not shorten that." },
        ],
        faqs: [
            { question: "Which input formats work?", answer: "Any format your browser can play, typically MP4, WebM, MOV and OGV for video and MP3, WAV, M4A, OGG and FLAC for audio." },
            { question: "Does scaling keep the aspect ratio?", answer: "Yes. Frames are scaled to fit the chosen size without stretching." },
            { question: "What does WAV output contain?", answer: "The file's audio as uncompressed 16-bit PCM at the original sample rate." },
            { question: "Is my video uploaded?", answer: "No. It is decoded and encoded in this tab only." },
        ],
        relatedHrefs: ["/video-to-gif", "/video-to-mp3", "/screen-recorder"],
    },

    "/video-to-gif": {
        toolName: "Video to GIF",
        pagePath: "/video-to-gif",
        what: "Video to GIF turns a clip from a video into an animated GIF. Pick the start and end time, frame rate and width, and choose whether it loops. GIFs are useful for short demos, reactions and documentation where video does not autoplay. The video is processed in your browser and never uploaded.",
        steps: [
            "Drop an MP4, WebM, MOV or OGV video on the page, or click Choose video.",
            "Set Start and End in seconds. Clips can be up to 60 seconds.",
            "Set the frame rate (1 to 30 fps) and the width (16 to 960 pixels), and tick Loop forever if you want it to repeat.",
            "Click Convert to GIF, then preview and download it.",
        ],
        errors: [
            { title: "This browser could not decode the video", description: "The codec is not supported by your browser. Convert the video to MP4 or WebM with the Video Converter first." },
            { title: "Seeking the video timed out", description: "The browser took too long to jump through the video. Try a shorter clip." },
            { title: "This selection needs too many frames", description: "A GIF can have at most 300 frames. Lower the frame rate or shorten the clip." },
        ],
        faqs: [
            { question: "Why is my GIF so large?", answer: "GIF is an old format with no modern compression. Lower the width, the frame rate or the clip length to shrink it." },
            { question: "Why do colours look banded?", answer: "GIF allows at most 256 colours per frame, so smooth gradients get steps." },
            { question: "What is the maximum video size?", answer: "512 MB." },
            { question: "Is my video uploaded?", answer: "No. Frames are captured and encoded in this tab only." },
        ],
        relatedHrefs: ["/video-converter", "/sprite-sheet-generator", "/screen-recorder"],
    },

    "/fetch-code-generator": {
        toolName: "Fetch Code Generator",
        pagePath: "/fetch-code-generator",
        what: "Fetch Code Generator writes JavaScript fetch() code for an HTTP request from a URL, method, headers and body. It saves you from remembering the options object and escaping strings by hand. A JSON body is wrapped in JSON.stringify so the request really sends JSON. Nothing is sent anywhere; the tool only writes code.",
        steps: [
            "Enter the request URL.",
            "Enter the method, for example GET, POST, PUT or DELETE.",
            "Add headers, one per line as Name: value, for example Content-Type: application/json.",
            "Add a body if the request needs one, then click Generate code and copy or download the result.",
        ],
        errors: [
            { title: "Enter a URL", description: "The URL field is empty. Paste the full address, including https://." },
            { title: "A header line is ignored", description: "Each header needs a colon, as in Authorization: Bearer token. Lines without one are skipped." },
            { title: "The server says the body is not JSON", description: "Add a Content-Type: application/json header. fetch() does not set it for you." },
        ],
        faqs: [
            { question: "How is the body sent?", answer: "If the body is a JSON object or array, the code sends it with JSON.stringify. Anything else, such as form-encoded text, is sent as a string." },
            { question: "Does it make the request?", answer: "No. It only writes the code. Run the code in your app or browser console, or use the API Client to send requests." },
            { question: "Why does my request fail with a CORS error?", answer: "The server must allow requests from your page's origin. That is a server setting, not something the fetch code can change." },
        ],
        relatedHrefs: ["/api-client", "/http-headers-reference", "/http-status-codes", "/json-formatter"],
    },

    "/git-command-reference": {
        toolName: "Git Command Reference",
        pagePath: "/git-command-reference",
        what: "Git Command Reference is a searchable list of 28 common git commands, grouped into getting started, everyday work, branching and history, syncing, and fixing mistakes. Each one shows its syntax and an example. You can also paste a git command to get a plain-English explanation of what it does.",
        steps: [
            "Search by command or keyword, for example undo, remote or stage.",
            "Or filter by category to browse related commands.",
            "Read the syntax and example for each command.",
            "To explain a command, paste it into Explain a command and copy the result if you need it.",
        ],
        errors: [
            { title: "No matching commands", description: "Try a shorter or different word, such as reset instead of uncommit, or clear the category filter." },
            { title: "Could not copy", description: "The browser blocked clipboard access. Select the text and copy it manually." },
        ],
        faqs: [
            { question: "How do I undo my last commit?", answer: "Search for undo. git reset --soft HEAD~1 undoes the commit but keeps your changes; git revert creates a new commit that reverses it, which is safer on shared branches." },
            { question: "Does it run git?", answer: "No. It is a reference and explainer only. Nothing touches your repositories." },
            { question: "Does it cover every git command?", answer: "No. It covers the commands most people use day to day. See the official git documentation for the rest." },
        ],
        relatedHrefs: ["/gitignore-generator", "/github-url-parser", "/editor"],
    },

    "/github-url-parser": {
        toolName: "GitHub URL Parser",
        pagePath: "/github-url-parser",
        what: "GitHub URL Parser splits a github.com link into its owner, repository and type, plus the issue or pull request number, commit, release tag or file path. It is useful in scripts, bug triage and docs when you need the parts of a link rather than the whole thing. Parsing runs in your browser.",
        steps: [
            "Paste a GitHub URL, such as https://github.com/owner/repo/issues/123.",
            "Click Parse URL.",
            "Read the owner, repository, type and any number, commit, tag or path.",
            "Click Copy result to copy the parsed fields.",
        ],
        errors: [
            { title: "Paste a GitHub URL", description: "The link is not on github.com or has no owner and repository. Use a full link like https://github.com/owner/repo." },
        ],
        faqs: [
            { question: "Which link types does it recognise?", answer: "Repositories, issues, pull requests, commits, releases (tags), and files or folders (blob and tree links)." },
            { question: "Does it call the GitHub API?", answer: "No. It only reads the URL text, so it works for private repositories without signing in." },
        ],
        relatedHrefs: ["/git-command-reference", "/url-encoder", "/gitignore-generator"],
    },

    "/url-parser": {
        toolName: "URL Parser",
        pagePath: "/url-parser",
        what: "URL Parser breaks any URL into its constituent components — scheme/protocol, origin, host, hostname, explicit or effective default port, path segments, file extension, decoded query parameters, and hash fragment. It handles URLs with or without an explicit https:// prefix, protocol-relative URLs, IPv6 host literals, duplicate query parameters, and embedded userinfo, letting you copy fields or export structured JSON.",
        steps: [
            "Paste a URL into the input box or pick one of the built-in examples.",
            "Choose whether to assume https:// when no scheme is provided, or require an explicit scheme in Strict mode.",
            "Optionally enable Sort query parameters by key to normalize parameter ordering.",
            "Inspect the component cards, path segments, and query parameter table, or remove query parameters to rebuild the URL.",
            "Copy individual values, copy the full breakdown, or download parsed-url.json.",
        ],
        errors: [
            { title: "URL must include a scheme such as https://", description: "Strict mode requires an explicit scheme like https:// or mailto:. Switch Scheme handling to Assume https:// or prepend https:// to the URL." },
            { title: "URLs cannot contain spaces or line breaks", description: "Unencoded spaces or newlines are invalid in URLs. Replace spaces with %20 or trim pasted text." },
        ],
        faqs: [
            { question: "Does URL Parser handle duplicate query parameters?", answer: "Yes. Repeated keys such as ?tag=web&tag=dev stay listed in their original order instead of overwriting earlier values." },
            { question: "Does it support URLs without https://?", answer: "Yes. By default Scheme handling assumes https:// when a domain or host:port omits the scheme, and notes that https:// was added." },
            { question: "Is my URL sent anywhere to be parsed?", answer: "No. All parsing and decoding run locally in your browser using the standard WHATWG URL parser." },
        ],
        relatedHrefs: ["/url-encoder", "/github-url-parser", "/json-formatter"],
    },

    "/html-formatter": {
        toolName: "HTML Formatter",
        pagePath: "/html-formatter",
        what: "HTML Formatter re-indents HTML so the structure is easy to read, with 2 spaces, 4 spaces or tabs. Short inline content such as <p>Hello</p> stays on one line, so the result does not sprawl. It is useful for cleaning up minified markup or HTML copied from a CMS or email. Everything runs in your browser.",
        steps: [
            "Paste HTML into the HTML to format box, or load the sample.",
            "Choose an indent: 2 spaces, 4 spaces or Tab.",
            "Read the formatted HTML on the right.",
            "Click Copy formatted HTML.",
        ],
        errors: [
            { title: "Could not format that HTML", description: "There is usually an unclosed quote inside a tag, such as class=\"box. Close it and try again." },
            { title: "Paste some HTML to format first", description: "The input is empty. Paste HTML or load the sample." },
        ],
        faqs: [
            { question: "Does it fix broken HTML?", answer: "No. It only changes whitespace and indentation. Use the HTML Validator to find unclosed or mismatched tags." },
            { question: "Does it minify HTML?", answer: "No. It makes HTML more readable, not smaller." },
            { question: "Is my HTML uploaded?", answer: "No. It is formatted in this tab only." },
        ],
        relatedHrefs: ["/html-validator", "/html-preview", "/html-to-jsx", "/html-to-markdown"],
    },

    "/html-validator": {
        toolName: "HTML Validator",
        pagePath: "/html-validator",
        what: "HTML Validator checks HTML for structural mistakes: closing tags that do not match, closing tags with no opening tag, and tags that are never closed. It also notes a missing DOCTYPE, <html>, <head> or <body>. Each problem shows its line and column. Everything runs in your browser.",
        steps: [
            "Paste HTML into the HTML to validate box, or load the example.",
            "Click Validate HTML.",
            "Read the report. Each issue shows line:column and what is wrong.",
            "Fix the issues and validate again until it says HTML is valid. Copy the report if you need it.",
        ],
        errors: [
            { title: "Closing tag does not match", description: "A tag was closed out of order, such as <b><i>text</b></i>. Close the inner tag first." },
            { title: "Unclosed tag", description: "An element was opened and never closed. Void elements like <br> and <img> do not need closing tags." },
            { title: "Unexpected closing tag", description: "There is a closing tag with no matching opening tag. Remove it or add the opening tag." },
        ],
        faqs: [
            { question: "Is this the same as the W3C validator?", answer: "No. It checks tag structure only. It does not check attributes, element nesting rules or accessibility. Use the W3C validator for a full standards check." },
            { question: "Why is a missing DOCTYPE only a suggestion?", answer: "Snippets and fragments often have no DOCTYPE. Full pages should start with <!DOCTYPE html>." },
            { question: "Is my HTML uploaded?", answer: "No. It is checked in this tab only." },
        ],
        relatedHrefs: ["/html-formatter", "/html-preview", "/xml-formatter"],
    },

    "/http-headers-reference": {
        toolName: "HTTP Headers Reference",
        pagePath: "/http-headers-reference",
        what: "HTTP Headers Reference describes 75 common request and response headers, including caching, CORS, security and content headers. You can search them, filter by request or response, and paste a raw header block to check every line and get a cleaned-up, normalised copy. Everything runs in your browser.",
        steps: [
            "Search headers by name or topic, for example cache or CORS.",
            "Filter by Request, Response or both.",
            "To check headers, paste a block into Raw headers, one Name: value per line.",
            "Read the normalised headers and any lines that could not be read, then click Copy headers.",
        ],
        errors: [
            { title: "Some lines could not be read", description: "Each line must look like Name: value. Remove blank values, stray text or a status line such as HTTP/1.1 200 OK." },
            { title: "Not in the reference list", description: "The header is valid but less common or custom, such as X-Request-ID. It is kept in the normalised output." },
        ],
        faqs: [
            { question: "Are header names case-sensitive?", answer: "No. HTTP header names are case-insensitive. HTTP/2 and HTTP/3 send them in lower case." },
            { question: "What does normalising change?", answer: "It trims extra spaces and writes each header in a consistent Name: value form, so the block is easy to compare and paste." },
            { question: "Does it send any request?", answer: "No. It is a reference and checker only." },
        ],
        relatedHrefs: ["/http-status-codes", "/fetch-code-generator", "/api-client"],
    },

    "/http-status-codes": {
        toolName: "HTTP Status Codes",
        pagePath: "/http-status-codes",
        what: "HTTP Status Codes explains 62 status codes, from 100 Continue to 511 Network Authentication Required. Look one up by number or name, or browse by class: 1xx informational, 2xx success, 3xx redirects, 4xx client errors and 5xx server errors. It runs in your browser.",
        steps: [
            "Type a code or name, such as 404 or Not Found.",
            "Or pick a class (1xx to 5xx) to browse related codes.",
            "Read the meaning of each code.",
            "Click Copy list to copy the codes shown.",
        ],
        errors: [
            { title: "Unknown status code", description: "The number is not in the standard list. Vendor codes such as Cloudflare's 520 are not included." },
        ],
        faqs: [
            { question: "What is the difference between 401 and 403?", answer: "401 Unauthorized means you are not signed in or your credentials are missing. 403 Forbidden means the server knows who you are but you are not allowed." },
            { question: "301 or 302?", answer: "301 is a permanent redirect that search engines follow and remember. 302 is temporary." },
            { question: "What does 502 vs 504 mean?", answer: "502 Bad Gateway means a proxy got an invalid response from the server behind it. 504 Gateway Timeout means it got no response in time." },
        ],
        relatedHrefs: ["/http-headers-reference", "/api-client", "/fetch-code-generator"],
    },

    "/html-to-jsx": {
        toolName: "HTML to JSX",
        pagePath: "/html-to-jsx",
        what: "HTML to JSX converts HTML into JSX you can paste into a React component. class becomes className and for becomes htmlFor, style strings become style objects, attributes such as tabindex and colspan get their React names, inline event handlers become functions, and HTML comments become JSX comments. Everything runs in your browser.",
        steps: [
            "Paste HTML into the input box.",
            "Run the conversion.",
            "Copy the JSX into your component. Wrap it in a single parent element or a fragment (<>...</>) if there are several top-level tags.",
        ],
        errors: [
            { title: "React says adjacent JSX elements must be wrapped", description: "The HTML had several top-level elements. Wrap the output in <>...</> or a <div>." },
            { title: "An event handler does nothing", description: "onclick=\"save()\" becomes onClick={() => { save() }}. The function save must exist in your component." },
        ],
        faqs: [
            { question: "What does it convert?", answer: "class, for, style, about 30 attributes that React spells differently, hyphenated SVG attributes like stroke-width, inline event handlers, comments, self-closing void tags like <br />, and literal { and } in text." },
            { question: "Does it change data- and aria- attributes?", answer: "No. React keeps them hyphenated, so they are left as they are." },
            { question: "Is my HTML uploaded?", answer: "No. It is converted in this tab only." },
        ],
        relatedHrefs: ["/react-preview", "/html-formatter", "/html-to-markdown"],
    },

    "/ip-address-converter": {
        toolName: "IP Address Converter",
        pagePath: "/ip-address-converter",
        what: "IP Address Converter translates IPv4 and IPv6 addresses between dotted decimal, unsigned integer, hexadecimal, binary, octal, reverse DNS PTR and IPv4-mapped IPv6 forms. It auto-detects the input format and shows the address scope without uploading anything.",
        steps: [
            "Paste an IPv4 address, integer, hex, binary or octal value, or an IPv6 address.",
            "Leave Input format on Auto-detect, or pick a specific format for ambiguous values like 0 or 0177.0.0.1.",
            "Copy any converted row individually, or use Copy all or Download .txt.",
        ],
        errors: [
            { title: "Ambiguous leading zero in octet", description: "Choose IPv4 octal mode for addresses like 0177.0.0.1, or remove leading zeros for decimal." },
            { title: "IPv4 octet out of range", description: "Each dotted decimal octet must be a whole number from 0 to 255." },
            { title: "Could not recognize format", description: "Check the spelling or select the input format manually from the dropdown." },
        ],
        faqs: [
            { question: "Does it convert IPv4 to IPv6?", answer: "Yes. Every IPv4 input includes its IPv4-mapped IPv6 address (::ffff:...) and its 6to4 /48 prefix." },
            { question: "Can it extract IPv4 from IPv6?", answer: "Yes. For IPv4-mapped (::ffff:0:0/96), NAT64 (64:ff9b::/96) and 6to4 (2002::/16) addresses, the embedded IPv4 value is shown automatically." },
        ],
        relatedHrefs: ["/ip-range-to-cidr", "/ipv6-calculator", "/http-headers-reference"],
    },

    "/ip-range-to-cidr": {
        toolName: "IP Range to CIDR",
        pagePath: "/ip-range-to-cidr",
        what: "IP Range to CIDR turns an IPv4 start and end address into the smallest list of CIDR blocks that covers exactly that range. Use it for firewall rules, allow-lists and cloud security groups, which usually accept CIDR notation rather than ranges. Everything runs in your browser.",
        steps: [
            "Enter the start IP address, for example 192.168.1.0.",
            "Enter the end IP address, for example 192.168.1.255.",
            "Read the CIDR blocks. Use Swap start and end if you entered them the wrong way round.",
            "Click Copy all to copy the blocks, one per line.",
        ],
        errors: [
            { title: "Enter both a start IP and an end IP", description: "One field is empty. Fill in both, for example 192.168.1.0 to 192.168.1.255." },
            { title: "Invalid IP address format", description: "Use four numbers from 0 to 255 separated by dots, such as 10.0.0.1." },
        ],
        faqs: [
            { question: "Why do I get several blocks?", answer: "A CIDR block must start on a boundary that matches its size. A range like 10.0.0.5 to 10.0.0.20 needs several blocks to cover exactly." },
            { question: "Does it support IPv6?", answer: "No, IPv4 only. Use the IPv6 Calculator for IPv6 subnets." },
        ],
        relatedHrefs: ["/ipv6-calculator", "/http-headers-reference", "/url-encoder"],
    },

    "/ipv6-calculator": {
        toolName: "IPv6 Calculator",
        pagePath: "/ipv6-calculator",
        what: "IPv6 Calculator takes an IPv6 address with an optional prefix, such as 2001:db8::1/64, and shows the network, first and last address, subnet mask, wildcard, host bits, address type and total number of addresses. It also shows the full, expanded form of each address. Everything runs in your browser.",
        steps: [
            "Enter one IPv6 address, with a prefix length if you have one, for example 2001:db8::1/64.",
            "Run the calculation.",
            "Read the network, range, mask, address count and type.",
        ],
        errors: [
            { title: "Not a valid IPv6 address", description: "Check for more than one :: or groups longer than four hex digits." },
            { title: "This is an IPv4 address", description: "Enter an IPv6 address such as 2001:db8::1. Use IP Range to CIDR for IPv4." },
            { title: "Prefix length out of range", description: "The prefix must be a whole number from 0 to 128." },
        ],
        faqs: [
            { question: "What if I leave out the prefix?", answer: "The address is treated as a single host (/128)." },
            { question: "What does :: mean?", answer: "It stands for one run of zero groups. 2001:db8::1 expands to 2001:0db8:0000:0000:0000:0000:0000:0001." },
        ],
        relatedHrefs: ["/ip-range-to-cidr", "/http-headers-reference", "/hash-generator"],
    },

    "/braille-translator": {
        toolName: "Braille Translator",
        pagePath: "/braille-translator",
        what: "Braille Translator converts text to uncontracted (Grade 1) Unified English Braille and back. It handles letters, capitals, numbers and punctuation, and outputs Unicode braille characters (⠁⠃⠉) you can paste anywhere. It is useful for learning braille, signage drafts and checking transcriptions. Everything runs in your browser.",
        steps: [
            "Choose a direction: Text → Braille or Braille → Text.",
            "Type or paste your text or braille.",
            "Copy the result.",
        ],
        errors: [
            { title: "Some characters have no braille equivalent", description: "Only letters, numbers and common punctuation are translated. Other characters, such as emoji, are left as they are and listed below the result." },
        ],
        faqs: [
            { question: "Is this Grade 1 or Grade 2 braille?", answer: "Grade 1 (uncontracted). Each letter is spelled out. Grade 2 contractions are not used." },
            { question: "Can I emboss or print the output?", answer: "The output is Unicode braille, which displays on screen. Embossers usually need their own software and a braille-ready file." },
        ],
        relatedHrefs: ["/classical-ciphers", "/case-converter", "/bubble-text-generator"],
    },

    "/classical-ciphers": {
        toolName: "Classical Ciphers",
        pagePath: "/classical-ciphers",
        what: "Classical Ciphers encrypts and decrypts text with the Caesar cipher, ROT13, Atbash or Vigenère. Only letters change; case, digits, spaces and punctuation are kept. It can also try all 25 Caesar shifts at once when you do not know the key. It is meant for puzzles, teaching and CTFs, not for protecting real secrets. Everything runs in your browser.",
        steps: [
            "Choose a cipher: Caesar, ROT13, Atbash or Vigenère.",
            "Choose Encrypt or Decrypt.",
            "Enter the shift (Caesar) or keyword (Vigenère).",
            "Type or paste your text and read the result. For an unknown Caesar shift, use Try all 25.",
        ],
        errors: [
            { title: "Shift must be a whole number", description: "Enter a number such as 3 or -3, with no decimals." },
            { title: "Enter a keyword with at least one letter", description: "Vigenère needs a keyword with letters A to Z. Digits and spaces in the keyword are ignored." },
        ],
        faqs: [
            { question: "Are these ciphers secure?", answer: "No. They can be broken in seconds. Use proper encryption for anything sensitive." },
            { question: "What is ROT13?", answer: "A Caesar shift of 13. Applying it twice gives back the original text." },
            { question: "What does Atbash do?", answer: "It reverses the alphabet: A becomes Z, B becomes Y, and so on." },
        ],
        relatedHrefs: ["/braille-translator", "/crypto", "/hash-generator"],
    },

    "/docx-to-markdown": {
        toolName: "DOCX to Markdown",
        pagePath: "/docx-to-markdown",
        what: "DOCX to Markdown converts a Word .docx document into Markdown, keeping headings, bold, italic, links, lists and tables. Use it to move documents into a wiki, README, static site or notes app. The file is read in your browser and never uploaded.",
        steps: [
            "Drop a .docx file on the page or click Choose file.",
            "Click Run.",
            "Copy the Markdown or download it.",
        ],
        errors: [
            { title: "Older .doc files are not supported", description: "Open the file in Word or LibreOffice and save it as .docx first." },
            { title: "Choose a .docx file to convert", description: "No file was selected, or the file is not a Word document." },
            { title: "Images are missing", description: "Images are not extracted. Save them from Word separately and add them to the Markdown." },
        ],
        faqs: [
            { question: "What formatting is kept?", answer: "Headings, bold, italic, links, bulleted and numbered lists, and tables." },
            { question: "Does it work with Google Docs?", answer: "Yes. In Google Docs, choose File, Download, Microsoft Word (.docx), then convert that file." },
            { question: "Is my document uploaded?", answer: "No. It is read in this tab only." },
        ],
        relatedHrefs: ["/markdown-preview", "/html-to-markdown", "/word-counter"],
    },

    "/email-list-cleaner": {
        toolName: "Email List Cleaner",
        pagePath: "/email-list-cleaner",
        what: "Email List Cleaner pulls the valid email addresses out of a messy list and tidies them: it removes duplicates, lowercases addresses, drops shared inboxes such as info@ and noreply@, and sorts the result. Invalid entries are listed separately so you can fix them. Everything runs in your browser.",
        steps: [
            "Paste your list into the Email list box. Commas, semicolons, spaces and new lines all work as separators.",
            "Pick options: Remove duplicates, Lowercase addresses, Remove role addresses, Sort A to Z.",
            "Read the cleaned list and the entries that were skipped as invalid.",
            "Copy the cleaned list.",
        ],
        errors: [
            { title: "No valid email addresses", description: "Each address needs a name, an @ and a domain such as example.com." },
            { title: "An address was skipped as invalid", description: "Check it for spaces, a missing @, or a domain without a dot." },
        ],
        faqs: [
            { question: "Are duplicates matched without case?", answer: "Yes. Ana@Example.com and ana@example.com count as the same address. The first one is kept." },
            { question: "What are role addresses?", answer: "Shared inboxes such as info@, support@, sales@ and noreply@. Many email tools recommend leaving them out of marketing lists." },
            { question: "Does it check that mailboxes exist?", answer: "No. It checks the format only. It never contacts mail servers." },
        ],
        relatedHrefs: ["/extract-emails", "/find-and-replace", "/join-split-lines"],
    },

    "/find-and-replace": {
        toolName: "Find and Replace",
        pagePath: "/find-and-replace",
        what: "Find and Replace changes text in bulk, with options for matching case, whole words only and regular expressions, plus a live count of matches. With regular expressions you can reuse captured groups in the replacement. It is useful for cleaning data, renaming things in code or fixing repeated typos. Everything runs in your browser.",
        steps: [
            "Paste your text into the Text box.",
            "Enter what to find and what to replace it with.",
            "Set options: Match case, Whole words, Regular expression, and Replace all (off replaces the first match only).",
            "Read the result and the match count, then copy it.",
        ],
        errors: [
            { title: "Enter text to find", description: "The Find box is empty." },
            { title: "Invalid regular expression", description: "The pattern has an error, such as an unclosed ( or [. Fix it, or turn off Regular expression to search for the text literally." },
        ],
        faqs: [
            { question: "How do I use capture groups?", answer: "Turn on Regular expression, capture with parentheses, and use $1, $2 or a named group $<name> in the replacement. For example, find (\\w+)@(\\w+) and replace with $2 at $1." },
            { question: "How do I replace line breaks?", answer: "Turn on Regular expression and search for \\n." },
            { question: "Is my text uploaded?", answer: "No. It is edited in this tab only." },
        ],
        relatedHrefs: ["/join-split-lines", "/case-converter", "/word-counter"],
    },

    "/html-to-markdown": {
        toolName: "HTML to Markdown",
        pagePath: "/html-to-markdown",
        what: "HTML to Markdown converts HTML into clean Markdown. It handles headings, paragraphs, bold and italic, links, images, lists, blockquotes, inline code, code blocks, horizontal rules and line breaks. Use it to move web content into a README, wiki or notes app. Malformed HTML still converts as well as it can. Everything runs in your browser.",
        steps: [
            "Paste HTML into the input box.",
            "Run the conversion.",
            "Copy the Markdown.",
        ],
        errors: [
            { title: "Some tags disappear", description: "Tags with no Markdown equivalent, such as <span> or <div>, are dropped and their text is kept." },
            { title: "Tables need a header line", description: "Each table row becomes cells separated by |, but the --- header line a Markdown table needs is not added. Add it under the first row." },
        ],
        faqs: [
            { question: "Does it keep links and images?", answer: "Yes. Links become [text](url) and images become ![alt](src)." },
            { question: "Can I convert a whole web page?", answer: "Yes, paste its HTML. Scripts, styles and layout markup are left out of the result." },
            { question: "Is my HTML uploaded?", answer: "No. It is converted in this tab only." },
        ],
        relatedHrefs: ["/markdown-preview", "/docx-to-markdown", "/html-formatter", "/html-to-jsx"],
    },

    "/join-split-lines": {
        toolName: "Join and Split Lines",
        pagePath: "/join-split-lines",
        what: "Join and Split Lines turns a list with one item per line into a single line joined by a separator, or splits a separated line back into one item per line. It is handy for building SQL IN lists, comma-separated tags or CSV values from a column you copied. Everything runs in your browser.",
        steps: [
            "Paste your text.",
            "Set the separator, for example , or ; or a space. The default is a comma and a space.",
            "If the text has several lines, they are joined with the separator. If it is one line, it is split at each separator.",
            "Copy the result.",
        ],
        errors: [
            { title: "Nothing was split", description: "The single line does not contain the separator. Check the separator, including any space after the comma." },
            { title: "Blank lines disappeared", description: "Empty lines are skipped when joining, so the result has no empty items." },
        ],
        faqs: [
            { question: "How do I make a SQL IN list?", answer: "Put each value on its own line with quotes if needed, set the separator to , and join. Then wrap the result in IN ( ... )." },
            { question: "Is my text uploaded?", answer: "No. It is processed in this tab only." },
        ],
        relatedHrefs: ["/find-and-replace", "/email-list-cleaner", "/case-converter"],
    },

    "/stopwatch": {
        toolName: "Stopwatch",
        pagePath: "/stopwatch",
        what: "Stopwatch times how long something takes, to the millisecond, right in your browser. Start, stop and reset it, and record laps to see each split and the running total. You can copy all lap times as text. Nothing is uploaded.",
        steps: [
            "Click Start to begin timing.",
            "Click Lap to record a split without stopping.",
            "Click Stop to pause. Start again to continue from the same time, or Reset to clear it.",
            "Click Copy lap times to copy every lap and its total.",
        ],
        errors: [
            { title: "Could not copy", description: "The browser blocked clipboard access. Select the lap times and copy them manually." },
        ],
        faqs: [
            { question: "Does it keep running in another tab?", answer: "Yes. Time is measured from the clock, not by counting ticks, so it stays accurate even when the tab is in the background." },
            { question: "What is the difference between a lap and the total?", answer: "A lap is the time since the previous lap. The total is the time since you started." },
        ],
        relatedHrefs: ["/time-calculator", "/time", "/tap-tempo"],
    },

    "/time-calculator": {
        toolName: "Time Calculator",
        pagePath: "/time-calculator",
        what: "Time Calculator works with hours and minutes. Add up a list of durations, find the time between two clock times (even across midnight), or move a clock time forward or back by a duration. Results come in hours and minutes, decimal hours, total minutes and total seconds. Everything runs in your browser.",
        steps: [
            "Choose a calculation: Add up durations, Time between, or Clock ± duration.",
            "Enter durations one per line, like 8h 30m, or clock times like 09:15 or 5:40 pm.",
            "For Clock ± duration, switch between adding and subtracting.",
            "Read the result as a duration, decimal hours, total minutes and total seconds.",
        ],
        errors: [
            { title: "Could not calculate", description: "A time is not in a format it recognises. Use 9:15, 09:15, 9:15 am, or durations like 1h 20m or 90m." },
            { title: "The time between looks wrong", description: "If the end is earlier than the start, the end is treated as the next day. Check the Crosses midnight line." },
        ],
        faqs: [
            { question: "How do I turn hours and minutes into decimal hours?", answer: "Add up durations shows decimal hours, so 7h 45m reads as 7.75. Many timesheets and invoices need that format." },
            { question: "Does it handle overnight shifts?", answer: "Yes. In Time between, an end time earlier than the start time is counted as the next day." },
        ],
        relatedHrefs: ["/time-card-calculator", "/stopwatch", "/time"],
    },

    "/unit-converter": {
        toolName: "Unit Converter",
        pagePath: "/unit-converter",
        what: "Unit Converter converts between units of length, mass, temperature, volume, area, speed, time and data size, showing the value in every unit of the category at once. Results update as you type. It is useful for recipes, travel, engineering and storage sizes. Everything runs in your browser.",
        steps: [
            "Choose a category, such as Length or Temperature.",
            "Enter a value and pick the unit it is in.",
            "Read the converted values for every other unit in the category.",
            "Use Swap units to reverse a pair.",
        ],
        errors: [
            { title: "Could not convert this value", description: "The value is not a number. Use digits with a dot for decimals, such as 12.5." },
        ],
        faqs: [
            { question: "Are data sizes in 1000s or 1024s?", answer: "Both are offered. kB, MB and GB use 1000; KiB, MiB and GiB use 1024." },
            { question: "How is temperature converted?", answer: "With the exact formulas, not a fixed ratio. For example, °F = °C × 9/5 + 32." },
        ],
        relatedHrefs: ["/time-calculator", "/case-converter", "/word-counter"],
    },

    "/totp-generator": {
        toolName: "TOTP Generator",
        pagePath: "/totp-generator",
        what: "TOTP Generator produces time-based one-time passwords (the 6- or 8-digit codes from authenticator apps) from a Base32 secret or an otpauth:// link, following RFC 6238. It also builds a provisioning link and QR code. Developers use it to test two-factor login. Codes are computed in your browser with Web Crypto, and the secret is never sent anywhere.",
        steps: [
            "Paste a Base32 secret, such as JBSWY3DPEHPK3PXP, or a full otpauth:// link.",
            "Set the algorithm (SHA-1, SHA-256 or SHA-512), digits (6 or 8) and period in seconds. Most services use SHA-1, 6 digits and 30 seconds.",
            "Read the current code, plus the previous and next codes.",
            "Add an issuer and account name to get an otpauth:// link and QR code, then copy the code or link.",
        ],
        errors: [
            { title: "Invalid TOTP configuration", description: "The secret is not valid Base32. Use only letters A to Z and digits 2 to 7, without spaces." },
            { title: "Invalid otpauth:// URI", description: "The link is incomplete. It should look like otpauth://totp/Issuer:account?secret=...&issuer=..." },
            { title: "The code does not match the app", description: "Check your device clock is correct, and that the algorithm, digits and period match the service." },
        ],
        faqs: [
            { question: "Is it safe to paste a real 2FA secret?", answer: "The secret stays in this tab. Still, anyone who has the secret can generate your codes, so only use real secrets on a trusted device." },
            { question: "Why show the previous and next codes?", answer: "Many servers accept codes from one window either side to allow for clock drift." },
        ],
        relatedHrefs: ["/password", "/qr", "/hash-generator", "/crypto"],
    },

    "/expense-report": {
        toolName: "Expense Report",
        pagePath: "/expense-report",
        what: "Expense Report lets you list expenses with a date, category, description and amount, and work out the totals for you: by category, reimbursable and not reimbursable, and what the employee is owed after any cash advance. Export it as CSV for a spreadsheet, or print it. Nothing is uploaded.",
        steps: [
            "Enter a report title, the employee's name and the currency.",
            "Add a row for each expense with its date, category, description and amount, and mark whether it is reimbursable.",
            "Enter any cash advance received.",
            "Check the totals, then export CSV or click Print.",
        ],
        errors: [
            { title: "Check the expenses", description: "An amount is empty or not a number. Use digits with a dot for decimals, such as 42.50." },
            { title: "Owed back by employee", description: "The cash advance was larger than the reimbursable total. The difference is what the employee returns." },
        ],
        faqs: [
            { question: "Does it convert currencies?", answer: "No. All amounts are in the one currency you enter." },
            { question: "Can I save the report?", answer: "Export CSV to keep the data, or print to PDF from the print dialog." },
            { question: "Is my data uploaded?", answer: "No. It stays in this tab." },
        ],
        relatedHrefs: ["/time-card-calculator", "/csv-viewer", "/csv-to-xlsx"],
    },

    "/bubble-text-generator": {
        toolName: "Bubble Text Generator",
        pagePath: "/bubble-text-generator",
        what: "Bubble Text Generator turns letters and digits into circled Unicode characters, such as Ⓗⓔⓛⓛⓞ, in an outline, filled or squared style. Because the output is plain Unicode text, it can be pasted into social profiles, chats and documents. Everything runs in your browser.",
        steps: [
            "Type or paste your text.",
            "Choose a style: outline, filled or squared.",
            "Copy the result and paste it where you need it.",
        ],
        errors: [
            { title: "Some characters stay plain", description: "Only letters and digits have bubble versions. Punctuation and accented letters are kept as they are." },
            { title: "Boxes or question marks appear", description: "The app or font you pasted into does not support these Unicode characters. Try a different app or font." },
        ],
        faqs: [
            { question: "Is bubble text accessible?", answer: "Not very. Screen readers may read each circled letter separately or skip it, so do not use it for important text." },
            { question: "Does it work on Instagram and Discord?", answer: "Usually, yes. They display Unicode text, so the bubble letters paste straight in." },
        ],
        relatedHrefs: ["/bold-text-generator", "/cursive-text-generator", "/case-converter"],
    },

    "/halftone-effect": {
        toolName: "Halftone Effect",
        pagePath: "/halftone-effect",
        what: "Halftone Effect turns a photo into a pattern of dots, like an old newspaper or comic print. You choose the dot size and the screen angle, then download the result. It works well for posters, retro graphics and print-style artwork. The image is processed in your browser and never uploaded.",
        steps: [
            "Drop an image on the page or click Choose file.",
            "Set the dot size in pixels. Larger dots give a bolder, more graphic look.",
            "Set the screen angle in degrees. 45 is the classic print angle.",
            "Click Run and download the result.",
        ],
        errors: [
            { title: "Add an image first", description: "No image was chosen. Drop a PNG, JPEG or WebP file." },
            { title: "Could not read the image", description: "The file is not an image the browser can decode. Try PNG, JPEG or WebP." },
        ],
        faqs: [
            { question: "What do the settings change?", answer: "Dot size sets how coarse the pattern is. The screen angle rotates the grid of dots, which changes how the pattern reads." },
            { question: "Is my image uploaded?", answer: "No. It is processed in this tab only." },
        ],
        relatedHrefs: ["/image-editor", "/image-color-picker", "/image-color-blindness-preview"],
    },

    "/image-color-blindness-preview": {
        toolName: "Image Color Blindness Preview",
        pagePath: "/image-color-blindness-preview",
        what: "Image Color Blindness Preview shows how an image looks to people with the three main types of colour blindness: deuteranopia and protanopia (red-green) and tritanopia (blue-yellow). Designers use it to check that charts, maps and interfaces do not rely on colour alone. The image is processed in your browser and never uploaded.",
        steps: [
            "Drop an image on the page or click Choose file.",
            "Enter the mode: deuteranopia, protanopia or tritanopia.",
            "Click Run and compare the preview with the original.",
            "Download the simulated image if you want to share it.",
        ],
        errors: [
            { title: "Add an image first", description: "No image was chosen. Drop a PNG, JPEG or WebP file." },
            { title: "The preview looks unchanged", description: "Check the mode is spelled exactly deuteranopia, protanopia or tritanopia. Images with few reds and greens change little in red-green modes." },
        ],
        faqs: [
            { question: "Which type is most common?", answer: "Deuteranopia and other red-green types are the most common, affecting around 1 in 12 men and 1 in 200 women." },
            { question: "How accurate is the simulation?", answer: "It uses standard colour matrices for complete colour blindness. Real vision varies, and milder forms are more common." },
            { question: "Is my image uploaded?", answer: "No. It is processed in this tab only." },
        ],
        relatedHrefs: ["/image-color-picker", "/image-editor", "/halftone-effect"],
    },

    "/passphrase-generator": {
        toolName: "Passphrase Generator",
        pagePath: "/passphrase-generator",
        what: "Passphrase Generator creates strong, memorable multi-word Diceware passphrases locally in your browser using Web Crypto (crypto.getRandomValues). It draws words with unbiased rejection sampling from a curated 512-word dictionary (9.0 bits per word), lets you customize word count (3 to 15), separators, word casing, unique-word sampling, numbers, and symbols, and exports batches to .txt, .csv, or .json.",
        steps: [
            "Pick a word count from 3 to 15 words using the slider, number box, or quick chips.",
            "Choose a separator (hyphen, underscore, period, space, comma, or none) and word casing style.",
            "Optionally enable No repeated words, Add 2-digit number, or Add symbol for stronger passphrase variety.",
            "Click Generate for fresh passphrases, copy one or all, or download as .txt, .csv, or .json.",
        ],
        errors: [
            { title: "Word count must be between 3 and 15", description: "Choose a whole number of words between 3 and 15 to balance memorability and security." },
            { title: "Batch quantity must be between 1 and 50", description: "Generate between 1 and 50 passphrases in a single batch." },
        ],
        faqs: [
            { question: "How many words should I use for high security?", answer: "At 9.0 bits per word on a 512-word list, 5 words gives 45 bits (good with rate limiting), 6 words gives 54 bits, and 7–8 words (63–72+ bits) or adding a number and symbol resists fast offline GPU attacks." },
            { question: "Does Passphrase Generator upload generated passphrases?", answer: "No. Everything is sampled in memory via browser crypto.getRandomValues() and cleared when you close or reload the tab." },
        ],
        relatedHrefs: ["/secret-key-generator", "/totp-generator", "/password"],
    },
    "/password-strength-checker": {
        toolName: "Password Strength Checker",
        pagePath: "/password-strength-checker",
        what: "Password Strength Checker evaluates password security in your browser without sending your password over a network. It measures character variety and raw pool entropy, detects predictable weaknesses — common breached passwords, leetspeak mutations, keyboard walks, character sequences, repeated blocks, calendar years, and personal context hints — and computes realistic effective entropy and brute-force crack times across four attacker tiers.",
        steps: [
            "Type or paste a password (or click a sample) to inspect its strength in real time.",
            "Optionally enter username, email, or site hints so targeted reuse can be flagged.",
            "Select the attack speed tier to highlight (from online rate-limited logins up to 10 GH/s offline GPU rigs).",
            "Review detected weaknesses, follow recommendations, or copy a redacted audit report.",
        ],
        errors: [
            { title: "Password exceeds 512-character inspection limit", description: "Keep input within 512 characters for instant client-side pattern scanning." },
            { title: "Copied report hides the password", description: "By design, the audit summary omits the raw password text so findings can be documented safely." },
        ],
        faqs: [
            { question: "Why is effective entropy lower than raw pool entropy?", answer: "Attackers do not search every combination equally; they test common words, leetspeak swaps (@ for a, 0 for o), keyboard walks (qwerty), and years first, drastically lowering real resistance." },
            { question: "Is my password sent to any server or logged?", answer: "No. Pattern analysis and entropy scoring execute entirely in memory inside your browser tab." },
        ],
        relatedHrefs: ["/secret-key-generator", "/totp-generator", "/password"],
    },

    "/password-generator": {
        toolName: "Password Generator",
        pagePath: "/password-generator",
        what: "Password Generator creates cryptographically strong random passwords and memorable Diceware passphrases directly in your browser using Web Crypto (crypto.getRandomValues). Configure length (4 to 128 characters), uppercase/lowercase/number/symbol pools, ambiguous-character exclusion (0/O/1/l/I), custom exclusions, and batch generation (up to 50 passwords) with real-time entropy estimation and local .txt, .csv, or .json downloads.",
        steps: [
            "Choose Random Characters mode (4–128 characters) or Memorable Passphrase mode (3–12 words).",
            "Adjust character sets, ambiguous exclusion, separators, or custom excluded characters.",
            "Click Generate for fresh Web Crypto output, toggle Reveal/Mask, and review the entropy and crack-time indicator.",
            "Copy any generated password or export a batch as .txt, .csv, or .json.",
        ],
        errors: [
            { title: "Select at least one character set", description: "Enable Uppercase, Lowercase, Numbers, or Symbols when generating in Random Characters mode." },
            { title: "No characters remain after applying exclusions", description: "Your excluded characters removed every character from one or more enabled sets. Relax the exclusion filter or increase length." },
            { title: "Length or quantity is out of range", description: "Use whole numbers from 4–128 characters, 3–12 passphrase words, and 1–50 passwords per batch." },
        ],
        faqs: [
            { question: "Does Password Generator avoid modulo bias?", answer: "Yes. Every random character, word index, and Fisher-Yates shuffle index is sampled with rejection sampling over crypto.getRandomValues() bytes." },
            { question: "Which characters are treated as ambiguous?", answer: "Look-alike characters 0, O, o, 1, l, and I are excluded when Exclude ambiguous characters is enabled." },
            { question: "Are generated passwords uploaded or logged?", answer: "No. All generation and exports stay strictly in memory inside your browser tab." },
        ],
        relatedHrefs: ["/secret-key-generator", "/totp-generator", "/password"],
    },

    "/pin-generator": {
        toolName: "Pin Generator",
        pagePath: "/pin-generator",
        what: "Pin Generator creates cryptographically random numeric, non-zero, hexadecimal, and alphanumeric PIN codes directly in your browser using Web Crypto (crypto.getRandomValues). Customize PIN length (3 to 32 characters), digit grouping with hyphen or space separators, unique-character enforcement, and sequential/repeated pattern filtering with real-time entropy metrics and .txt, .csv, or .json batch exports.",
        steps: [
            "Pick a quick preset (4-Digit ATM, 6-Digit Passcode, 8-Digit Vault, 12-Digit Recovery, or 6-Char Alphanumeric) or choose custom length and mode.",
            "Optionally enable digit grouping separators, weak-pattern filtering (avoiding 123/1111), unique characters, or ambiguous-character exclusion.",
            "Click Generate for fresh Web Crypto PINs, toggle Reveal/Mask, and review total combinations and entropy bits.",
            "Copy a PIN or download the batch as .txt, .csv, or .json.",
        ],
        errors: [
            { title: "Length or batch quantity is out of range", description: "Choose a whole number length from 3 to 32 characters and a batch quantity from 1 to 100." },
            { title: "Unique characters exceed mode pool size", description: "When No repeating characters is enabled, PIN length cannot exceed the selected pool size (10 digits for Numeric, 9 for Non-zero, 16 for Hex, or 32–36 for Alphanumeric)." },
        ],
        faqs: [
            { question: "Are generated PINs truly unbiased?", answer: "Yes. Each character index is drawn with rejection sampling over crypto.getRandomValues() bytes to eliminate modulo bias." },
            { question: "How secure is a 4-digit or 6-digit PIN?", answer: "A 4-digit PIN has 10,000 combinations (~13.3 bits) and a 6-digit PIN has 1,000,000 (~19.9 bits), so short numeric PINs rely on device lockout or login rate-limiting." },
            { question: "Are my PINs ever uploaded or stored?", answer: "No. Generation, masking, and file exports run exclusively in memory inside your browser tab." },
        ],
        relatedHrefs: ["/password-generator", "/passphrase-generator", "/secret-key-generator"],
    },

    "/webcam-photo": {
        toolName: "Webcam Photo",
        pagePath: "/webcam-photo",
        what: "Webcam Photo lets you take pictures using any webcam connected to your device directly in the browser. Choose your camera, target resolution, aspect ratio crop, live filter, mirror toggle, and countdown timer, then copy or download the image as PNG, JPEG, or WebP without uploading anything.",
        steps: [
            "Click Start Camera and allow browser camera permission.",
            "Choose a camera, resolution preset, aspect crop, filter, mirror setting, and optional timer.",
            "Click Take Photo to capture a frame into your local gallery.",
            "Download as PNG, JPEG, or WebP, or copy the image to your clipboard.",
        ],
        errors: [
            { title: "Permission denied", description: "Allow camera access in your browser site settings and reload or click Start Camera again." },
            { title: "Camera is busy", description: "Close other video apps or browser tabs currently holding your webcam." },
        ],
        faqs: [
            { question: "Are photos stored or uploaded to a server?", answer: "No. Frames are rendered onto an in-memory HTML canvas inside your browser tab and stay strictly on your device." },
            { question: "Can I crop to square or portrait ratios?", answer: "Yes. Pick 1:1 Square, 4:3, 16:9, or 3:4 Portrait under Aspect Crop before capturing." },
        ],
        relatedHrefs: ["/mic-camera-test", "/image-editor", "/screen-recorder"],
    },

    "/voice-recorder": {
        toolName: "Voice Recorder",
        pagePath: "/voice-recorder",
        what: "Voice Recorder records audio directly from any microphone connected to your device inside your browser. Watch live input waveforms as you speak, pause and resume at any time, preview the finished waveform, and download as lossless 16-bit WAV or WebM/OGG without uploading anything.",
        steps: [
            "Choose your microphone, optional audio processing flags, and export format (WAV or Browser Native).",
            "Click Start Recording and grant microphone access when prompted.",
            "Use Pause / Resume as needed, then click Stop & Save.",
            "Play back your clip and click Download to save it locally.",
        ],
        errors: [
            { title: "Permission denied", description: "Allow microphone access in your browser site permissions and try again." },
            { title: "Microphone is busy", description: "Close video conferencing apps or other browser tabs using your microphone." },
        ],
        faqs: [
            { question: "Should I export as WAV or Browser Native?", answer: "Choose WAV for universal compatibility in audio editors and phones. Choose Browser Native (WebM/OGG Opus) for much smaller files on long recordings." },
            { question: "Are voice recordings sent to any server?", answer: "No. Recording, waveform rendering, and WAV encoding run completely offline inside your browser tab." },
        ],
        relatedHrefs: ["/mic-camera-test", "/stereo-mono-converter", "/video-to-mp3"],
    },

    "/webcam-recorder": {
        toolName: "Webcam Recorder",
        pagePath: "/webcam-recorder",
        what: "Webcam Recorder records video and microphone audio directly from your camera inside your browser. Pick your camera and mic by name, select resolution and bitrate presets, pause and resume while recording, and play back or download finished clips locally without uploading anything.",
        steps: [
            "Pick your camera, microphone (or video-only), target resolution, and bitrate.",
            "Click Preview Camera to check framing, or click Start Recording to start right away.",
            "Pause and resume as needed, then click Stop & Save.",
            "Watch your recording inline or click Download to save it to your device.",
        ],
        errors: [
            { title: "Permission denied", description: "Allow camera and microphone permissions in your browser address bar and try again." },
            { title: "Camera or microphone is busy", description: "Close other video conferencing apps or tabs holding exclusive device access." },
        ],
        faqs: [
            { question: "Are webcam recordings uploaded anywhere?", answer: "No. Video encoding and file downloads happen completely inside your browser tab." },
            { question: "Can I record video without audio?", answer: "Yes. Select No audio (video only) from the Microphone dropdown before recording." },
        ],
        relatedHrefs: ["/mic-camera-test", "/screen-recorder", "/video-converter"],
    },

    "/mic-camera-test": {
        toolName: "Mic Camera Test",
        pagePath: "/mic-camera-test",
        what: "Mic Camera Test lets you verify every webcam and microphone connected to your computer or phone in one place. After granting browser permission, it displays each device's hardware name, tests live video resolution and frame rate, measures real-time microphone volume in dBFS, and lets you record a short playback check — all locally in your browser tab.",
        steps: [
            "Click Test Camera, Test Microphone, or Test Both and allow browser permission when prompted.",
            "Review the All Detected Devices section to see every camera, microphone, and speaker name found on your system.",
            "Switch cameras, microphones, or target resolutions (480p to 4K) to compare hardware settings.",
            "Record a short microphone playback clip or copy/download the diagnostic report.",
        ],
        errors: [
            { title: "Permission denied", description: "Click the lock or camera icon in your browser address bar, allow Camera and Microphone access, and retry." },
            { title: "Camera or microphone is busy", description: "Close video call apps (Zoom, Meet, Teams) or other tabs holding exclusive hardware access." },
            { title: "Device names show as Camera 1 / Microphone 1", description: "Browsers hide exact hardware labels until you grant permission at least once." },
        ],
        faqs: [
            { question: "Are my video feed or mic recordings uploaded?", answer: "No. Everything runs locally via WebRTC getUserMedia, Web Audio API, and MediaRecorder inside your browser tab." },
            { question: "Why does 4K or 1080p fall back to a lower resolution?", answer: "Browsers pick the closest resolution your webcam sensor and USB bandwidth actually support." },
        ],
        relatedHrefs: ["/screen-recorder", "/video-converter", "/stereo-mono-converter"],
    },

    "/wifi-qr-code": {
        toolName: "WIFI QR Code",
        pagePath: "/wifi-qr-code",
        what: "WIFI QR Code creates standard scannable WIFI: QR codes that let phones and tablets join a wireless network with a single camera scan. Enter your SSID, security mode (WPA/WPA2/WPA3, WEP, or Open), optional hidden-network flag, and colors, then download SVG, PNG, or a printable guest Wi-Fi sign card — all generated in your browser without sending your password anywhere.",
        steps: [
            "Enter the exact Wi-Fi network name (SSID, up to 32 UTF-8 bytes).",
            "Choose the security mode (WPA/WPA2/WPA3, WEP, or None) and enter the password if protected.",
            "Toggle Hidden SSID if your router does not broadcast the network name, and customize colors or card heading.",
            "Download the QR code as SVG, PNG (256–1024 px), or a printable Guest Wi-Fi Sign Card PNG.",
        ],
        errors: [
            { title: "SSID exceeds 32 bytes or is empty", description: "IEEE 802.11 Wi-Fi network names are limited to 32 UTF-8 bytes and cannot be blank or contain line breaks." },
            { title: "WPA/WPA2/WPA3 or WEP password length is invalid", description: "WPA passphrases require 8–63 characters (or 64 hex digits). WEP keys require 5 or 13 ASCII characters, or 10 or 26 hex digits." },
            { title: "Foreground and background colors must differ", description: "Pick distinct 6-digit hex colors with strong contrast so camera apps can scan the code reliably." },
        ],
        faqs: [
            { question: "Does the QR code work on both iOS and Android?", answer: "Yes. Both iOS Camera and Android follow the standard WIFI:T:<auth>;S:<ssid>;P:<password>;H:<hidden>;; URI format with backslash escaping." },
            { question: "What if my SSID or password contains semicolons, colons, or backslashes?", answer: "Special characters (\\, ;, ,, :, and \") are escaped automatically with a backslash per the Wi-Fi QR specification." },
            { question: "Is my Wi-Fi password uploaded anywhere?", answer: "No. QR matrix generation and PNG/SVG rendering happen entirely inside your browser tab." },
        ],
        relatedHrefs: ["/qr", "/barcode-generator", "/secret-key-generator"],
    },

    "/decrypt-file": {
        toolName: "Decrypt File",
        pagePath: "/decrypt-file",
        what: "Decrypt File unlocks and verifies files encrypted by Encrypt File (WUEF v1 .enc binary files) or Encrypt Text (WU1 encrypted text files) directly in your browser using Web Crypto AES-256-GCM and PBKDF2-HMAC-SHA-256. It inspects encrypted headers before decryption, validates ciphertext and header AAD integrity, verifies SHA-256 checksums, and lets you preview UTF-8 text or images locally before downloading.",
        steps: [
            "Drop or choose a .enc (WUEF) or WU1 encrypted file up to 100 MB.",
            "Inspect the detected cipher format, PBKDF2 rounds, and stored filename header.",
            "Enter the passphrase (optionally override the output filename) and click Decrypt & Download File.",
            "Copy the verified SHA-256 checksum, preview decrypted text/images locally, or download the recovered file.",
        ],
        errors: [
            { title: "Unrecognized or truncated encrypted file", description: "Only files created with Web Utils Encrypt File (WUEF .enc) or Encrypt Text (WU1) are supported." },
            { title: "Wrong passphrase or modified encrypted file", description: "AES-256-GCM fails authentication whenever the passphrase is wrong or any byte of the header or ciphertext has been modified." },
            { title: "Passphrase must be at least 8 characters", description: "Enter the full passphrase (minimum 8 characters) used when encrypting the file." },
        ],
        faqs: [
            { question: "Does Decrypt File work offline or without uploading my file?", answer: "Yes. Key derivation (PBKDF2), decryption (AES-256-GCM), header parsing, and SHA-256 verification all run strictly inside your browser tab." },
            { question: "Why did it restore the original filename automatically?", answer: "WUEF .enc files authenticate the original filename and MIME type in AES-GCM AAD metadata unless filename scrubbing was chosen during encryption. You can override the output filename before saving." },
            { question: "Can I decrypt text files encrypted with Encrypt Text?", answer: "Yes. Both WUEF binary .enc envelopes and WU1 text-token files are detected and decrypted automatically." },
        ],
        relatedHrefs: ["/encrypt-file", "/encrypt-text", "/password-strength-checker"],
    },

    "/encrypt-file": {
        toolName: "Encrypt File",
        pagePath: "/encrypt-file",
        what: "Encrypt File protects any binary or text file up to 100 MB inside your browser using authenticated AES-256-GCM encryption and a key derived from your passphrase with PBKDF2-HMAC-SHA-256 (300,000 or 600,000 iterations). It authenticates the header and optional filename/MIME metadata using AEAD associated data, computes plaintext SHA-256 checksums, and includes a built-in Verify / Decrypt .enc tab so you can test recovery locally before sharing.",
        steps: [
            "Drop or choose any non-empty file up to 100 MB.",
            "Enter a passphrase of at least 8 characters (or generate a strong passphrase) and confirm it.",
            "Choose PBKDF2 iterations (600,000 recommended or 300,000 faster) and whether to preserve the original filename in the header.",
            "Click Encrypt & Download (.enc), or test decryption anytime on the Verify / Decrypt .enc tab.",
        ],
        errors: [
            { title: "Passphrase must be at least 8 characters", description: "Choose a longer passphrase and confirm both inputs match before encrypting." },
            { title: "File is empty or exceeds 100 MB", description: "Select a non-empty file up to 100 MB to keep browser Web Crypto encryption responsive." },
            { title: "Wrong passphrase or modified encrypted file", description: "AES-256-GCM rejects decryption if the passphrase is incorrect or if any byte of the header or ciphertext was changed." },
        ],
        faqs: [
            { question: "Can Web Utils recover my encrypted file if I forget the passphrase?", answer: "No. Keys are derived locally in your browser via PBKDF2-HMAC-SHA-256 and never leave your device." },
            { question: "What format are encrypted files saved in?", answer: "Files use the WUEF v1 binary envelope (.enc) containing version, PBKDF2 iterations, 16-byte salt, 12-byte IV, AAD-protected metadata JSON, and AES-256-GCM ciphertext." },
            { question: "Are files or passphrases uploaded?", answer: "Never. All encryption, hashing, and decryption execute locally in browser memory." },
        ],
        relatedHrefs: ["/encrypt-text", "/password-strength-checker", "/passphrase-generator"],
    },

    "/barcode-scanner": {
        toolName: "Barcode Scanner",
        pagePath: "/barcode-scanner",
        what: "Barcode Scanner decodes 1D retail and inventory barcodes (EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 39, ITF, and Codabar) directly inside your browser from your camera, uploaded PNG/JPEG/WebP files, or clipboard screenshots. It feature-detects the native BarcodeDetector API and lazy-loads ZXing locally when needed, validating GS1 Mod-10 check digits without uploading a single frame.",
        steps: [
            "Upload or drop a PNG, JPEG, or WebP barcode image, press Ctrl+V to paste a screenshot, or switch to Live Camera and click Start Camera.",
            "Optionally filter which of the 8 supported 1D barcode formats to detect.",
            "Inspect the decoded value, detected symbology, decoder engine, and GS1 check-digit validation status.",
            "Copy the decoded result, review optional in-memory session history, or click Scan Again / Stop Camera.",
        ],
        errors: [
            { title: "No 1D barcode found in image", description: "Ensure the bars and white quiet zones are crisp, evenly lit, and unobscured, and check that the target format is enabled below." },
            { title: "Unsupported or oversized image file", description: "Choose or paste a non-empty PNG, JPEG, or WebP image under 20 MB." },
            { title: "Camera permission or context error", description: "Allow camera permissions in browser site settings, verify a camera is connected, and ensure the page runs on HTTPS or localhost." },
        ],
        faqs: [
            { question: "Which barcode formats are supported?", answer: "EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 39, ITF (including GTIN-14 check-digit validation), and Codabar." },
            { question: "How does decoding work offline without a server?", answer: "The scanner uses the browser BarcodeDetector API when all selected formats are supported, or lazy-loads the ZXing 1D decoder in memory on your device." },
            { question: "Are camera frames or uploaded images stored anywhere?", answer: "No. Frames and images are processed purely in browser memory and released immediately on stop, reset, or tab close." },
        ],
        relatedHrefs: ["/barcode-generator", "/qr", "/webcam-photo"],
    },
  
    "/qr-code-scanner": {
        toolName: "QR Code Scanner",
        pagePath: "/qr-code-scanner",
        what: "QR Code Scanner decodes QR codes locally in your browser from live camera feeds, uploaded PNG/JPEG/WebP/SVG images, or clipboard screenshots. It feature-detects the native BarcodeDetector API and lazy-loads the ZXing QR decoder fallback (including inverted dark-mode QR codes), automatically parsing URLs, Wi-Fi credentials, otpauth 2FA URIs, vCards, Email, Phone, SMS, Geo coordinates, and JSON without uploading anything.",
        steps: [
            "Upload or drag-and-drop a PNG, JPEG, WebP, or SVG QR image, press Ctrl+V to paste a screenshot, or switch to Live Camera and click Start Camera.",
            "Review the decoded payload, parsed structured fields (such as Wi-Fi SSID/password or safe HTTPS URL open action), and engine indicator.",
            "Copy the full raw payload or individual parsed fields, optionally toggle in-memory session history, or click Scan Again / Stop Camera.",
        ],
        errors: [
            { title: "No QR code found in image", description: "Make sure the three corner finder squares and quiet-zone margin are sharp, well-lit, and uncropped." },
            { title: "Unsupported or oversized image file", description: "Choose or paste a non-empty PNG, JPEG, WebP, or SVG image under 20 MB." },
            { title: "Camera access denied or insecure context", description: "Grant camera permission in browser site settings, check connected cameras, and run over HTTPS or localhost." },
        ],
        faqs: [
            { question: "Does QR Code Scanner read inverted white-on-black QR codes?", answer: "Yes. When scanning uploaded or pasted images, the ZXing fallback automatically checks both standard dark-on-light and inverted light-on-dark QR codes." },
            { question: "Which QR payload formats are parsed automatically?", answer: "HTTP/HTTPS links, Wi-Fi configurations (WIFI:), authenticator otpauth:// URIs, vCards, mailto:, tel:, sms:/smsto:, geo:, and JSON objects." },
            { question: "Are scanned QR codes or camera frames uploaded?", answer: "No. Decoding, parsing, and optional session history run strictly in memory inside your browser tab." },
        ],
        relatedHrefs: ["/qr", "/wifi-qr-code", "/webcam-photo"],
    },

    "/barcode-generator": {
        toolName: "Barcode Generator",
        pagePath: "/barcode-generator",
        what: "Barcode Generator creates scannable 1D barcodes in Code 128, EAN-13, EAN-8, UPC-A, Code 39, and ITF-14 right in your browser. It validates characters and lengths per standard, automatically computes or verifies GS1 Mod-10 check digits (and optional Code 39 Mod-43), and exports sharp vector SVG plus 2x PNG and WebP images without uploading your product or asset data.",
        steps: [
            "Pick a symbology (Code 128, EAN-13, EAN-8, UPC-A, Code 39, or ITF-14) or click a format pill to load its sample.",
            "Enter the text or digits to encode. For GS1 formats you can omit the final check digit and it is added automatically.",
            "Adjust bar width, height, quiet zone, font size, colors, or transparent background.",
            "Copy the SVG markup or download SVG, PNG (2x), or WebP (2x).",
        ],
        errors: [
            { title: "Invalid check digit on EAN-13, EAN-8, UPC-A, or ITF-14", description: "When entering the full digit count (for example 13 digits for EAN-13), the final digit must match the GS1 Mod-10 check digit. Remove the last digit to calculate it automatically." },
            { title: "Unsupported character for selected symbology", description: "EAN, UPC, and ITF-14 accept digits 0–9 only. Code 39 accepts uppercase A–Z, digits 0–9, space, and - . $ / + %. Use Code 128 for mixed-case ASCII text." },
            { title: "Quiet zone or size out of range", description: "Use whole numbers within the shown bounds (bar width 1–6 px, height 30–240 px, quiet zone 0–20 modules, font size 10–28 px)." },
        ],
        faqs: [
            { question: "Which barcode format should I choose for internal SKUs vs retail products?", answer: "Use Code 128 for internal SKUs, warehouse labels, and general ASCII codes. Use EAN-13, EAN-8, or UPC-A for retail point-of-sale GTINs, and ITF-14 for outer shipping cartons." },
            { question: "Do I have to calculate the EAN or UPC check digit myself?", answer: "No. Enter 12 digits for EAN-13, 7 for EAN-8, 11 for UPC-A, or 13 for ITF-14 and the tool appends the valid GS1 check digit automatically." },
            { question: "Is my product data uploaded?", answer: "No. Every bar pattern, SVG, and PNG/WebP raster image is generated in memory inside your browser tab." },
        ],
        relatedHrefs: ["/qr", "/time-card-calculator", "/expense-report"],
    },

    "/subtitle-converter": {
        toolName: "Subtitle Converter",
        pagePath: "/subtitle-converter",
        what: "Subtitle Converter translates subtitle files and pasted caption cues between SRT, WebVTT (.vtt), ASS/SSA, YouTube SBV, and plain-text transcripts directly in your browser. It auto-detects the input format (or accepts an explicit override), translates ASS \\N line breaks across formats, optionally strips ASS {...} override blocks and inline HTML/WebVTT styling tags, and lets you copy or download the converted file locally.",
        steps: [
            "Drop an .srt, .vtt, .ass, .ssa, or .sbv file onto the page or paste subtitle text into the editor.",
            "Keep Auto-detect selected or choose the exact input format if needed.",
            "Pick your target output format (SRT, WebVTT, ASS/SSA, SBV, or Plain Text).",
            "Optionally strip inline styling tags or include timestamps when exporting Plain Text.",
            "Click Convert, inspect the cue preview, then copy to clipboard or download the converted file.",
        ],
        errors: [
            { title: "Unsupported subtitle format", description: "Raised when the pasted text lacks SRT/VTT arrow timings (-->), ASS [Events] Dialogue lines, or SBV comma-separated timestamps. Choose the input format explicitly or check that timings match a supported layout." },
            { title: "Cue ends before it starts", description: "Raised when a cue's end timestamp is earlier than its start timestamp, or when minutes/seconds exceed 59. Fix the offending cue timing and convert again." },
        ],
        faqs: [
            { question: "Which subtitle formats can I convert between?", answer: "SubRip (.srt), WebVTT (.vtt), SubStation Alpha (.ass / .ssa), YouTube SubViewer (.sbv), and Plain Text (.txt) transcripts." },
            { question: "Does it strip ASS styling blocks like {\\pos(...)} or italic tags?", answer: "Yes. Check 'Strip styling tags' to remove ASS {...} override tags as well as inline HTML/WebVTT tags such as <i>, <b>, and <c>." },
            { question: "Are my subtitle files uploaded to a server?", answer: "No. Parsing, conversion, and file export all run inside your browser tab with zero network uploads." },
        ],
        relatedHrefs: ["/subtitle-sync-shifter", "/youtube-chapters-formatter", "/video-to-mp3"],
    },
};
