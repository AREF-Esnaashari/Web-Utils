import { BUBBLE_TEXT_STYLES } from "@/lib/bubble-text";
import type { CatalogCategoryId } from "@/lib/constants/toolbox-catalog";
import { catalogEntry } from "@/lib/catalog";

export type CatalogUi = "files" | "text" | "form";

export interface CatalogField {
    id: string;
    label: string;
    type: "text" | "number" | "select";
    options?: string[];
    placeholder?: string;
}

export interface CatalogSpec {
    ui: CatalogUi;
    op: string;
    accept?: string;
    multiple?: boolean;
    fields?: CatalogField[];
}

const has = (slug: string, ...parts: string[]) => parts.some((part) => slug.includes(part));

export function mergedCatalogFields(spec: CatalogSpec, fields: Record<string, string>): Record<string, string> {
    const merged: Record<string, string> = {};
    for (const field of spec.fields ?? []) {
        if (field.placeholder) merged[field.id] = field.placeholder;
        else if (field.type === "select" && field.options?.[0]) merged[field.id] = field.options[0];
    }
    for (const [id, value] of Object.entries(fields)) {
        if (value !== "") merged[id] = value;
    }
    return merged;
}

export function catalogSpec(slug: string): CatalogSpec {
    const entry = catalogEntry(slug);
    const category: CatalogCategoryId = entry?.category ?? "text";
    if (category === "pdf") return pdfSpec(slug);
    if (category === "images") return imageSpec(slug);
    if (category === "audio") return audioSpec(slug);
    if (category === "files") return filesSpec(slug);
    if (category === "data") return dataSpec(slug);
    if (category === "calc") return calcSpec(slug);
    if (category === "business") return businessSpec(slug);
    if (category === "security") return securitySpec(slug);
    if (category === "design") return designSpec(slug);
    if (category === "developer") return developerSpec(slug);
    if (category === "social") return socialSpec(slug);
    return textSpec(slug);
}

function pdfSpec(slug: string): CatalogSpec {
    const multiple = has(slug, "merge", "combine", "join", "interleave");
    const accept = has(slug, "image", "jpg", "png", "heic", "html", "markdown", "csv", "text-to-pdf", "docx")
        ? "application/pdf,.pdf,image/*,.txt,.md,.csv,.html"
        : "application/pdf,.pdf";
    if (has(slug, "text-to-pdf", "markdown-to-pdf", "html-to-pdf")) {
        return { ui: "text", op: "pdf" };
    }
    const fields: CatalogField[] = [];
    if (has(slug, "watermark", "stamp", "letterhead", "sign-pdf")) {
        fields.push({ id: "text", label: "Text", type: "text", placeholder: "CONFIDENTIAL" });
    }
    if (has(slug, "extract", "delete", "remove-pdf-page", "odd-even")) {
        fields.push(
            { id: "a", label: "Start page", type: "number", placeholder: "1" },
            { id: "b", label: "End page", type: "number", placeholder: "1" },
        );
    }
    return { ui: "files", op: "pdf", accept, multiple, fields: fields.length ? fields : undefined };
}

function imageSpec(slug: string): CatalogSpec {
    const isColorBlindPreview = slug === "image-color-blindness-preview";
    return {
        ui: has(slug, "placeholder", "text-favicon", "signature-generator") || isColorBlindPreview ? "form" : "files",
        op: "image",
        accept: slug === "tiff-to-png" ? "image/tiff,.tif,.tiff" : "image/*",
        multiple: has(slug, "batch", "collage", "stitch", "combine", "contact-sheet", "sprite", "gif-maker") || slug === "image-combiner",
        fields: has(slug, "placeholder")
            ? [
                  { id: "width", label: "Width", type: "number", placeholder: "1200" },
                  { id: "height", label: "Height", type: "number", placeholder: "630" },
                  { id: "text", label: "Text", type: "text", placeholder: "Preview" },
              ]
            : isColorBlindPreview
            ? [
                  { id: "mode", label: "Color Blindness Mode", type: "select", options: ["deuteranopia", "protanopia", "tritanopia"], placeholder: "deuteranopia" },
              ]
            : has(slug, "image-combiner")
            ? [
                  { id: "mode", label: "Mode", type: "select", options: ["side-by-side", "stacked", "overlay"], placeholder: "side-by-side" },
                  { id: "gap", label: "Gap (px)", type: "number", placeholder: "0" },
                  { id: "opacity", label: "Overlay opacity (%)", type: "number", placeholder: "50" },
              ]
            : undefined,
    };
}

