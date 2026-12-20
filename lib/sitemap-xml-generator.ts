export type ChangeFreq = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never" | "";

export interface SitemapEntryOptions {
    lastmod?: string;
    changefreq?: ChangeFreq;
    priority?: string;
}

export interface SitemapBuildResult {
    xml: string;
    validCount: number;
    invalidLines: string[];
    mismatchedHostLines: string[];
    warnings: string[];
}

export const MAX_SITEMAP_URLS = 50_000;
export const MAX_SITEMAP_BYTES = 50 * 1024 * 1024;

const VALID_CHANGEFREQ = new Set<string>(["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"]);

function escapeXml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

function normalizeHttpUrl(raw: string): URL | null {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
        if (parsed.username || parsed.password) return null;
        return parsed;
    } catch {
        return null;
    }
}

export function isValidCalendarDate(value: string): boolean {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return false;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (month < 1 || month > 12 || day < 1 || day > 31) return false;
    const d = new Date(Date.UTC(year, month - 1, day));
    return d.getUTCFullYear() === year && d.getUTCMonth() === month - 1 && d.getUTCDate() === day;
}

export function buildSitemapXml(rawUrls: string, options: SitemapEntryOptions = {}): SitemapBuildResult {
    const lines = rawUrls
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);

    const seen = new Set<string>();
    const validUrls: string[] = [];
    const invalidLines: string[] = [];
    const mismatchedHostLines: string[] = [];
    const warnings: string[] = [];

    let expectedHost: string | null = null;

    for (const line of lines) {
        const parsed = normalizeHttpUrl(line);
        if (!parsed) {
            invalidLines.push(line);
            continue;
        }
        if (expectedHost === null) {
            expectedHost = parsed.host;
        } else if (parsed.host !== expectedHost) {
            mismatchedHostLines.push(line);
            continue;
        }
        const normalized = parsed.toString();
        if (!seen.has(normalized)) {
            seen.add(normalized);
            validUrls.push(normalized);
        }
    }

    if (mismatchedHostLines.length > 0 && expectedHost) {
        warnings.push(`Skipped ${mismatchedHostLines.length} URL(s) from other hosts (sitemap must use one host: ${expectedHost}).`);
    }

    const lastmod = options.lastmod?.trim() ?? "";
    const validLastmod = isValidCalendarDate(lastmod) ? lastmod : "";
    if (lastmod && !validLastmod) {
        warnings.push(`Ignored invalid lastmod date "${lastmod}" (expected a valid YYYY-MM-DD calendar date).`);
    }

    const changefreq = options.changefreq && VALID_CHANGEFREQ.has(options.changefreq) ? options.changefreq : "";

    let priority = "";
    if (options.priority !== undefined && options.priority.trim() !== "") {
        const p = Number(options.priority.trim());
        if (Number.isFinite(p) && p >= 0 && p <= 1) {
            priority = p.toFixed(1);
        }
    }

    const header = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
    const footer = `</urlset>`;
    const encoder = new TextEncoder();
    let totalBytes = encoder.encode(header + footer).byteLength;

    const urlBlocks: string[] = [];
    let truncatedByLimit = false;

    for (const url of validUrls) {
        if (urlBlocks.length >= MAX_SITEMAP_URLS) {
            truncatedByLimit = true;
            break;
        }
        const parts = [`    <loc>${escapeXml(url)}</loc>`];
        if (validLastmod) parts.push(`    <lastmod>${validLastmod}</lastmod>`);
        if (changefreq) parts.push(`    <changefreq>${changefreq}</changefreq>`);
        if (priority) parts.push(`    <priority>${priority}</priority>`);
        const block = `  <url>\n${parts.join("\n")}\n  </url>\n`;
        const blockBytes = encoder.encode(block).byteLength;
        if (totalBytes + blockBytes > MAX_SITEMAP_BYTES) {
            truncatedByLimit = true;
            break;
        }
        totalBytes += blockBytes;
        urlBlocks.push(block);
    }

    if (truncatedByLimit) {
        warnings.push(`Sitemap protocol limits a single file to ${MAX_SITEMAP_URLS.toLocaleString()} URLs and 50 MB; extra URLs were omitted (split into multiple sitemaps with a sitemap index).`);
    }

    const xml = `${header}${urlBlocks.join("")}${footer}`;

    return {
        xml,
        validCount: urlBlocks.length,
        invalidLines,
        mismatchedHostLines,
        warnings,
    };
}
