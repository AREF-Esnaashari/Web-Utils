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

export function catalogSpec(slug: string): CatalogSpec {
    const entry = catalogEntry(slug);
    const category: CatalogCategoryId = entry?.category ?? "text";
    if (category === "pdf") return pdfSpec(slug);
    if (category === "images" || category === "social" && has(slug, "image", "cover", "thumbnail", "banner", "pin", "story", "post-image", "favicon", "mockup")) {
        return imageSpec(slug);
    }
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
    return {
        ui: has(slug, "placeholder", "text-favicon", "signature-generator") ? "form" : "files",
        op: "image",
        accept: "image/*",
        multiple: has(slug, "batch", "collage", "stitch", "combine", "contact-sheet", "sprite", "gif-maker"),
        fields: has(slug, "placeholder")
            ? [
                  { id: "width", label: "Width", type: "number", placeholder: "1200" },
                  { id: "height", label: "Height", type: "number", placeholder: "630" },
                  { id: "text", label: "Text", type: "text", placeholder: "Preview" },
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
    if (has(slug, "image", "screenshot")) return { ui: "files", op: "image", accept: "image/*" };
    return { ui: "text", op: "developer" };
}

function socialSpec(slug: string): CatalogSpec {
    if (has(slug, "image", "cover", "banner", "thumbnail", "pin", "story", "carousel", "profile", "og")) {
        return { ui: "files", op: "image", accept: "image/*" };
    }
    return { ui: "text", op: "text" };
}

function textSpec(slug: string): CatalogSpec {
    return { ui: "text", op: has(slug, "cipher", "hash") ? "security" : "text" };
}

function numberFields(slug: string): CatalogField[] {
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
    return [
        { id: "a", label: "Value", type: "number", placeholder: "100" },
        { id: "b", label: "Second value / rate", type: "number", placeholder: "10" },
        { id: "c", label: "Years / extra", type: "number", placeholder: "1" },
    ];
}
