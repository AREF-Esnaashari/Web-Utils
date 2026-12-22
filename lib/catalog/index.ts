import type { Metadata } from "next";
import { toolOgImages } from "@/lib/og/og-image";
import { LOCALES } from "@/lib/i18n";
import { TOOLBOX_CATALOG, type CatalogEntry } from "@/lib/catalog/categories";
import { metadataAlternates, stripLocalePrefix } from "@/lib/i18n/locale-url";

const BY_SLUG = new Map(TOOLBOX_CATALOG.map((entry) => [entry.slug, entry]));


const DEDICATED_CATALOG_PAGES = new Set([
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
    "pdf-page-dimensions",
    "halftone-effect",
    "image-color-blindness-preview",
    "image-color-picker",
    "image-combiner",
    "sprite-sheet-generator",
    "tiff-to-png",
    "screen-recorder",
    "stereo-mono-converter",
    "subtitle-sync-shifter",
    "tap-tempo",
    "video-converter",
    "video-to-gif",
    "fetch-code-generator",
    "git-command-reference",
    "github-url-parser",
    "html-formatter",
    "html-validator",
    "html-to-jsx",
    "http-headers-reference",
    "http-status-codes",
    "ip-address-converter",
    "ip-range-to-cidr",
    "ipv6-calculator",
    "braille-translator",
    "classical-ciphers",
    "docx-to-markdown",
    "email-list-cleaner",
    "find-and-replace",
    "html-to-markdown",
    "join-split-lines",
    "stopwatch",
    "time-calculator",
    "unit-converter",
    "totp-generator",
    "expense-report",
    "bubble-text-generator",
    "merge-pdf",
    "split-pdf",
    "rotate-pdf",
    "images-to-pdf",
    "pdf-to-text",
    "word-counter",
    "case-converter",
    "extract-emails",
    "base64",
    "hash-generator",
    "url-encoder",
    "zip-maker",
    "zip-extractor",
    "csv-to-xlsx",
    "xlsx-to-csv",
    "excel-viewer",
    "excel-to-pdf",
    "time-card-calculator",
    "cursive-text-generator",
    "facebook-cover-image",
    "pdf-page-counter",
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
    "subtitle-converter",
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

const TAKEN_SLUGS = new Set([
    "editor",
    "draw",
    "time",
    "crypto",
    "password",
    "dummy",
    "sql-visualization",
    "uml",
    "circuit",
    "code-video",
    "code-visualizer",
    "video-editor",
    "image-editor",
    "qr",
    "api-client",
    "signature",
    "ai-image-checker",
    "system-design",
    "html-preview",
    "json-formatter",
    "yaml-formatter",
    "react-preview",
    "markdown-preview",
    "xml-formatter",
    "svg-viewer",
    "csv-viewer",
    "android-xml-viewer",
    "settings",
    "documentation",
    "ide",
    "docs",
    "about",
    "faq",
    "contact",
    "privacy",
    "terms",
    ...LOCALES.map((locale) => locale.id),
]);

export function catalogEntry(slug: string): CatalogEntry | undefined {
    return BY_SLUG.get(slug);
}

export function isCatalogSlug(slug: string): boolean {
    return BY_SLUG.has(slug);
}

export function isCatalogPath(path: string): boolean {
    if (!path.startsWith("/") || path === "/") return false;
    const slug = path.slice(1);
    if (!slug || slug.includes("/")) return false;
    if (TAKEN_SLUGS.has(slug)) return false;
    return BY_SLUG.has(slug);
}

export function catalogStaticSlugs(): string[] {
    return TOOLBOX_CATALOG.map((entry) => entry.slug).filter(
        (slug) => !TAKEN_SLUGS.has(slug) && !DEDICATED_CATALOG_PAGES.has(slug),
    );
}

export function isShippedCatalogSlug(slug: string): boolean {
    return DEDICATED_CATALOG_PAGES.has(slug);
}

/** Implemented catalog tools: indexable, so they belong in the sitemap. */
export function shippedCatalogSlugs(): string[] {
    return [...DEDICATED_CATALOG_PAGES];
}

/** Unimplemented catalog routes: thin Coming Soon pages, not ad inventory. */
export function isThinCatalogPath(path: string): boolean {
    if (!path.startsWith("/") || path === "/") return false;
    const slug = path.slice(1);
    if (!slug || slug.includes("/")) return false;
    if (DEDICATED_CATALOG_PAGES.has(slug)) return false;
    return isCatalogPath(path);
}

const NO_ADS_PATHS = new Set(["/settings", "/documentation", "/ide"]);

export function isAdsInventoryPath(pathname: string): boolean {
    const path = stripLocalePrefix(pathname);
    if (NO_ADS_PATHS.has(path)) return false;
    return !isThinCatalogPath(path);
}

const INDEXABLE_ROBOTS = {
    index: true,
    follow: true,
    googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large" as const,
        "max-snippet": -1,
        "max-video-preview": -1,
    },
};

const NOINDEX_ROBOTS = {
    index: false,
    follow: false,
    googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
    },
};

export function robotsForPath(path: string) {
    return isThinCatalogPath(path) ? NOINDEX_ROBOTS : INDEXABLE_ROBOTS;
}

export function catalogRobots(slug: string) {
    return robotsForPath(`/${slug}`);
}

/** First URL segment is a catalog slug with no extra path (`/bmi-calculator`). */
export function isCatalogCatchAll(locale: string, slug?: string[]): boolean {
    return (!slug || slug.length === 0) && isCatalogPath(`/${locale}`);
}

export function catalogStaticParams(): { locale: string; slug: string[] }[] {
    return catalogStaticSlugs().map((slug) => ({ locale: slug, slug: [] }));
}

const CATEGORY_KEYWORDS: Record<string, string[]> = {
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

export function catalogMetadata(slug: string): Metadata {
    return catalogLayoutMetadata(slug);
}

export function catalogLayoutMetadata(slug: string): Metadata {
    const entry = catalogEntry(slug);
    const title = entry?.name ?? slug;
    const baseDesc = entry?.description ?? `${title} — free online tool.`;
    const description = baseDesc.endsWith(".")
        ? `${baseDesc} Free, private, runs 100% in your browser with no file uploads.`
        : `${baseDesc}. Free, private, runs 100% in your browser with no file uploads.`;
    const slugWords = slug.split("-").filter(Boolean);
    const catKeywords = entry ? (CATEGORY_KEYWORDS[entry.category] ?? []) : [];
    const keywords = Array.from(
        new Set([
            title.toLowerCase(),
            ...slugWords,
            ...catKeywords,
            "free online tool",
            "client-side",
            "privacy first",
            "no signup",
            "web utils",
        ]),
    );
    const url = `https://webutils.site/${slug}`;
    const images = toolOgImages(`/${slug}`, title);

    return {
        title,
        description,
        keywords,
        alternates: metadataAlternates(`/${slug}`),
        openGraph: {
            type: "website",
            locale: "en_US",
            siteName: "Web Utils",
            title: `${title} | Web Utils`,
            description,
            url,
            images,
        },
        twitter: {
            card: "summary_large_image",
            title: `${title} | Web Utils`,
            description,
            images,
        },
        robots: catalogRobots(slug),
    };
}
