export const MAX_URL_LENGTH = 16_384;

export const URL_SCHEME_MODES = ["https", "strict"] as const;
export type UrlSchemeMode = (typeof URL_SCHEME_MODES)[number];

export interface UrlParserOptions {
    defaultScheme: UrlSchemeMode;
    sortParams: boolean;
}

export const DEFAULT_URL_PARSER_OPTIONS: UrlParserOptions = {
    defaultScheme: "https",
    sortParams: false,
};

export interface ParsedQueryParam {
    index: number;
    key: string;
    rawKey: string;
    value: string;
    rawValue: string;
    hasEquals: boolean;
}

export interface ParsedUrlResult {
    input: string;
    assumedScheme: boolean;
    href: string;
    normalizedHref: string;
    origin: string | null;
    protocol: string;
    scheme: string;
    username: string;
    password: string;
    hasCredentials: boolean;
    host: string;
    hostname: string;
    port: string;
    effectivePort: string | null;
    isDefaultPort: boolean;
    pathname: string;
    pathSegments: string[];
    fileExtension: string | null;
    search: string;
    queryParams: ParsedQueryParam[];
    hash: string;
    fragment: string;
}

export interface UrlSample {
    id: string;
    label: string;
    url: string;
}

export const URL_PARSER_SAMPLES: readonly UrlSample[] = [
    {
        id: "api",
        label: "API + Query",
        url: "https://api.example.com:8443/v2/users/42/report.json?include=profile&tag=web&tag=dev&sort=asc#summary",
    },
    {
        id: "oauth",
        label: "OAuth Callback",
        url: "https://app.example.com/auth/callback?code=abc123&state=xyz%20789&scope=read%3Auser+email#access",
    },
    {
        id: "local",
        label: "Localhost + Auth",
        url: "dev:token123@localhost:3000/webhooks/stripe?retry=1&dryRun=true",
    },
    {
        id: "ipv6",
        label: "IPv6",
        url: "http://[2001:db8::1]:8080/metrics?format=prometheus",
    },
];

const DEFAULT_PORTS: Record<string, string> = {
    "http:": "80",
    "https:": "443",
    "ws:": "80",
    "wss:": "443",
    "ftp:": "21",
    "ssh:": "22",
};

const HIERARCHICAL_SCHEMES = new Set(["http:", "https:", "ws:", "wss:", "ftp:"]);

function safeDecodeComponent(raw: string, plusAsSpace: boolean): string {
    const normalized = plusAsSpace ? raw.replace(/\+/g, " ") : raw;
    try {
        return decodeURIComponent(normalized);
    } catch {
        return normalized;
    }
}

function extractRawQueryParams(search: string): ParsedQueryParam[] {
    if (!search || search === "?") return [];
    const body = search.startsWith("?") ? search.slice(1) : search;
    if (!body) return [];

    return body.split("&").map((pair, index) => {
        const eqIndex = pair.indexOf("=");
        if (eqIndex === -1) {
            return {
                index,
                rawKey: pair,
                key: safeDecodeComponent(pair, true),
                rawValue: "",
                value: "",
                hasEquals: false,
            };
        }
        const rawKey = pair.slice(0, eqIndex);
        const rawValue = pair.slice(eqIndex + 1);
        return {
            index,
            rawKey,
            key: safeDecodeComponent(rawKey, true),
            rawValue,
            value: safeDecodeComponent(rawValue, true),
            hasEquals: true,
        };
    });
}

/** Validate raw text and options before parsing. */
export function validateUrlInput(input: string): string {
    if (typeof input !== "string") {
        throw new Error("URL input must be text.");
    }
    const trimmed = input.trim();
    if (!trimmed) {
        throw new Error("Enter a URL to parse (for example: https://example.com/path?key=value#section).");
    }
    if (trimmed.length > MAX_URL_LENGTH) {
        throw new Error(
            `URL exceeds ${MAX_URL_LENGTH.toLocaleString("en-US")} characters (${trimmed.length.toLocaleString("en-US")} characters).`,
        );
    }
    if (/[\r\n\t\s]/.test(trimmed)) {
        throw new Error("URLs cannot contain spaces or line breaks. Encode spaces as %20 first.");
    }
    return trimmed;
}

