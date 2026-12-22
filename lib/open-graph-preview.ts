/**
 * Open Graph / Twitter card extraction and link-preview resolution.
 * Parses pasted HTML with regular expressions (no DOM) so it is testable and
 * never fetches anything.
 */

export interface OgTags {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    url: string;
    siteName: string;
    type: string;
    twitterCard: string;
    twitterTitle: string;
    twitterDescription: string;
    twitterImage: string;
    /** Fallbacks from plain HTML. */
    htmlTitle: string;
    metaDescription: string;
    canonical: string;
}

export const EMPTY_OG_TAGS: OgTags = {
    title: "",
    description: "",
    image: "",
    imageAlt: "",
    url: "",
    siteName: "",
    type: "",
    twitterCard: "",
    twitterTitle: "",
    twitterDescription: "",
    twitterImage: "",
    htmlTitle: "",
    metaDescription: "",
    canonical: "",
};

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", "#39": "'" };

export function decodeEntities(value: string): string {
    return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+\d*);/gi, (m, code: string) => {
        const lower = code.toLowerCase();
        if (lower.startsWith("#x")) return String.fromCodePoint(parseInt(lower.slice(2), 16));
        if (lower.startsWith("#") && lower !== "#39") return String.fromCodePoint(Number(lower.slice(1)));
        return ENTITIES[lower] ?? m;
    });
}

function parseAttributes(tag: string): Record<string, string> {
    const attrs: Record<string, string> = {};
    const re = /([^\s=<>"'/]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
    for (const m of tag.matchAll(re)) attrs[m[1].toLowerCase()] = decodeEntities(m[2] ?? m[3] ?? m[4] ?? "").trim();
    return attrs;
}

const META_KEYS: Record<string, keyof OgTags> = {
    "og:title": "title",
    "og:description": "description",
    "og:image": "image",
    "og:image:url": "image",
    "og:image:secure_url": "image",
    "og:image:alt": "imageAlt",
    "og:url": "url",
    "og:site_name": "siteName",
    "og:type": "type",
    "twitter:card": "twitterCard",
    "twitter:title": "twitterTitle",
    "twitter:description": "twitterDescription",
    "twitter:image": "twitterImage",
    "twitter:image:src": "twitterImage",
    description: "metaDescription",
};

/** Extract the tags that drive link previews from an HTML document or fragment. */
export function extractOgTags(html: string): OgTags {
    const tags: OgTags = { ...EMPTY_OG_TAGS };
    for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
        const attrs = parseAttributes(m[0]);
        const key = (attrs.property ?? attrs.name ?? "").toLowerCase();
        const field = META_KEYS[key];
        if (field && !tags[field] && attrs.content) tags[field] = attrs.content;
    }
    const title = /<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(html);
    if (title) tags.htmlTitle = decodeEntities(title[1].replace(/\s+/g, " ").trim());
    for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
        const attrs = parseAttributes(m[0]);
        if ((attrs.rel ?? "").toLowerCase().split(/\s+/).includes("canonical") && attrs.href) {
            tags.canonical = attrs.href;
            break;
        }
    }
    return tags;
}

function resolveUrl(value: string, base: string): string {
    if (!value) return "";
    try {
        return new URL(value, base || undefined).toString();
    } catch {
        return "";
    }
}

export type PreviewPlatform = "facebook" | "x" | "linkedin" | "slack";

export interface ResolvedCard {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    url: string;
    domain: string;
    siteName: string;
    largeImage: boolean;
}

export interface OgIssue {
    level: "error" | "warning";
    message: string;
}

export interface OgPreview {
    card: ResolvedCard;
    x: ResolvedCard;
    issues: OgIssue[];
}

const clip = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);

/** Character limits each platform roughly shows before cutting. */
export const PLATFORM_LIMITS: Record<PreviewPlatform, { title: number; description: number }> = {
    facebook: { title: 88, description: 110 },
    x: { title: 70, description: 125 },
    linkedin: { title: 119, description: 0 },
    slack: { title: 120, description: 200 },
};

export function clipForPlatform(card: ResolvedCard, platform: PreviewPlatform): ResolvedCard {
    const limits = PLATFORM_LIMITS[platform];
    return {
        ...card,
        title: clip(card.title, limits.title),
        description: limits.description ? clip(card.description, limits.description) : "",
    };
}

