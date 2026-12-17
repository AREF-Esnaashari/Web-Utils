import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalogSource = readFileSync(join(root, "lib/constants/toolbox-catalog.ts"), "utf8");
const catalogLib = readFileSync(join(root, "lib/catalog.ts"), "utf8");
const i18nSource = readFileSync(join(root, "lib/i18n.ts"), "utf8");
const toolsSource = readFileSync(join(root, "lib/constants/tools.ts"), "utf8");

const entries = [...catalogSource.matchAll(
    /\{\s*slug: "([^"]+)",\s*name: "([^"]+)",\s*description: "([^"]*)",\s*category: "([^"]+)"\s*\}/g,
)].map((match) => ({
    slug: match[1],
    name: match[2],
    description: match[3],
    category: match[4],
}));

const localeIds = new Set([...i18nSource.matchAll(/id: "([a-z]{2})"/g)].map((match) => match[1]));
const quoted = (from, until) => {
    const start = catalogLib.indexOf(from);
    const end = catalogLib.indexOf(until, start);
    return [...catalogLib.slice(start, end === -1 ? start + 1200 : end).matchAll(/"([a-z0-9-]+)"/g)].map(
        (match) => match[1],
    );
};
// Implemented tools have hand-written pages. Some are not in DEDICATED_CATALOG_PAGES yet (they stay
// noindex until they get help content), so skip them explicitly or this script would overwrite them.
const implementedStart = toolsSource.indexOf("export const IMPLEMENTED_CATALOG_SLUGS");
const implementedSlugs = [
    ...toolsSource.slice(implementedStart, toolsSource.indexOf("]);", implementedStart)).matchAll(/"([a-z0-9-]+)"/g),
].map((match) => match[1]);

const skipSlugs = new Set([
    ...implementedSlugs,
    ...quoted("const DEDICATED_CATALOG_PAGES", "const TAKEN_SLUGS"),
    ...quoted("const TAKEN_SLUGS", "export function catalogEntry"),
    ...localeIds,
]);

const CATEGORY_KEYWORDS = {
    pdf: ["pdf tool", "online pdf", "browser pdf editor", "no upload pdf"],
    images: ["image tool", "online image editor", "browser image converter", "no upload"],
    audio: ["audio video tool", "online media converter", "browser media editor"],
    developer: ["developer tool", "online dev utility", "browser code tool"],
    data: ["data converter", "spreadsheet tool", "csv json tool"],
    text: ["text utility", "online text tool", "word text processor"],
    design: ["design tool", "color tool", "ui generator"],
    calc: ["online calculator", "free calculator", "instant math tool"],
    security: ["security tool", "privacy utility", "client-side crypto"],
    business: ["business tool", "finance calculator", "invoice helper"],
    social: ["social media tool", "marketing utility", "link generator"],
    files: ["file utility", "archive tool", "local file processor"],
};

const APP_CATEGORY = {
    images: "MultimediaApplication",
    audio: "MultimediaApplication",
    developer: "DeveloperApplication",
    data: "DeveloperApplication",
    security: "SecurityApplication",
};

const CATEGORY_FEATURE = {
    pdf: (name) => `Work with PDF files using ${name}`,
    images: (name) => `Edit or convert images with ${name}`,
    audio: (name) => `Process audio or video with ${name}`,
    developer: (name) => `Run ${name} on code and developer data`,
    data: (name) => `Transform tables and data with ${name}`,
    text: (name) => `Process text with ${name}`,
    design: (name) => `Design and preview with ${name}`,
    calc: (name) => `Calculate instantly with ${name}`,
    security: (name) => `Check hashes, encoding and privacy with ${name}`,
    business: (name) => `Handle invoices, money and office tasks with ${name}`,
    social: (name) => `Build social and marketing assets with ${name}`,
    files: (name) => `Zip, unzip and inspect files with ${name}`,
};

function jsList(items) {
    return `[\n${items.map((item) => `        ${JSON.stringify(item)},`).join("\n")}\n    ]`;
}

function layoutSource(spec) {
    return `import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/tool-seo";

const SPEC: ToolSeoSpec = {
    path: ${JSON.stringify(spec.path)},
    title: ${JSON.stringify(spec.title)},
    description: ${JSON.stringify(spec.description)},
    keywords: ${jsList(spec.keywords)},
    applicationCategory: ${JSON.stringify(spec.applicationCategory)},
    featureList: ${jsList(spec.featureList)},
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
`;
}

function writeLayout(slug, spec) {
    const dir = join(root, "app", slug);
    if (!existsSync(dir)) mkdirSync(dir);
    writeFileSync(join(dir, "layout.tsx"), layoutSource(spec));
}

