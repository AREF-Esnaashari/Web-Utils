export interface RobotsOptions {
    userAgent: string;
    allow: string;
    disallow: string;
    sitemap: string;
}

/** Generate a single crawler group and an optional absolute sitemap URL. */
export function generateRobotsTxt(options: RobotsOptions): string {
    const agent = options.userAgent.trim();
    if (!agent || !/^(\*|[A-Za-z0-9_-]+)$/.test(agent)) throw new Error("Enter * or a crawler name using letters, numbers, hyphens and underscores.");
    const lines = [`User-agent: ${agent}`];
    for (const [directive, value] of [["Allow", options.allow], ["Disallow", options.disallow]] as const) {
        for (const raw of value.split(/\r?\n/)) {
            const path = raw.trim();
            if (!path) continue;
            if (!path.startsWith("/") || /[\s#\x00-\x1f\x7f]/.test(path)) throw new Error(`${directive} paths must start with / and contain no spaces or #. Enter one path per line.`);
            lines.push(`${directive}: ${path}`);
        }
    }
    const sitemap = options.sitemap.trim();
    if (sitemap) {
        let url: URL;
        try { url = new URL(sitemap); } catch { throw new Error("Enter an absolute HTTP or HTTPS sitemap URL."); }
        if (!/^https?:$/.test(url.protocol) || url.username || url.password || /[\s#]/.test(sitemap)) throw new Error("Enter an absolute HTTP or HTTPS sitemap URL without credentials or a fragment.");
        lines.push("", `Sitemap: ${sitemap}`);
    }
    return `${lines.join("\n")}\n`;
}