export function resolvePreview(tags: OgTags): OgPreview {
    const issues: OgIssue[] = [];
    const rawUrl = tags.url || tags.canonical;
    let pageUrl = "";
    if (rawUrl) {
        try {
            const u = new URL(rawUrl);
            if (u.protocol === "http:" || u.protocol === "https:") pageUrl = u.toString();
        } catch {
            /* reported below */
        }
        if (!pageUrl) issues.push({ level: "error", message: "og:url must be an absolute http(s) URL." });
    }
    const domain = pageUrl ? new URL(pageUrl).host.replace(/^www\./, "") : "";

    const title = tags.title || tags.htmlTitle;
    const description = tags.description || tags.metaDescription;
    const image = resolveUrl(tags.image, pageUrl);

    if (!tags.title) issues.push({ level: tags.htmlTitle ? "warning" : "error", message: tags.htmlTitle ? "og:title is missing; platforms fall back to the <title> tag." : "Add og:title. Without it the card has no headline." });
    if (!tags.description) issues.push({ level: "warning", message: tags.metaDescription ? "og:description is missing; the meta description is used instead." : "Add og:description to give the card a summary." });
    if (!tags.image) issues.push({ level: "error", message: "Add og:image (1200 × 630 px recommended). Cards without an image get far fewer clicks." });
    else if (!image) issues.push({ level: "error", message: "og:image is not a valid URL." });
    else if (!/^https?:\/\//.test(tags.image)) issues.push({ level: "warning", message: "og:image is relative. Use an absolute URL; many crawlers do not resolve relative paths." });
    else if (image.startsWith("http://")) issues.push({ level: "warning", message: "og:image uses http://. Serve it over https:// so all platforms load it." });
    if (!rawUrl) issues.push({ level: "warning", message: "Add og:url (or a canonical link) so shares point at one address." });
    if (!tags.type) issues.push({ level: "warning", message: 'Add og:type, usually "website" or "article".' });
    if (title.length > 90) issues.push({ level: "warning", message: `Title is ${title.length} characters; most cards cut it near 60–90.` });
    if (description.length > 200) issues.push({ level: "warning", message: `Description is ${description.length} characters; keep it under about 155.` });
    if (image && !tags.imageAlt) issues.push({ level: "warning", message: "Add og:image:alt to describe the image for screen readers." });
    if (!tags.twitterCard) issues.push({ level: "warning", message: 'Add twitter:card ("summary_large_image") to control the X card layout.' });

    const card: ResolvedCard = {
        title,
        description,
        image,
        imageAlt: tags.imageAlt,
        url: pageUrl,
        domain,
        siteName: tags.siteName || domain,
        largeImage: true,
    };
    const xImage = resolveUrl(tags.twitterImage, pageUrl) || image;
    const x: ResolvedCard = {
        ...card,
        title: tags.twitterTitle || title,
        description: tags.twitterDescription || description,
        image: xImage,
        largeImage: tags.twitterCard ? tags.twitterCard === "summary_large_image" : Boolean(xImage),
    };
    return { card, x, issues };
}

const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Build a clean set of OG + Twitter meta tags from the resolved values. */
export function buildOgTags(tags: OgTags): string {
    const pairs: [string, string, string][] = [
        ["property", "og:type", tags.type || "website"],
        ["property", "og:title", tags.title || tags.htmlTitle],
        ["property", "og:description", tags.description || tags.metaDescription],
        ["property", "og:url", tags.url || tags.canonical],
        ["property", "og:site_name", tags.siteName],
        ["property", "og:image", tags.image],
        ["property", "og:image:alt", tags.imageAlt],
        ["name", "twitter:card", tags.twitterCard || (tags.image ? "summary_large_image" : "summary")],
        ["name", "twitter:title", tags.twitterTitle],
        ["name", "twitter:description", tags.twitterDescription],
        ["name", "twitter:image", tags.twitterImage],
    ];
    return pairs
        .filter(([, , v]) => v.trim())
        .map(([attr, key, v]) => `<meta ${attr}="${key}" content="${esc(v.trim())}">`)
        .join("\n");
}
