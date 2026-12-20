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
}

const VALID_CHANGEFREQ = new Set<string>(["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"]);

function escapeXml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

function normalizeHttpUrl(raw: string): string | null {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
        if (parsed.username || parsed.password) return null;
        return parsed.toString();
    } catch {
        return null;
    }
}

export function buildSitemapXml(rawUrls: string, options: SitemapEntryOptions = {}): SitemapBuildResult {
    const lines = rawUrls
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);

    const seen = new Set<string>();
    const validUrls: string[] = [];
    const invalidLines: string[] = [];

    for (const line of lines) {
        const normalized = normalizeHttpUrl(line);
        if (!normalized) {
            invalidLines.push(line);
            continue;
        }
        if (!seen.has(normalized)) {
            seen.add(normalized);
            validUrls.push(normalized);
        }
    }

    const lastmod = options.lastmod?.trim() ?? "";
    const validLastmod = /^\d{4}-\d{2}-\d{2}$/.test(lastmod) ? lastmod : "";
    const changefreq = options.changefreq && VALID_CHANGEFREQ.has(options.changefreq) ? options.changefreq : "";

    let priority = "";
    if (options.priority !== undefined && options.priority.trim() !== "") {
        const p = Number(options.priority.trim());
        if (Number.isFinite(p) && p >= 0 && p <= 1) {
            priority = p.toFixed(1);
        }
    }

    const urlBlocks = validUrls.map((url) => {
        const parts = [`    <loc>${escapeXml(url)}</loc>`];
        if (validLastmod) parts.push(`    <lastmod>${validLastmod}</lastmod>`);
        if (changefreq) parts.push(`    <changefreq>${changefreq}</changefreq>`);
        if (priority) parts.push(`    <priority>${priority}</priority>`);
        return `  <url>\n${parts.join("\n")}\n  </url>`;
    });

    const xml =
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        (urlBlocks.length > 0 ? `${urlBlocks.join("\n")}\n` : "") +
        `</urlset>`;

    return {
        xml,
        validCount: validUrls.length,
        invalidLines,
    };
}