function audioSpec(slug: string): CatalogSpec {
    return {
        ui: has(slug, "tone", "metronome", "noise-generator", "dtmf", "piano", "binaural", "frequency-sweep") ? "form" : "files",
        op: "audio",
        accept: "audio/*,video/*",
        multiple: has(slug, "join", "merger", "mixer"),
        fields: [
            { id: "hz", label: "Frequency (Hz)", type: "number", placeholder: "440" },
            { id: "seconds", label: "Seconds", type: "number", placeholder: "2" },
        ],
    };
}

function filesSpec(slug: string): CatalogSpec {
    return {
        ui: "files",
        op: "files",
        accept: has(slug, "zip") ? ".zip,application/zip,*/*" : "*/*",
        multiple: has(slug, "zip-maker", "batch", "duplicate", "rename"),
    };
}

function dataSpec(slug: string): CatalogSpec {
    if (has(slug, "mock-csv", "mock-json")) {
        return {
            ui: "form",
            op: "data",
            fields: [
                { id: "a", label: "Rows", type: "number", placeholder: "5" },
                { id: "b", label: "Columns", type: "number", placeholder: "3" },
            ],
        };
    }
    const fileLike = has(slug, "csv", "xlsx", "json", "xml", "yaml", "parquet", "geojson", "gpx", "html-table", "ndjson", "toml");
    return fileLike
        ? { ui: "files", op: "data", accept: ".csv,.tsv,.json,.xlsx,.xml,.yaml,.yml,.txt,text/*,application/json", multiple: has(slug, "join", "merge", "diff") }
        : { ui: "form", op: "calc", fields: numberFields(slug) };
}

function calcSpec(slug: string): CatalogSpec {
    return { ui: "form", op: "calc", fields: numberFields(slug) };
}

function businessSpec(slug: string): CatalogSpec {
    if (has(slug, "invoice", "receipt", "quote", "nda", "privacy-policy", "email-signature", "vcard", "barcode", "qr")) {
        return {
            ui: "form",
            op: "business",
            fields: [
                { id: "a", label: "Name / title", type: "text", placeholder: "Acme" },
                { id: "b", label: "Amount or details", type: "text", placeholder: "100" },
                { id: "c", label: "Notes", type: "text" },
            ],
        };
    }
    return { ui: "form", op: "calc", fields: numberFields(slug) };
}

function securitySpec(slug: string): CatalogSpec {
    if (has(slug, "file", "exif", "steganography", "office-metadata", "checksum")) {
        return { ui: "files", op: "security", accept: "*/*" };
    }
    return { ui: "text", op: "security" };
}

function designSpec(slug: string): CatalogSpec {
    if (has(slug, "svg", "image", "png", "jpg", "webp")) {
        return { ui: "files", op: "image", accept: "image/*,.svg,text/plain" };
    }
    return {
        ui: "form",
        op: "design",
        fields: [
            { id: "a", label: "Color or value", type: "text", placeholder: "#2563eb" },
            { id: "b", label: "Second color", type: "text", placeholder: "#f8fafc" },
        ],
    };
}

function developerSpec(slug: string): CatalogSpec {
    if (slug === "code-to-image") return { ui: "text", op: "developer" };
    if (has(slug, "image", "screenshot")) return { ui: "files", op: "image", accept: "image/*" };
    if (has(slug, "fetch-code-generator")) {
        return {
            ui: "form",
            op: "developer",
            fields: [
                { id: "method", label: "Method", type: "select", options: ["GET", "POST", "PUT", "PATCH", "DELETE"] },
                { id: "headers", label: "Headers", type: "text" },
                { id: "body", label: "Body", type: "text" },
            ],
        };
    }
    const fields: CatalogField[] = [];
    if (has(slug, "regex") && !has(slug, "escape")) {
        fields.push({ id: "a", label: "Pattern", type: "text", placeholder: "\\w+" });
    }
    if (has(slug, "chmod")) {
        fields.push({ id: "a", label: "Mode", type: "text", placeholder: "755" });
    }
    return { ui: "text", op: "developer", fields: fields.length ? fields : undefined };
}

function isSocialImage(slug: string): boolean {
    if (has(slug, "size-guide", "open-graph-preview")) return false;
    return has(
        slug,
        "cover-image",
        "banner-image",
        "thumbnail-image",
        "pin-image",
        "story-image",
        "carousel",
        "profile-picture",
        "og-image",
        "open-graph-image",
        "post-image",
        "header-image",
        "social-image-maker",
        "social-image-resizer",
        "quote-card",
    );
}

function socialSpec(slug: string): CatalogSpec {
    if (isSocialImage(slug)) {
        return { ui: "files", op: "image", accept: "image/*" };
    }
    return { ui: "text", op: "text", fields: extraTextFields(slug) };
}

function textSpec(slug: string): CatalogSpec {
    const hashed = has(slug, "hash") && !has(slug, "hashtag");
    return { ui: "text", op: has(slug, "cipher") || hashed ? "security" : "text", fields: extraTextFields(slug) };
}

