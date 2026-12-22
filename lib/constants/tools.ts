import {
    Clock,
    Database,
    FileCode,
    type LucideIcon,
    Shield,
    PenTool,
    FilePlus,
    Eye,
    Key,
    Clapperboard,
    Bug,
    Video,
    ImagePlus,
    Workflow,
    CircuitBoard,
    QrCode,
    Waypoints,
    FileSignature,
    FileSearch,
    Network,
    Globe,
    Braces,
    FileText,
    Table,
    Image as ImageIcon,
    Smartphone,
    Atom,
    FileCode2,
    ListTree,
    Type,
    Palette,
    Calculator,
    Briefcase,
    Share2,
    Archive,
    Music,
    Code2,
} from 'lucide-react';
import { PREVIEWABLE_FORMATS, routeForFormat } from '@/lib/constants/formats';
import { seoForFormat } from '@/lib/format-labels';
import { TOOLBOX_CATALOG, type CatalogCategoryId } from '@/lib/catalog/categories';

const FORMAT_ICONS: Record<string, LucideIcon> = {
    html: Globe,
    json: Braces,
    yaml: ListTree,
    react: Atom,
    markdown: FileText,
    xml: FileCode2,
    svg: ImageIcon,
    csv: Table,
    'android-xml': Smartphone,
};

export interface ToolSubOption {
    name: string;
    href: string;
}

export interface Tool {
    id: string;
    name: string;
    description: string;
    href: string;
    category: string;
    status: 'Available' | 'Coming Soon' | 'Beta';
    icon: LucideIcon;
    subOptions?: ToolSubOption[];
    isNew?: boolean;
}

export interface Category {
    id: string;
    label: string;
    description: string;
}

export const TOOL_CATEGORIES: Category[] = [
    {
        id: "core",
        label: "Core Workspace",
        description: "Primary development environments for coding and previewing"
    },
    {
        id: "formats",
        label: "Document Formats",
        description: "Format-specific viewers for HTML, XML, CSV, etc."
    },
    {
        id: "time",
        label: "Time & Date",
        description: "Comprehensive epoch, timezone, and duration utilities"
    },
    {
        id: "crypto",
        label: "Cryptography",
        description: "Hashing, encryption, and secure text processing"
    },
    {
        id: "media",
        label: "Media & Assets",
        description: "Converters and optimizers for images, videos, and fonts"
    },
    {
        id: "utilities",
        label: "Utilities",
        description: "Practical generators and everyday developer utilities"
    },
    {
        id: "pdf",
        label: "PDF & Documents",
        description: "Merge, split, rotate, convert and stamp PDFs in this tab"
    },
    {
        id: "images",
        label: "Images",
        description: "Resize, convert, compress and edit pictures locally"
    },
    {
        id: "audio",
        label: "Audio & Video",
        description: "Trim, convert and inspect audio and video files on this device"
    },
    {
        id: "developer",
        label: "Developer",
        description: "Encoders, hashers, formatters and other programming utilities"
    },
    {
        id: "data",
        label: "Data & Spreadsheets",
        description: "CSV, JSON and table tools that never leave the browser"
    },
    {
        id: "text",
        label: "Text & Writing",
        description: "Count, convert case, compare and generate text locally"
    },
    {
        id: "design",
        label: "Design & Color",
        description: "Palettes, contrast, mockups and visual helpers"
    },
    {
        id: "calc",
        label: "Calculators",
        description: "Unit, finance and everyday calculators"
    },
    {
        id: "security",
        label: "Security & Privacy",
        description: "Hashing, encoding and privacy checks that stay on this device"
    },
    {
        id: "business",
        label: "Business & Finance",
        description: "Invoices, interest, payroll and office helpers"
    },
    {
        id: "social",
        label: "Social & Marketing",
        description: "Preview cards, UTM links and social image helpers"
    },
    {
        id: "files",
        label: "Files & Archives",
        description: "Zip, unzip and inspect files without uploading them"
    }
];

