/** Inputs for one robots.txt crawler group. `allow` and `disallow` hold one path per line. */
export interface RobotsOptions {
    userAgent: string;
    allow: string;
    disallow: string;
    sitemap: string;
}

const USER_AGENT = /^(\*|[A-Za-z0-9_-]+)$/;
const INVALID_PATH_CHARS = /[\s#\x00-\x1f\x7f]/;

/**
 * Generate a single robots.txt crawler group (RFC 9309) and an optional absolute sitemap URL.
 *
 * - Paths must start with `/`; `*` and `$` wildcards are kept as typed.
 * - A group with no rules gets an empty `Disallow:` line, which every crawler reads as "allow all".
 * - Throws an `Error` with a user-facing message when an input is invalid.
 */
export function generateRobotsTxt(options: RobotsOptions): string {
    const agent = options.userAgent.trim();
    if (!USER_AGENT.test(agent)) throw new Error("Enter * or a crawler name using letters, numbers, hyphens and underscores.");

    const lines = [`User-agent: ${agent}`];
    for (const [directive, value] of [
        ["Allow", options.allow],
        ["Disallow", options.disallow],
    ] as const) {
        for (const raw of value.split(/\r?\n/)) {
            const path = raw.trim();
            if (!path) continue;
            if (!path.startsWith("/") || INVALID_PATH_CHARS.test(path)) {
                throw new Error(`${directive} paths must start with / and contain no spaces or #. Enter one path per line.`);
            }
            lines.push(`${directive}: ${path}`);
        }
    }
    if (lines.length === 1) lines.push("Disallow:");

    const sitemap = options.sitemap.trim();
    if (sitemap) {
        let url: URL;
        try {
            url = new URL(sitemap);
        } catch {
            throw new Error("Enter an absolute HTTP or HTTPS sitemap URL.");
        }
        if (!/^https?:$/.test(url.protocol) || url.username || url.password || /[\s#]/.test(sitemap)) {
            throw new Error("Enter an absolute HTTP or HTTPS sitemap URL without credentials or a fragment.");
        }
        lines.push("", `Sitemap: ${sitemap}`);
    }
    return `${lines.join("\n")}\n`;
}