function extraTextFields(slug: string): CatalogField[] | undefined {
    if (has(slug, "bubble-text")) {
        return [{ id: "style", label: "Style", type: "select", options: [...BUBBLE_TEXT_STYLES] }];
    }
    if (has(slug, "find-and-replace")) {
        return [
            { id: "a", label: "Find", type: "text", placeholder: "old" },
            { id: "b", label: "Replace with", type: "text", placeholder: "new" },
        ];
    }
    if (has(slug, "add-prefix-suffix")) {
        return [
            { id: "a", label: "Prefix", type: "text", placeholder: "> " },
            { id: "b", label: "Suffix", type: "text" },
        ];
    }
    if (has(slug, "text-repeater")) {
        return [{ id: "a", label: "Times", type: "number", placeholder: "3" }];
    }
    if (has(slug, "word-wrap")) {
        return [{ id: "a", label: "Width", type: "number", placeholder: "80" }];
    }
    if (has(slug, "join-split-lines")) {
        return [{ id: "a", label: "Separator", type: "text", placeholder: ", " }];
    }
    if (has(slug, "mail-merge")) {
        return [{ id: "a", label: "Name", type: "text", placeholder: "friend" }];
    }
    if (has(slug, "meta-tag", "schema-markup", "serp-snippet", "open-graph-preview")) {
        return [
            { id: "a", label: "Title", type: "text", placeholder: "Web Utils" },
            { id: "b", label: "Description", type: "text", placeholder: "Client-side tools" },
        ];
    }
    return undefined;
}

function numberFields(slug: string): CatalogField[] {
    if (slug === "time-card-calculator") {
        return [
            { id: "entries", label: "Shifts (one per line: date clock-in clock-out break minutes)", type: "text", placeholder: "2026-01-05 09:00 17:00 30" },
            { id: "hourlyRate", label: "Hourly rate", type: "number", placeholder: "25" },
            { id: "dailyOvertimeAfterHours", label: "Daily overtime after hours", type: "number", placeholder: "8" },
            { id: "weeklyOvertimeAfterHours", label: "Weekly overtime after hours", type: "number", placeholder: "40" },
            { id: "roundingMinutes", label: "Round each shift to nearest minutes", type: "number", placeholder: "0" },
        ];
    }
    if (has(slug, "bmi")) {
        return [
            { id: "a", label: "Weight (kg)", type: "number", placeholder: "70" },
            { id: "b", label: "Height (cm)", type: "number", placeholder: "175" },
        ];
    }
    if (has(slug, "age", "date-difference", "add-subtract-days", "due-date", "countdown")) {
        return [
            { id: "a", label: "Start date", type: "text", placeholder: "2000-01-01" },
            { id: "b", label: "End date or days", type: "text", placeholder: "2026-12-12" },
        ];
    }
    if (has(slug, "day-of-week")) {
        return [{ id: "a", label: "Date", type: "text", placeholder: "2000-01-01" }];
    }
    if (
        has(
            slug,
            "todays-date",
            "unix-timestamp",
            "week-number",
            "weeks-in-a-year",
            "world-clock",
            "stopwatch",
            "pomodoro",
            "cst-time",
            "est-time",
            "pst-time",
            "dice",
        )
    ) {
        return [];
    }
    if (has(slug, "random-number", "random-picker", "random-team", "random-name")) {
        return [
            { id: "a", label: "Minimum", type: "number", placeholder: "1" },
            { id: "b", label: "Maximum", type: "number", placeholder: "100" },
        ];
    }
    if (has(slug, "split-bill", "unit-price")) {
        return [
            { id: "a", label: "Total", type: "number", placeholder: "100" },
            { id: "b", label: "People / count", type: "number", placeholder: "4" },
        ];
    }
    if (
        has(
            slug,
            "temperature",
            "factorial",
            "prime",
            "roman",
            "number-to-words",
            "amount-in-words",
            "rule-of-72",
            "rounding",
        )
    ) {
        return [{ id: "a", label: "Value", type: "number", placeholder: "10" }];
    }
    if (has(slug, "percentage") && !has(slug, "percentage-change")) {
        return [
            { id: "a", label: "Value", type: "number", placeholder: "100" },
            { id: "b", label: "Percent", type: "number", placeholder: "10" },
        ];
    }
    if (has(slug, "classical-ciphers")) {
        return [
            { id: "a", label: "Shift", type: "number", placeholder: "13" },
        ];
    }
    return [
        { id: "a", label: "Value", type: "number", placeholder: "100" },
        { id: "b", label: "Second value / rate", type: "number", placeholder: "10" },
        { id: "c", label: "Years / extra", type: "number", placeholder: "1" },
    ];
}
