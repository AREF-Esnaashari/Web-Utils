/**
 * Google search result snippet preview: pixel-width estimation with Arial
 * metrics, truncation the way result pages cut titles and descriptions, and a
 * breadcrumb view of the URL. DOM-free so it can be unit tested.
 */

export type SerpDevice = "desktop" | "mobile";

export interface SerpLimits {
    titlePx: number;
    titleFontPx: number;
    descriptionPx: number;
    descriptionFontPx: number;
}

/** Commonly used display limits for Google results. Google may rewrite or cut differently. */
export const SERP_LIMITS: Record<SerpDevice, SerpLimits> = {
    desktop: { titlePx: 600, titleFontPx: 20, descriptionPx: 920, descriptionFontPx: 14 },
    mobile: { titlePx: 600, titleFontPx: 20, descriptionPx: 680, descriptionFontPx: 14 },
};

// Arial advance widths in 1/1000 em.
const WIDTHS: Record<string, number> = {};
const assign = (chars: string, w: number) => {
    for (const c of chars) WIDTHS[c] = w;
};
assign("ijl", 222);
assign("'", 191);
assign("|", 260);
assign(" ftI.,:;!/\\[]", 278);
assign("r()-`", 333);
assign('"', 355);
assign("*", 389);
assign("^", 469);
assign("ckvxyzsJ", 500);
assign("abdeghnopqu0123456789$#_?L", 556);
assign("+<>=~", 584);
assign("FTZ", 611);
assign("ABEKPSVXY&", 667);
assign("CDHNRUw", 722);
assign("GOQ", 778);
assign("mM", 833);
assign("%", 889);
assign("W", 944);
assign("@", 1015);

function charWidth(ch: string): number {
    const known = WIDTHS[ch];
    if (known !== undefined) return known;
    const code = ch.codePointAt(0) ?? 0;
    if (code >= 0x2e80) return 1000; // CJK, emoji and other wide glyphs
    if (ch === "…") return 1000;
    return /\p{Lu}/u.test(ch) ? 667 : 556;
}

/** Estimated rendered width in CSS pixels at the given font size. */
export function textWidthPx(text: string, fontPx: number): number {
    let units = 0;
    for (const ch of text) units += charWidth(ch);
    return (units * fontPx) / 1000;
}

export interface Truncated {
    text: string;
    truncated: boolean;
    widthPx: number;
}

/** Cut text so it fits maxPx including a trailing " ...", preferring a word boundary. */
export function truncateToWidth(text: string, maxPx: number, fontPx: number): Truncated {
    const clean = text.replace(/\s+/g, " ").trim();
    const full = textWidthPx(clean, fontPx);
    if (full <= maxPx) return { text: clean, truncated: false, widthPx: full };
    const ellipsis = " ...";
    const budget = maxPx - textWidthPx(ellipsis, fontPx);
    const chars = [...clean];
    let used = 0;
    let end = 0;
    for (; end < chars.length; end++) {
        const w = (charWidth(chars[end]) * fontPx) / 1000;
        if (used + w > budget) break;
        used += w;
    }
    let cut = chars.slice(0, end).join("");
    const lastSpace = cut.lastIndexOf(" ");
    if (lastSpace > cut.length * 0.6) cut = cut.slice(0, lastSpace);
    cut = cut.replace(/[\s,;:.\-–—]+$/, "");
    const out = `${cut}${ellipsis}`;
    return { text: out, truncated: true, widthPx: textWidthPx(out, fontPx) };
}

export interface Breadcrumb {
    site: string;
    host: string;
    crumbs: string[];
}

export function urlBreadcrumb(url: string): Breadcrumb | null {
    let parsed: URL;
    try {
        parsed = new URL(url.trim());
    } catch {
        return null;
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    const crumbs = parsed.pathname
        .split("/")
        .filter(Boolean)
        .map((segment) => {
            try {
                return decodeURIComponent(segment);
            } catch {
                return segment;
            }
        });
    return { site: `${parsed.protocol}//${parsed.host}`, host: parsed.host.replace(/^www\./, ""), crumbs };
}

export interface SerpInput {
    title: string;
    url: string;
    description: string;
    device: SerpDevice;
}

export interface SerpWarning {
    level: "error" | "warning" | "info";
    message: string;
}

export interface SerpPreview {
    title: Truncated;
    description: Truncated;
    breadcrumb: Breadcrumb | null;
    titleChars: number;
    descriptionChars: number;
    limits: SerpLimits;
    warnings: SerpWarning[];
}

export function buildSerpPreview(input: SerpInput): SerpPreview {
    const limits = SERP_LIMITS[input.device];
    const titleText = input.title.replace(/\s+/g, " ").trim();
    const descText = input.description.replace(/\s+/g, " ").trim();
    const title = truncateToWidth(titleText, limits.titlePx, limits.titleFontPx);
    const description = truncateToWidth(descText, limits.descriptionPx, limits.descriptionFontPx);
    const breadcrumb = input.url.trim() ? urlBreadcrumb(input.url) : null;
    const warnings: SerpWarning[] = [];
    const titleChars = [...titleText].length;
    const descriptionChars = [...descText].length;

    if (!titleText) warnings.push({ level: "error", message: "Add a title. Google shows the page title as the blue link." });
    else if (title.truncated)
        warnings.push({ level: "warning", message: `Title is about ${Math.round(textWidthPx(titleText, limits.titleFontPx))}px wide and will be cut at ${limits.titlePx}px. Move key words to the front.` });
    else if (titleChars < 30) warnings.push({ level: "info", message: "Title is short. 50–60 characters usually uses the space well." });

    if (!descText) warnings.push({ level: "warning", message: "Add a meta description, or Google will pick text from the page." });
    else if (description.truncated)
        warnings.push({ level: "warning", message: `Description will be cut on ${input.device}. Keep the main message in the first 120 characters.` });
    else if (descriptionChars < 70) warnings.push({ level: "info", message: "Description is short. 120–155 characters gives searchers more context." });

    if (input.url.trim() && !breadcrumb)
        warnings.push({ level: "error", message: "Enter a full URL starting with http:// or https://." });

    return { title, description, breadcrumb, titleChars, descriptionChars, limits, warnings };
}

const escapeHtml = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The <title> and meta description tags for the current input. */
export function serpMetaTags(title: string, description: string): string {
    const lines: string[] = [];
    if (title.trim()) lines.push(`<title>${escapeHtml(title.trim())}</title>`);
    if (description.trim()) lines.push(`<meta name="description" content="${escapeHtml(description.trim())}">`);
    return lines.join("\n");
}