const CATALOG_ICONS: Record<CatalogCategoryId, LucideIcon> = {
    pdf: FileText,
    images: ImageIcon,
    audio: Music,
    developer: Code2,
    data: Table,
    text: Type,
    design: Palette,
    calc: Calculator,
    security: Shield,
    business: Briefcase,
    social: Share2,
    files: Archive,
};

/** Dedicated OfflineToolPage slugs that actually run. The rest of the catalog is Coming Soon. */
export const IMPLEMENTED_CATALOG_SLUGS = new Set<string>([
    "percentage-change-calculator",
    "circle-calculator",
    "gcd-lcm-calculator",
    "factorial-calculator",
    "modulo-calculator",
    "logarithm-calculator",
    "quadratic-equation-solver",
    "permutation-combination",
    "fancy-text-generator",
    "caption-formatter",
    "hashtag-suggester",
    "email-subject-tester",
    "emoji-picker",
    "extract-urls",
    "extract-phone-numbers",
    "extract-numbers",
    "extract-mentions",
    "extract-hashtags",
    "serp-snippet-preview",
    "open-graph-preview",
    "schema-markup-generator",
    "vat-number-validator",
    "percentage-calculator",
    "bmi-calculator",
    "fuel-cost-calculator",
    "electricity-cost-calculator",
    "ohms-law",
    "average-calculator",
    "weighted-average-calculator",
    "standard-deviation-calculator",
    "rounding-calculator",
    "scientific-notation",
    "significant-figures",
    "ean-13-barcode",
    "upc-a-barcode",
    "vcard-qr-code",
    "simple-bill-generator",
    "receipt-generator",
    "quote-generator",
    "purchase-order-generator",
    "proforma-invoice",
    "packing-slip-generator",
    "credit-note-generator",
    "timesheet-to-invoice",
    "uppercase",
    "lowercase",
    "title-case",
    "sentence-case",
    "camel-case",
    "pascal-case",
    "snake-case",
    "kebab-case",
    "constant-case",
    "dot-case",
    "path-case",
    "sort-lines",
    "shuffle-lines",
    "reverse-lines",
    "remove-duplicate-lines",
    "remove-empty-lines",
    "trim-whitespace",
    "remove-extra-spaces",
    "line-numbers",
    "add-prefix-suffix",
    "character-counter",
    "sentence-counter",
    "paragraph-counter",
    "line-counter",
    "reading-time-calculator",
    "tip-calculator",
    "simple-interest-calculator",
    "savings-goal-calculator",
    "salary-converter",
    "rule-of-72",
    "roi-calculator",
    "roas-calculator",
    "profit-margin-calculator",
    "payback-period-calculator",
    "npv-irr-calculator",
    "net-worth-calculator",
    "mortgage-calculator",
    "emi-calculator",
    "sip-calculator",
    "vat-sales-tax-calculator",
    "saas-metrics-calculator",
    "revenue-calculator",
    "word-wrap",
    "whitespace-visualizer",
    "unicode-normalizer",
    "text-repeater",
    "text-cleaner",
    "text-analyzer",
    "strip-html-tags",
    "smart-quotes-to-straight",
    "slug-generator",
    "rot13",
    "reverse-text",
    "repeated-phrase-finder",
    "remove-diacritics",
    "palindrome-checker",
    "nato-phonetic-alphabet",
    "morse-code-translator",
    "markdown-toc-generator",
    "markdown-link-extractor",
    "markdown-table-generator",
    "letter-frequency",
    "duplicate-word-finder",
    "html-entity-decoder",
    "url-decoder",
    "utm-remover",
    "tracking-link-cleaner",
    "query-string-parser",
    "query-string-builder",
    "text-to-binary",
    "text-to-octal",
    "text-to-hex",
    "text-to-ascii-codes",
    "hex-to-text",
    "base64-decoder",
    "base32-codec",
    "base58-base85-codec",
    "unicode-escape-converter",
    "unicode-code-points",
    "unicode-character-inspector",
    "string-escaper",
    "regex-escape",
    "css-minifier",
    "sql-minifier",
    "html-minifier",
    "json-to-typescript",
    "git-branch-name-generator",
    "semver-parser",
    "chmod-calculator",
    "punycode-converter",
    "common-ports-reference",
    "tsv-to-csv",
    "csv-to-tsv",
    "csv-delimiter-converter",
    "csv-transpose",
    "csv-duplicate-rows",
    "csv-random-sample",
    "csv-missing-values",
    "csv-cleaner",
    "csv-formatter",
    "csv-analyzer",
    "csv-sort-filter",
    "csv-split-column",
    "csv-merge-columns",
    "csv-to-sql",
    "json-to-sql",
    "sql-in-clause-generator",
    "json-to-csv",
    "csv-json-converter",
    "json-flatten",
    "json-unflatten",
    "json-string-escape",
    "json-string-unescape",
    "json-minifier",
    "json-sort-keys",
    "json-validator",
    "json-to-xml",
    "ndjson-converter",
    "json-schema-generator",
    "frequency-counter",
    "dotenv-ini-converter",
    "length-converter",
    "weight-converter",
    "temperature-converter",
    "volume-converter",
    "area-converter",
    "speed-converter",
    "data-size-converter",
    "cooking-converter",
    "number-base-converter",
    "number-to-words",
    "big-number-calculator",
    "bitwise-calculator",
    "fraction-calculator",
    "exponent-root-calculator",
    "probability-calculator",
    "aspect-ratio-calculator",
    "dpi-print-size-calculator",
    "running-pace-calculator",
    "speed-distance-time",
    "duration-calculator",
    "sleep-calculator",
    "day-of-week-finder",
    "week-number",
    "add-subtract-days",
    "date-difference-calculator",
    "age-calculator",
    "unix-timestamp-converter",
    "final-grade-calculator",
    "unit-price-comparison",
    "discount-calculator",
    "cagr-calculator",
    "ctr-calculator",
    "cpm-calculator",
    "cpc-calculator",
    "conversion-rate-calculator",
    "compound-interest-calculator",
    "commission-calculator",
    "break-even-calculator",
    "loan-calculator",
    "inflation-calculator",
    "meeting-cost-calculator",
    "freelance-rate-calculator",
    "eoq-calculator",
    "depreciation-calculator",
    "headline-analyzer",
    "blank-character-copier",
    "sitemap-xml-generator",
    "social-image-size-guide",
    "markup-calculator",
    "keyword-density-checker",
    "triangle-calculator",
    "roman-numeral-converter",
    "hashtag-formatter",
    "fancy-to-plain-text",
    "meta-tag-generator",
    "split-bill-calculator",
    "fetch-code-generator",
    "html-to-jsx",
    "braille-translator",

    "http-headers-reference",

    "html-to-markdown",
    "docx-to-markdown",
    "merge-pdf",
    "split-pdf",
    "rotate-pdf",
    "sprite-sheet-generator",
    "image-combiner",
    "images-to-pdf",
    "pdf-to-text",
    "pdf-page-counter",

    "tiff-to-png",

    "time-calculator",
    "word-counter",
    "case-converter",
    "extract-emails",
    "base64",
    "html-formatter",
    "hash-generator",
    "url-encoder",
    "zip-maker",
    "zip-extractor",
    "csv-to-xlsx",
    "xlsx-to-csv",
    "excel-viewer",
    "excel-to-pdf",
    "halftone-effect",

    "github-url-parser",
    "image-color-picker",
    "time-card-calculator",
    "cursive-text-generator",
    "facebook-cover-image",
    "totp-generator",
    "stereo-mono-converter",
    "screen-recorder",
    "video-converter",
    "ip-address-converter",
    "ip-range-to-cidr",
    "join-split-lines",
    "classical-ciphers",
    "unit-converter",
    "expense-report",

    "image-color-blindness-preview",

    "subtitle-converter",
    "subtitle-sync-shifter",

    "tap-tempo",

    "video-to-gif",

    "git-command-reference",

    "http-status-codes",

    "ipv6-calculator",

    "stopwatch",

    "html-validator",

    "find-and-replace",

    "email-list-cleaner",

    "bubble-text-generator",
    "pdf-page-dimensions",
    "gitignore-generator",
    "html-entity-encoder",
    "ascii-table",
    "bold-text-generator",
    "robots-txt-generator",
    "code-to-image",
    "graphql-formatter",
    "video-to-mp3",
    "youtube-chapters-formatter",
    "social-character-counter",
    "thread-splitter",
    "url-parser",
    "barcode-generator",
    "secret-key-generator",
    "wifi-qr-code",
    "passphrase-generator",
    "password-strength-checker",
    "password-generator",
    "mic-camera-test",
    "webcam-photo",
    "voice-recorder",
    "webcam-recorder",
]);