export function validateUrlParserOptions(partial: Partial<UrlParserOptions> = {}): UrlParserOptions {
    const merged: UrlParserOptions = { ...DEFAULT_URL_PARSER_OPTIONS, ...partial };
    if (!URL_SCHEME_MODES.includes(merged.defaultScheme)) {
        throw new Error(`Unsupported default scheme mode "${merged.defaultScheme}". Choose https or strict.`);
    }
    return {
        defaultScheme: merged.defaultScheme,
        sortParams: Boolean(merged.sortParams),
    };
}

function hasExplicitUriScheme(raw: string): boolean {
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(raw)) return true;
    // Non-hierarchical URIs like mailto:team@example.com, tel:+15550100, urn:isbn:123 (avoid confusing host:port like localhost:3000)
    const colon = raw.indexOf(":");
    if (colon <= 0) return false;
    const prefix = raw.slice(0, colon);
    const rest = raw.slice(colon + 1);
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*$/.test(prefix)) return false;
    if (/^\d+(?:[/?#]|$)/.test(rest)) return false;
    return /^(?:mailto|tel|urn|data|javascript|about|blob|file):/i.test(raw);
}

/** Parse a URL into scheme, authority, path segments, query parameters, and fragment. */
export function parseUrl(
    rawInput: string,
    partialOptions: Partial<UrlParserOptions> = {},
): ParsedUrlResult {
    const trimmed = validateUrlInput(rawInput);
    const options = validateUrlParserOptions(partialOptions);

    if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
        throw new Error("Enter a full URL with a hostname (for example: https://example.com" + trimmed + ").");
    }
    if (/^(?:https?|wss?):\/\/\//i.test(trimmed)) {
        throw new Error("URL is missing a hostname right after :// (unexpected triple slash ///).");
    }

    let candidate = trimmed;
    let assumedScheme = false;

    if (trimmed.startsWith("//")) {
        if (options.defaultScheme === "strict") {
            throw new Error("URL is missing a scheme such as https:// (or switch Scheme handling to Assume https://).");
        }
        candidate = `https:${trimmed}`;
        assumedScheme = true;
    } else if (!hasExplicitUriScheme(trimmed)) {
        if (options.defaultScheme === "strict") {
            throw new Error("URL must include a scheme such as https:// (or switch Scheme handling to Assume https://).");
        }
        candidate = `https://${trimmed}`;
        assumedScheme = true;
    }

    let parsed: URL;
    try {
        parsed = new URL(candidate);
    } catch {
        throw new Error("Could not parse this URL. Check the scheme, hostname brackets, or port number.");
    }

    if (HIERARCHICAL_SCHEMES.has(parsed.protocol) && !parsed.hostname) {
        throw new Error(`URL with ${parsed.protocol}// must include a valid hostname.`);
    }

    if (assumedScheme && parsed.hostname && !parsed.hostname.includes(".") && parsed.hostname !== "localhost" && !parsed.hostname.startsWith("[")) {
        throw new Error(`"${parsed.hostname}" does not look like a complete hostname. Include a TLD such as .com or add an explicit scheme.`);
    }

    const queryParams = extractRawQueryParams(parsed.search);
    const orderedParams = options.sortParams
        ? [...queryParams].sort((a, b) => a.key.localeCompare(b.key) || a.index - b.index)
        : queryParams;

    const normalizedUrl = new URL(parsed.href);
    if (options.sortParams && orderedParams.length > 0) {
        const sortedSearch = new URLSearchParams();
        for (const item of orderedParams) {
            sortedSearch.append(item.key, item.value);
        }
        normalizedUrl.search = sortedSearch.toString();
    }

    const rawSegments = parsed.pathname.split("/").filter((seg) => seg.length > 0);
    const pathSegments = rawSegments.map((seg) => safeDecodeComponent(seg, false));
    const lastSegment = pathSegments[pathSegments.length - 1] ?? "";
    const dotIdx = lastSegment.lastIndexOf(".");
    const fileExtension =
        dotIdx > 0 && dotIdx < lastSegment.length - 1 ? lastSegment.slice(dotIdx + 1).toLowerCase() : null;

    const defaultPort = DEFAULT_PORTS[parsed.protocol] ?? null;
    const effectivePort = parsed.port || defaultPort;
    const isDefaultPort = parsed.port === "" || (defaultPort !== null && parsed.port === defaultPort);
    const username = safeDecodeComponent(parsed.username, false);
    const password = safeDecodeComponent(parsed.password, false);
    const fragmentRaw = parsed.hash.startsWith("#") ? parsed.hash.slice(1) : parsed.hash;

    return {
        input: trimmed,
        assumedScheme,
        href: parsed.href,
        normalizedHref: normalizedUrl.href,
        origin: parsed.origin === "null" ? null : parsed.origin,
        protocol: parsed.protocol,
        scheme: parsed.protocol.replace(/:$/, ""),
        username,
        password,
        hasCredentials: Boolean(parsed.username || parsed.password),
        host: parsed.host,
        hostname: parsed.hostname,
        port: parsed.port,
        effectivePort,
        isDefaultPort,
        pathname: parsed.pathname,
        pathSegments,
        fileExtension,
        search: parsed.search,
        queryParams: orderedParams,
        hash: parsed.hash,
        fragment: safeDecodeComponent(fragmentRaw, false),
    };
}

/** Rebuild a URL string from a parsed base URL and edited query parameter rows. */
export function rebuildUrlWithQueryParams(
    parsed: ParsedUrlResult,
    params: ReadonlyArray<{ key: string; value: string }>,
): string {
    const next = new URL(parsed.href);
    const search = new URLSearchParams();
    for (const row of params) {
        if (!row.key) continue;
        search.append(row.key, row.value);
    }
    next.search = search.toString();
    return next.href;
}

/** Format parsed URL components into a clean human-readable summary block. */
export function formatParsedUrlReport(parsed: ParsedUrlResult): string {
    const lines = [
        `href: ${parsed.href}`,
        `protocol: ${parsed.protocol}`,
        parsed.origin ? `origin: ${parsed.origin}` : null,
        parsed.host ? `host: ${parsed.host}` : null,
        parsed.hostname ? `hostname: ${parsed.hostname}` : null,
        parsed.port ? `port: ${parsed.port}` : null,
        parsed.username ? `username: ${parsed.username}` : null,
        `pathname: ${parsed.pathname}`,
        parsed.search ? `search: ${parsed.search}` : null,
        parsed.hash ? `hash: ${parsed.hash}` : null,
    ].filter((line): line is string => line !== null);

    if (parsed.queryParams.length > 0) {
        lines.push("queryParams:");
        for (const param of parsed.queryParams) {
            lines.push(`  - ${param.key}: ${param.value}`);
        }
    }

    return lines.join("\n");
}

/** Format parsed URL result as structured JSON for developer workflows and exports. */
export function formatParsedUrlJson(parsed: ParsedUrlResult): string {
    return JSON.stringify(
        {
            href: parsed.normalizedHref,
            origin: parsed.origin,
            scheme: parsed.scheme,
            protocol: parsed.protocol,
            username: parsed.username || null,
            hasCredentials: parsed.hasCredentials,
            host: parsed.host || null,
            hostname: parsed.hostname || null,
            port: parsed.port || null,
            effectivePort: parsed.effectivePort,
            pathname: parsed.pathname,
            pathSegments: parsed.pathSegments,
            fileExtension: parsed.fileExtension,
            search: parsed.search || null,
            queryParams: parsed.queryParams.map(({ key, value }) => ({ key, value })),
            hash: parsed.hash || null,
            fragment: parsed.fragment || null,
        },
        null,
        2,
    );
}

/** Parse catalog/field options into UrlParserOptions. */
export function parseUrlOptionsFromFields(fields: Record<string, string>): UrlParserOptions {
    const defaultScheme =
        fields.defaultScheme === "strict" || fields.scheme === "strict" ? "strict" : "https";
    const sortParams = fields.sortParams === "true" || fields.sortParams === "1";
    return validateUrlParserOptions({ defaultScheme, sortParams });
}
