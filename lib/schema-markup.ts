/**
 * JSON-LD structured data builder for common schema.org types. Field
 * definitions drive the form; builders validate and return a clean object.
 */

export type SchemaType = "Article" | "Product" | "FAQPage" | "Organization" | "BreadcrumbList" | "Event";

export type FieldKind = "text" | "url" | "date" | "datetime" | "number" | "textarea" | "lines" | "select" | "email";

export interface SchemaField {
    id: string;
    label: string;
    kind: FieldKind;
    required?: boolean;
    placeholder?: string;
    options?: readonly string[];
    help?: string;
}

export interface SchemaDefinition {
    type: SchemaType;
    label: string;
    fields: readonly SchemaField[];
}

export const SCHEMA_TYPES: readonly SchemaDefinition[] = [
    {
        type: "Article",
        label: "Article / blog post",
        fields: [
            { id: "articleType", label: "Article type", kind: "select", options: ["Article", "BlogPosting", "NewsArticle"] },
            { id: "headline", label: "Headline", kind: "text", required: true, placeholder: "How to brew pour-over coffee" },
            { id: "description", label: "Description", kind: "textarea" },
            { id: "url", label: "Page URL", kind: "url", placeholder: "https://example.com/blog/post" },
            { id: "image", label: "Image URL", kind: "url" },
            { id: "authorName", label: "Author name", kind: "text", required: true },
            { id: "authorUrl", label: "Author profile URL", kind: "url" },
            { id: "publisherName", label: "Publisher name", kind: "text" },
            { id: "publisherLogo", label: "Publisher logo URL", kind: "url" },
            { id: "datePublished", label: "Date published", kind: "date", required: true },
            { id: "dateModified", label: "Date modified", kind: "date" },
        ],
    },
    {
        type: "Product",
        label: "Product",
        fields: [
            { id: "name", label: "Product name", kind: "text", required: true },
            { id: "description", label: "Description", kind: "textarea" },
            { id: "image", label: "Image URL", kind: "url" },
            { id: "url", label: "Product page URL", kind: "url" },
            { id: "brand", label: "Brand", kind: "text" },
            { id: "sku", label: "SKU", kind: "text" },
            { id: "gtin", label: "GTIN / EAN / UPC", kind: "text", help: "8, 12, 13 or 14 digits" },
            { id: "price", label: "Price", kind: "number", placeholder: "29.99" },
            { id: "currency", label: "Currency (ISO 4217)", kind: "text", placeholder: "USD" },
            { id: "availability", label: "Availability", kind: "select", options: ["InStock", "OutOfStock", "PreOrder", "BackOrder", "Discontinued"] },
            { id: "condition", label: "Condition", kind: "select", options: ["NewCondition", "UsedCondition", "RefurbishedCondition"] },
            { id: "ratingValue", label: "Average rating (1–5)", kind: "number" },
            { id: "reviewCount", label: "Review count", kind: "number" },
        ],
    },
    {
        type: "FAQPage",
        label: "FAQ page",
        fields: [
            {
                id: "faqs",
                label: "Questions and answers",
                kind: "lines",
                required: true,
                placeholder: "Is it free? | Yes, it is free to use.\nDo you store data? | No, everything stays on your device.",
                help: "One per line: Question | Answer",
            },
        ],
    },
    {
        type: "Organization",
        label: "Organization",
        fields: [
            { id: "orgType", label: "Organization type", kind: "select", options: ["Organization", "Corporation", "LocalBusiness", "NGO", "EducationalOrganization"] },
            { id: "name", label: "Name", kind: "text", required: true },
            { id: "url", label: "Website URL", kind: "url", required: true },
            { id: "logo", label: "Logo URL", kind: "url" },
            { id: "description", label: "Description", kind: "textarea" },
            { id: "email", label: "Email", kind: "email" },
            { id: "telephone", label: "Telephone", kind: "text", placeholder: "+1-555-0100" },
            { id: "sameAs", label: "Social profile URLs", kind: "lines", help: "One URL per line" },
        ],
    },
    {
        type: "BreadcrumbList",
        label: "Breadcrumbs",
        fields: [
            {
                id: "items",
                label: "Breadcrumb trail",
                kind: "lines",
                required: true,
                placeholder: "Home | https://example.com/\nBlog | https://example.com/blog/\nPost title | https://example.com/blog/post",
                help: "One per line: Name | URL, top level first",
            },
        ],
    },
    {
        type: "Event",
        label: "Event",
        fields: [
            { id: "name", label: "Event name", kind: "text", required: true },
            { id: "description", label: "Description", kind: "textarea" },
            { id: "startDate", label: "Start", kind: "datetime", required: true },
            { id: "endDate", label: "End", kind: "datetime" },
            { id: "attendanceMode", label: "Attendance", kind: "select", options: ["Offline", "Online", "Mixed"] },
            { id: "status", label: "Status", kind: "select", options: ["EventScheduled", "EventPostponed", "EventRescheduled", "EventCancelled", "EventMovedOnline"] },
            { id: "locationName", label: "Venue name", kind: "text" },
            { id: "address", label: "Venue address", kind: "text" },
            { id: "onlineUrl", label: "Online event URL", kind: "url" },
            { id: "image", label: "Image URL", kind: "url" },
            { id: "organizerName", label: "Organizer", kind: "text" },
            { id: "price", label: "Ticket price", kind: "number" },
            { id: "currency", label: "Currency (ISO 4217)", kind: "text", placeholder: "USD" },
            { id: "offerUrl", label: "Ticket URL", kind: "url" },
        ],
    },
];