function catalogSpec(entry) {
    const { slug, name, category } = entry;
    const baseDesc = entry.description || `${name} — free online tool.`;
    const description = baseDesc.endsWith(".")
        ? `${baseDesc} Free, private, runs 100% in your browser with no file uploads.`
        : `${baseDesc}. Free, private, runs 100% in your browser with no file uploads.`;
    const lead = CATEGORY_FEATURE[category]?.(name) ?? `${name} runs entirely in your browser`;
    return {
        path: `/${slug}`,
        title: name,
        description,
        keywords: Array.from(
            new Set([
                name.toLowerCase(),
                ...slug.split("-").filter(Boolean),
                ...(CATEGORY_KEYWORDS[category] ?? []),
                "free online tool",
                "client-side",
                "privacy first",
                "no signup",
                "web utils",
            ]),
        ),
        applicationCategory: APP_CATEGORY[category] ?? "UtilitiesApplication",
        featureList: [
            lead,
            "Runs entirely in your browser",
            "Files and inputs never leave your device",
            "Nothing is uploaded",
            "Free, no signup",
        ],
    };
}

let pages = 0;
let layouts = 0;
for (const entry of entries) {
    const { slug } = entry;
    if (skipSlugs.has(slug) || slug.includes("/") || slug.startsWith("[")) continue;
    const dir = join(root, "app", slug);
    if (!existsSync(dir)) mkdirSync(dir);
    const page = join(dir, "page.tsx");
    const toolName = slug
        .split(/[^a-z0-9]+/)
        .filter(Boolean)
        .map((part) => part[0].toUpperCase() + part.slice(1))
        .join("");
    const exportName = (/^[0-9]/.test(toolName) ? `Tool${toolName}` : toolName) + "Page";
    if (!existsSync(page)) {
        writeFileSync(
            page,
            `import { ${exportName} } from "@/components/tools/${slug}";\nimport { catalogMetadata } from "@/lib/catalog";\n\nexport const metadata = catalogMetadata(${JSON.stringify(slug)});\n\nexport default function Page() {\n    return <${exportName} />;\n}\n`,
        );
        pages += 1;
    }
    writeLayout(slug, catalogSpec(entry));
    layouts += 1;
}

const FORMAT_SPECS = [
    {
        slug: "html-preview",
        title: "HTML Viewer & Live Preview",
        description:
            "Preview HTML as you type, with one-click Bootstrap 5 and Tailwind CSS, then open the result full page. Free online HTML viewer that runs in your browser.",
        keywords: ["html viewer", "html formatter", "html preview", "html online", "online viewer", "syntax highlighting"],
        feature: "Format and preview HTML in this browser",
    },
    {
        slug: "json-formatter",
        title: "JSON Formatter & Validator",
        description:
            "Format, validate and repair JSON online, then explore it as a collapsible tree or an editable table. Free, fast, and private: your JSON never leaves the browser.",
        keywords: ["json viewer", "json formatter", "json preview", "json online", "online viewer", "syntax highlighting"],
        feature: "Format and preview JSON in this browser",
    },
    {
        slug: "yaml-formatter",
        title: "YAML Formatter & Validator",
        description:
            "Validate and re-indent YAML online with syntax highlighting. Free YAML formatter that runs entirely in your browser, so nothing is uploaded.",
        keywords: ["yaml viewer", "yaml formatter", "yaml preview", "yaml online", "online viewer", "syntax highlighting"],
        feature: "Format and preview YAML in this browser",
    },
    {
        slug: "react-preview",
        title: "React JSX Viewer & Formatter",
        description:
            "View and format React JSX/TSX components with syntax highlighting. Free online formatter that runs entirely in your browser.",
        keywords: ["react viewer", "jsx formatter", "react preview", "jsx online", "online viewer", "syntax highlighting"],
        feature: "Format and preview React (JSX) in this browser",
    },
    {
        slug: "markdown-preview",
        title: "Markdown Previewer",
        description:
            "Write Markdown and see a live GitHub-flavored preview with tables, task lists and fenced code blocks. Free and runs entirely in your browser.",
        keywords: ["markdown viewer", "markdown formatter", "markdown preview", "markdown online", "online viewer", "syntax highlighting"],
        feature: "Format and preview Markdown in this browser",
    },
    {
        slug: "xml-formatter",
        title: "XML Formatter & Viewer",
        description:
            "Pretty-print XML and inspect it with syntax highlighting. Free online XML formatter and viewer that runs entirely in your browser.",
        keywords: ["xml viewer", "xml formatter", "xml preview", "xml online", "online viewer", "syntax highlighting"],
        feature: "Format and preview XML in this browser",
    },
    {
        slug: "svg-viewer",
        title: "SVG Viewer & Editor",
        description:
            "Paste SVG code and preview the graphic instantly next to the highlighted markup, then download it. Free SVG viewer that runs in your browser.",
        keywords: ["svg viewer", "svg formatter", "svg preview", "svg online", "online viewer", "syntax highlighting"],
        feature: "Format and preview SVG in this browser",
    },
    {
        slug: "csv-viewer",
        title: "CSV Viewer & Editor",
        description:
            "Open CSV files as a sortable, editable table, then copy or download the result. Free online CSV viewer and editor that runs in your browser.",
        keywords: ["csv viewer", "csv formatter", "csv preview", "csv online", "online viewer", "syntax highlighting"],
        feature: "Format and preview CSV in this browser",
    },
    {
        slug: "android-xml-viewer",
        title: "Android XML Layout Viewer",
        description:
            "Preview Android XML layout files with attribute-aware highlighting. Free online Android layout viewer that runs entirely in your browser.",
        keywords: ["android xml viewer", "android xml formatter", "android xml preview", "android xml online", "online viewer", "syntax highlighting"],
        feature: "Format and preview Android XML in this browser",
    },
];