const FEATURED_CATALOG_SLUGS = IMPLEMENTED_CATALOG_SLUGS;

const CORE_TOOLS: Tool[] = [
    {
        id: "draw-tool",
        name: "Quick Draw",
        description: "Simple canvas-based sketching and drawing tool for quick ideas",
        href: "/draw",
        category: "core",
        status: "Available",
        icon: PenTool,
        isNew: true
    },
    {
        id: "editor",
        name: "Text Editor",
        description: "Notepad++-style text editor with tabs, syntax highlighting for many languages, and auto-save",
        href: "/editor",
        category: "core",
        status: "Available",
        icon: FileCode
    },
    // {
    //     id: "ide",
    //     name: "Power IDE",
    //     description: "Integrated development environment with real-time feedback and advanced debugging",
    //     href: "/ide",
    //     category: "core",
    //     status: "Available",
    //     icon: Rocket
    // },
    // One tool per format, each at its own top-level URL (see FORMAT_ROUTES).
    ...PREVIEWABLE_FORMATS.map((fmt): Tool => ({
        id: `format-${fmt}`,
        name: seoForFormat(fmt).title,
        description: seoForFormat(fmt).description,
        href: routeForFormat(fmt),
        category: "formats",
        status: "Available",
        icon: FORMAT_ICONS[fmt] ?? Eye,
    })),
    {
        id: "epoch-converter",
        name: "Epoch Converter",
        description: "Convert between Unix timestamps and human-readable dates",
        href: "/time",
        category: "time",
        status: "Available",
        icon: Clock
    },
    {
        id: "password-tool",
        name: "Password Generator & Checker",
        description: "Generate highly secure passwords and check their strength against leaked databases using WebAssembly",
        href: "/password",
        category: "crypto",
        status: "Available",
        icon: Key
    },
    {
        id: "uuid-generator",
        name: "UUID Generator",
        description: "Generate v4 UUIDs for your applications and tests",
        href: "/crypto",
        category: "crypto",
        status: "Available",
        icon: Shield,
        isNew: true
    },
    {
        id: "dummy-file",
        name: "Dummy File Generator",
        description: "Create placeholder files of any size or type for testing",
        href: "/dummy",
        category: "core",
        status: "Available",
        icon: FilePlus,
        isNew: true
    },
    {
        id: "sql-visualizer",
        name: "SQL Visualizer",
        description: "Turn CREATE TABLE statements into ER diagrams and SELECT queries into readable execution pipelines",
        href: "/sql-visualization",
        category: "core",
        status: "Available",
        icon: Database,
        isNew: true
    },
    {
        id: "code-video",
        name: "Code Typing Video",
        description: "Turn a code snippet into a typing-animation video with playback controls, then export as 4K/120fps MP4 or a PNG snapshot",
        href: "/code-video",
        category: "media",
        status: "Available",
        icon: Clapperboard,
        isNew: true
    },
    {
        id: "uml-editor",
        name: "UML Diagram Editor",
        description: "Write class, sequence, activity, state and use case diagrams as text, preview them live, and export SVG or PNG",
        href: "/uml",
        category: "core",
        status: "Available",
        icon: Workflow,
        isNew: true
    },
    {
        id: "circuit-simulator",
        name: "Circuit Simulator",
        description: "Wire up batteries, resistors, bulbs, LEDs, switches and capacitors and watch voltages and currents update live",
        href: "/circuit",
        category: "core",
        status: "Available",
        icon: CircuitBoard,
        isNew: true
    },
    {
        id: "code-visualizer",
        name: "Code Visualizer",
        description: "Step through JavaScript or Python line by line and watch variables, the call stack, and heap objects update live",
        href: "/code-visualizer",
        category: "core",
        status: "Available",
        icon: Bug,
        isNew: true
    },
    {
        id: "video-editor",
        name: "Video Editor",
        description: "Trim a video and adjust brightness, contrast, saturation, rotation, and flip, then export the clip as WebM",
        href: "/video-editor",
        category: "media",
        status: "Available",
        icon: Video,
        isNew: true
    },
    {
        id: "image-editor",
        name: "Image Editor",
        description: "Crop, resize, rotate, and color-adjust an image, then export it as PNG or JPEG",
        href: "/image-editor",
        category: "media",
        status: "Available",
        icon: ImagePlus,
        isNew: true
    },
    {
        id: "qr-code-generator",
        name: "QR Code Generator",
        description: "Generate customizable QR codes for URLs, text, email, phone numbers, and Wi-Fi",
        href: "/qr",
        category: "utilities",
        status: "Available",
        icon: QrCode,
        isNew: true
    },
    {
        id: "api-client",
        name: "API Client",
        description: "Send GET, POST, PUT, PATCH and DELETE requests, edit params, headers and body, inspect the response and copy it as cURL",
        href: "/api-client",
        category: "core",
        status: "Available",
        icon: Waypoints,
        isNew: true
    },
    {
        id: "digital-signature",
        name: "Digital Signature",
        description: "Generate a key pair, sign text or files, and verify signatures with ECDSA, Ed25519 or RSA-PSS using Web Crypto",
        href: "/signature",
        category: "crypto",
        status: "Available",
        icon: FileSignature,
        isNew: true
    },
    {
        id: "ai-image-checker",
        name: "AI Image Checker",
        description: "See whether an image carries AI-generation metadata: C2PA Content Credentials, IPTC digital source type and generator parameters",
        href: "/ai-image-checker",
        category: "media",
        status: "Available",
        icon: FileSearch,
        isNew: true
    },
    {
        id: "system-design",
        name: "System Design",
        description: "Drag load balancers, services, databases, caches and queues onto a canvas, connect them, and export architecture diagrams as SVG",
        href: "/system-design",
        category: "core",
        status: "Available",
        icon: Network,
        isNew: true
    }
];