export function getSchemaDefinition(type: SchemaType): SchemaDefinition {
    const def = SCHEMA_TYPES.find((d) => d.type === type);
    if (!def) throw new Error(`Unknown schema type ${type}`);
    return def;
}

export type SchemaValues = Record<string, string>;
export type JsonLd = Record<string, unknown>;

export type SchemaResult =
    | { ok: true; data: JsonLd; script: string; warnings: string[] }
    | { ok: false; errors: string[] };

function isHttpUrl(v: string): boolean {
    try {
        const u = new URL(v);
        return u.protocol === "http:" || u.protocol === "https:";
    } catch {
        return false;
    }
}

/** Remove empty strings, empty arrays and objects that only hold @type. */
export function prune(value: unknown): unknown {
    if (Array.isArray(value)) {
        const arr = value.map(prune).filter((v) => v !== undefined);
        return arr.length ? arr : undefined;
    }
    if (value && typeof value === "object") {
        const out: Record<string, unknown> = {};
        for (const [k, v] of Object.entries(value)) {
            const p = prune(v);
            if (p !== undefined) out[k] = p;
        }
        const keys = Object.keys(out);
        if (keys.length === 0 || (keys.length === 1 && keys[0] === "@type")) return undefined;
        return out;
    }
    if (typeof value === "string") return value.trim() ? value.trim() : undefined;
    return value;
}

function pairs(text: string, label: string, errors: string[]): [string, string][] {
    const out: [string, string][] = [];
    text.split(/\r?\n/).forEach((line, i) => {
        if (!line.trim()) return;
        const idx = line.indexOf("|");
        const a = idx === -1 ? "" : line.slice(0, idx).trim();
        const b = idx === -1 ? "" : line.slice(idx + 1).trim();
        if (!a || !b) errors.push(`${label} line ${i + 1}: use the form "first part | second part".`);
        else out.push([a, b]);
    });
    return out;
}

const num = (v: string) => (v.trim() === "" ? undefined : Number(v));