let formats = 0;
for (const item of FORMAT_SPECS) {
    writeLayout(item.slug, {
        path: `/${item.slug}`,
        title: item.title,
        description: item.description,
        keywords: item.keywords,
        applicationCategory: "DeveloperApplication",
        featureList: [
            item.feature,
            "Syntax highlighting",
            "Nothing is uploaded",
            "Free, no signup",
            "Runs entirely client-side",
        ],
    });
    formats += 1;
}

const RICH_SPECS = [
    {
        slug: "ai-image-checker",
        title: "AI Image Checker – Content Credentials & AI Metadata Viewer",
        description:
            "Check if an image carries AI-generation metadata: C2PA Content Credentials, the IPTC digital source type, Stable Diffusion, ComfyUI and other generator parameters, and EXIF generator names. Runs in your browser; nothing is uploaded.",
        keywords: [
            "ai image checker",
            "is this image ai generated",
            "c2pa viewer",
            "content credentials checker",
            "ai metadata viewer",
            "stable diffusion png info",
            "digital source type",
            "ai image detector metadata",
        ],
        applicationCategory: "MultimediaApplication",
        featureList: [
            "Detects C2PA Content Credentials manifests in JPEG, PNG and WebP",
            "Reads the IPTC DigitalSourceType (trainedAlgorithmicMedia and related values)",
            "Finds Stable Diffusion, ComfyUI, InvokeAI and NovelAI generation parameters",
            "Names known AI generators found in XMP and EXIF",
            "Shows the raw XMP and PNG text metadata",
            "Runs entirely client-side",
        ],
    },
    {
        slug: "api-client",
        title: "API Client – Online HTTP Request Tester",
        description:
            "Send GET, POST, PUT, PATCH and DELETE requests from your browser, set query params, headers and a JSON or form body, inspect the status, timing, headers and response, and copy the request as cURL.",
        keywords: [
            "api client",
            "online api tester",
            "http request tester",
            "rest client online",
            "test api online",
            "send post request online",
            "curl generator",
            "api request tool",
        ],
        applicationCategory: "DeveloperApplication",
        featureList: [
            "GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS requests",
            "Query parameter and header editors",
            "JSON, plain-text and form-encoded request bodies",
            "Response status, timing, size, headers and pretty-printed JSON",
            "Copy any request as a cURL command",
            "Request history stored only in your browser",
        ],
    },
    {
        slug: "code-video",
        title: "Code Typing Video Generator",
        description:
            "Turn any code snippet into a typing-animation video. Pick a theme, speed, and resolution, then export as 4K/120fps MP4 or a PNG — all in your browser.",
        keywords: [
            "code video generator",
            "coding typing animation",
            "code snippet video",
            "programming video maker",
            "code to video",
            "carbon alternative",
            "4k code video",
            "code screenshot",
            "code to mp4",
        ],
        applicationCategory: "DeveloperApplication",
        featureList: [
            "Typing-animation video export up to 4K at 120fps (MP4)",
            "PNG export of the fully-typed code block",
            "Syntax highlighting for 20+ languages",
            "Adjustable typing speed, syntax theme, and background",
            "Runs entirely client-side — no upload",
        ],
    },
    {
        slug: "code-visualizer",
        title: "Code Visualizer — Step-by-Step Code Debugger",
        description:
            "Step through JavaScript or Python line by line and watch variables, the call stack, and heap objects update live — a Python-Tutor-style execution visualizer that runs entirely in your browser.",
        keywords: [
            "code visualizer",
            "code execution visualizer",
            "step through code",
            "python tutor alternative",
            "javascript debugger online",
            "python debugger online",
            "visualize code execution",
            "call stack visualizer",
            "variable tracer",
        ],
        applicationCategory: "DeveloperApplication",
        featureList: [
            "Step-by-step execution for JavaScript and Python",
            "Live call stack and variable frames",
            "Visual heap diagram with reference arrows, Python-Tutor style",
            "Play/pause/step/scrub playback controls",
            "Runs entirely client-side — no upload",
        ],
    },
    {
        slug: "image-editor",
        title: "Image Editor",
        description:
            "Crop, resize, rotate, and color-adjust an image, then export it as PNG or JPEG. Runs entirely in your browser, nothing is uploaded.",
        keywords: [
            "image editor",
            "crop image online",
            "resize image online",
            "rotate image online",
            "image filter online",
            "photo editor online",
            "jpeg png converter",
            "browser image editor",
            "free image cropper",
        ],
        applicationCategory: "MultimediaApplication",
        featureList: [
            "Freeform crop with draggable handles",
            "Resize with optional aspect-ratio lock",
            "Rotate in 90° steps and flip horizontally or vertically",
            "Brightness, contrast, saturation, and blur adjustments",
            "Grayscale, sepia, and invert filters",
            "Export as PNG or JPEG with adjustable quality",
            "Runs entirely client-side — no upload",
        ],
    },
    {
        slug: "signature",
        title: "Digital Signature – Sign & Verify Files Online",
        description:
            "Generate a key pair, digitally sign text or files, and verify signatures with ECDSA, Ed25519 or RSA-PSS. Uses the browser's Web Crypto API; keys and files never leave your device.",
        keywords: [
            "digital signature online",
            "sign file online",
            "verify signature",
            "ecdsa sign verify",
            "ed25519 online",
            "rsa-pss signature",
            "generate key pair",
            "pem public key",
            "web crypto",
        ],
        applicationCategory: "SecurityApplication",
        featureList: [
            "ECDSA P-256, ECDSA P-384, Ed25519 and RSA-PSS key pairs",
            "Sign text or any file",
            "Verify a signature against a public key",
            "PEM key import and export with SHA-256 fingerprint",
            "Runs entirely client-side with Web Crypto",
        ],
    },
    {
        slug: "system-design",
        title: "System Design Diagram Tool – Architecture Diagram Maker",
        description:
            "Draw system design and software architecture diagrams: drag load balancers, services, databases, caches, queues and CDNs onto a canvas, connect them, start from templates, and export SVG or JSON. Runs in your browser.",
        keywords: [
            "system design diagram",
            "architecture diagram tool",
            "system design tool online",
            "software architecture diagram",
            "cloud architecture diagram",
            "system design interview",
            "draw system design",
        ],
        applicationCategory: "DeveloperApplication",
        featureList: [
            "22 system components: clients, DNS, CDN, load balancer, API gateway, services, workers, databases, caches, queues, streams and more",
            "Drag-and-drop canvas with labelled and asynchronous (dashed) connections",
            "Templates: three-tier web app, URL shortener, chat, media upload pipeline",
            "Autosave in the browser, JSON save and open",
            "SVG export in light or dark theme",
        ],
    },
    {
        slug: "video-editor",
        title: "Video Editor",
        description:
            "Trim a video and adjust brightness, contrast, saturation, rotation, and flip — then export the clip as WebM. Runs entirely in your browser, nothing is uploaded.",
        keywords: [
            "video editor",
            "trim video online",
            "video cropper",
            "video filter online",
            "rotate video online",
            "flip video online",
            "webm export",
            "browser video editor",
            "free video trimmer",
        ],
        applicationCategory: "MultimediaApplication",
        featureList: [
            "Trim video clips by dragging in/out points",
            "Adjust brightness, contrast, and saturation",
            "Rotate in 90° steps and flip horizontally or vertically",
            "Grayscale, sepia, and invert filters",
            "Export the trimmed clip as WebM",
            "Runs entirely client-side — no upload",
        ],
    },
];

let rich = 0;
for (const item of RICH_SPECS) {
    writeLayout(item.slug, {
        path: `/${item.slug}`,
        title: item.title,
        description: item.description,
        keywords: item.keywords,
        applicationCategory: item.applicationCategory,
        featureList: item.featureList,
    });
    rich += 1;
}

console.log(
    `catalog pages: ${pages} pages, ${layouts} ToolSeo layouts, ${formats} format layouts, ${rich} dedicated layouts, ${entries.length} catalog slugs`,
);