const existingHrefs = new Set(CORE_TOOLS.map((tool) => tool.href));

const CATALOG_TOOLS: Tool[] = TOOLBOX_CATALOG.filter((entry) => !existingHrefs.has(`/${entry.slug}`)).map(
    (entry): Tool => ({
        id: `catalog-${entry.slug}`,
        name: entry.name,
        description: entry.description,
        href: `/${entry.slug}`,
        category: entry.category,
        status: IMPLEMENTED_CATALOG_SLUGS.has(entry.slug) ? "Available" : "Coming Soon",
        icon: CATALOG_ICONS[entry.category],
        isNew: FEATURED_CATALOG_SLUGS.has(entry.slug),
    }),
);

export const TOOLS: Tool[] = [...CORE_TOOLS, ...CATALOG_TOOLS];

/**
 * Tools that work today: the only ones navigation (sidebar, command menu, homepage) lists.
 * Coming Soon placeholders stay reachable by URL but noindex and ad-free; listing hundreds of them
 * made the site read as "under construction", which AdSense treats as low-value inventory.
 */
export const LISTED_TOOLS: Tool[] = TOOLS.filter((tool) => tool.status === "Available");

/** Ready tools first, original order otherwise — keeps the catalog easy to scan. */
export function sortToolsByAccess(tools: Tool[]): Tool[] {
    return [...tools].sort((a, b) => Number(b.status === "Available") - Number(a.status === "Available"));
}