function validateCommon(def: SchemaDefinition, values: SchemaValues, errors: string[]): void {
    for (const f of def.fields) {
        const v = (values[f.id] ?? "").trim();
        if (f.required && !v) {
            errors.push(`${f.label} is required.`);
            continue;
        }
        if (!v) continue;
        if (f.kind === "url" && !isHttpUrl(v)) errors.push(`${f.label} must be a full URL starting with https://.`);
        if (f.kind === "number" && !Number.isFinite(Number(v))) errors.push(`${f.label} must be a number.`);
        if ((f.kind === "date" || f.kind === "datetime") && Number.isNaN(Date.parse(v))) errors.push(`${f.label} must be a valid date.`);
        if (f.kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errors.push(`${f.label} must be a valid email address.`);
        if (f.kind === "select" && f.options && !f.options.includes(v)) errors.push(`${f.label} must be one of ${f.options.join(", ")}.`);
    }
}

function currencyCheck(values: SchemaValues, errors: string[]): void {
    const price = (values.price ?? "").trim();
    const currency = (values.currency ?? "").trim();
    if (price && !/^[A-Za-z]{3}$/.test(currency)) errors.push("Enter a 3-letter currency code (for example USD) with the price.");
    if (price && Number(price) < 0) errors.push("Price cannot be negative.");
}

function build(type: SchemaType, v: SchemaValues, errors: string[], warnings: string[]): JsonLd {
    const base = { "@context": "https://schema.org" };
    switch (type) {
        case "Article": {
            if ((v.headline ?? "").length > 110) warnings.push("Headlines over 110 characters may be cut in rich results.");
            if (!v.image) warnings.push("Add an image; Google prefers articles with one.");
            return {
                ...base,
                "@type": v.articleType || "Article",
                headline: v.headline,
                description: v.description,
                image: v.image ? [v.image] : undefined,
                mainEntityOfPage: v.url ? { "@type": "WebPage", "@id": v.url } : undefined,
                author: { "@type": "Person", name: v.authorName, url: v.authorUrl },
                publisher: v.publisherName
                    ? { "@type": "Organization", name: v.publisherName, logo: { "@type": "ImageObject", url: v.publisherLogo } }
                    : undefined,
                datePublished: v.datePublished,
                dateModified: v.dateModified || v.datePublished,
            };
        }
        case "Product": {
            currencyCheck(v, errors);
            if (v.gtin && !/^(\d{8}|\d{12,14})$/.test(v.gtin.trim())) errors.push("GTIN must be 8, 12, 13 or 14 digits.");
            const rating = num(v.ratingValue ?? "");
            if (rating !== undefined && (rating < 1 || rating > 5)) errors.push("Average rating must be between 1 and 5.");
            if (rating !== undefined && !v.reviewCount) errors.push("Enter the review count with the rating.");
            if (!v.price) warnings.push("Add a price so the product can show price details in results.");
            const gtin = v.gtin?.trim();
            return {
                ...base,
                "@type": "Product",
                name: v.name,
                description: v.description,
                image: v.image ? [v.image] : undefined,
                brand: v.brand ? { "@type": "Brand", name: v.brand } : undefined,
                sku: v.sku,
                [gtin ? `gtin${gtin.length}` : "gtin"]: gtin,
                offers: v.price
                    ? {
                          "@type": "Offer",
                          url: v.url,
                          price: v.price.trim(),
                          priceCurrency: v.currency?.trim().toUpperCase(),
                          availability: v.availability ? `https://schema.org/${v.availability}` : undefined,
                          itemCondition: v.condition ? `https://schema.org/${v.condition}` : undefined,
                      }
                    : undefined,
                aggregateRating:
                    rating !== undefined
                        ? { "@type": "AggregateRating", ratingValue: rating, reviewCount: num(v.reviewCount ?? "") }
                        : undefined,
            };
        }
        case "FAQPage": {
            const qa = pairs(v.faqs ?? "", "FAQ", errors);
            if (!qa.length && v.faqs?.trim()) errors.push("Add at least one Question | Answer line.");
            return {
                ...base,
                "@type": "FAQPage",
                mainEntity: qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
            };
        }
        case "Organization": {
            const sameAs = (v.sameAs ?? "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
            sameAs.forEach((s, i) => {
                if (!isHttpUrl(s)) errors.push(`Social profile line ${i + 1} must be a full URL.`);
            });
            return {
                ...base,
                "@type": v.orgType || "Organization",
                name: v.name,
                url: v.url,
                logo: v.logo,
                description: v.description,
                email: v.email,
                telephone: v.telephone,
                sameAs,
            };
        }
        case "BreadcrumbList": {
            const items = pairs(v.items ?? "", "Breadcrumb", errors);
            items.forEach(([, url], i) => {
                if (!isHttpUrl(url)) errors.push(`Breadcrumb line ${i + 1}: the URL must start with https://.`);
            });
            return {
                ...base,
                "@type": "BreadcrumbList",
                itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
            };
        }
        case "Event": {
            currencyCheck(v, errors);
            if (v.startDate && v.endDate && Date.parse(v.endDate) < Date.parse(v.startDate)) errors.push("End must be after start.");
            const mode = v.attendanceMode || "Offline";
            if (mode !== "Online" && !v.locationName && !v.address) errors.push("Enter a venue name or address for an in-person event.");
            if (mode !== "Offline" && !v.onlineUrl) errors.push("Enter the online event URL.");
            const place = { "@type": "Place", name: v.locationName, address: v.address };
            const virtual = { "@type": "VirtualLocation", url: v.onlineUrl };
            const location = mode === "Online" ? virtual : mode === "Mixed" ? [place, virtual] : place;
            return {
                ...base,
                "@type": "Event",
                name: v.name,
                description: v.description,
                startDate: v.startDate,
                endDate: v.endDate,
                eventAttendanceMode: `https://schema.org/${mode}EventAttendanceMode`,
                eventStatus: `https://schema.org/${v.status || "EventScheduled"}`,
                location,
                image: v.image ? [v.image] : undefined,
                organizer: v.organizerName ? { "@type": "Organization", name: v.organizerName } : undefined,
                offers: v.price
                    ? {
                          "@type": "Offer",
                          price: v.price.trim(),
                          priceCurrency: v.currency?.trim().toUpperCase(),
                          url: v.offerUrl,
                          availability: "https://schema.org/InStock",
                      }
                    : undefined,
            };
        }
    }
}

/** Serialize JSON-LD inside a script tag, escaping "<" so it cannot close the tag. */
export function toScriptTag(data: JsonLd): string {
    const json = JSON.stringify(data, null, 2).replace(/</g, "\\u003c");
    return `<script type="application/ld+json">\n${json}\n</script>`;
}

export function buildSchema(type: SchemaType, values: SchemaValues): SchemaResult {
    const def = getSchemaDefinition(type);
    const errors: string[] = [];
    const warnings: string[] = [];
    validateCommon(def, values, errors);
    const trimmed: SchemaValues = Object.fromEntries(Object.entries(values).map(([k, val]) => [k, val.trim()]));
    const raw = build(type, trimmed, errors, warnings);
    if (errors.length) return { ok: false, errors };
    const data = (prune(raw) ?? {}) as JsonLd;
    return { ok: true, data, script: toScriptTag(data), warnings };
}
