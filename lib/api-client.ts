// Pure helpers for the API client tool: building the request, rendering it as
// a cURL command, and describing the response. Nothing here touches the DOM
// or the network, so it is unit-tested directly.

export const HTTP_METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"] as const;
export type HttpMethod = (typeof HTTP_METHODS)[number];

export type BodyType = "none" | "json" | "text" | "form";

export interface KeyValue {
    key: string;
    value: string;
    enabled: boolean;
}

export interface ApiRequest {
    method: HttpMethod;
    url: string;
    params: KeyValue[];
    headers: KeyValue[];
    bodyType: BodyType;
    body: string;
}

const active = (rows: KeyValue[]) => rows.filter((r) => r.enabled && r.key.trim() !== "");

export function methodAllowsBody(method: HttpMethod): boolean {
    return method !== "GET" && method !== "HEAD";
}

/** Adds `https://` when no scheme is given, so "api.example.com/x" works. */
export function normalizeUrl(raw: string): string {
    const url = raw.trim();
    if (url === "") return "";
    return /^[a-z][a-z0-9+.-]*:\/\//i.test(url) ? url : `https://${url}`;
}

/** The final URL: the typed URL plus enabled query params (existing ones are kept). */
export function buildUrl(rawUrl: string, params: KeyValue[]): string {
    const url = new URL(normalizeUrl(rawUrl));
    for (const p of active(params)) url.searchParams.append(p.key.trim(), p.value);
    return url.toString();
}

/** Splits the URL's query string back into rows, e.g. after pasting a URL. */
export function paramsFromUrl(rawUrl: string): { base: string; params: KeyValue[] } {
    try {
        const url = new URL(normalizeUrl(rawUrl));
        const params = [...url.searchParams].map(([key, value]) => ({ key, value, enabled: true }));
        url.search = "";
        return { base: url.toString(), params };
    } catch {
        return { base: rawUrl, params: [] };
    }
}

const CONTENT_TYPES: Record<Exclude<BodyType, "none">, string> = {
    json: "application/json",
    text: "text/plain",
    form: "application/x-www-form-urlencoded",
};

/** Form bodies are written one `key=value` per line in the editor. */
export function encodeFormBody(body: string): string {
    const form = new URLSearchParams();
    for (const line of body.split(/\r?\n/)) {
        if (line.trim() === "") continue;
        const eq = line.indexOf("=");
        if (eq === -1) form.append(line.trim(), "");
        else form.append(line.slice(0, eq).trim(), line.slice(eq + 1));
    }
    return form.toString();
}

export interface BuiltRequest {
    url: string;
    init: { method: HttpMethod; headers: Record<string, string>; body?: string };
}

/** Throws a readable Error for an invalid URL or an invalid JSON body. */
export function buildRequest(req: ApiRequest): BuiltRequest {
    if (req.url.trim() === "") throw new Error("Enter a URL to send the request to.");
    let url: string;
    try {
        url = buildUrl(req.url, req.params);
    } catch {
        throw new Error(`"${req.url}" is not a valid URL.`);
    }

    const headers: Record<string, string> = {};
    for (const h of active(req.headers)) headers[h.key.trim()] = h.value;

    let body: string | undefined;
    if (methodAllowsBody(req.method) && req.bodyType !== "none") {
        if (req.bodyType === "json" && req.body.trim() !== "") {
            try {
                JSON.parse(req.body);
            } catch (e) {
                throw new Error(`The JSON body is invalid: ${(e as Error).message}`);
            }
        }
        body = req.bodyType === "form" ? encodeFormBody(req.body) : req.body;
        const hasContentType = Object.keys(headers).some((k) => k.toLowerCase() === "content-type");
        if (!hasContentType) headers["Content-Type"] = CONTENT_TYPES[req.bodyType];
    }

    return { url, init: { method: req.method, headers, ...(body !== undefined ? { body } : {}) } };
}

const shellQuote = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;

/** A copy-pasteable POSIX-shell cURL command for the request. */
export function toCurl(req: ApiRequest): string {
    const { url, init } = buildRequest(req);
    const parts = ["curl"];
    if (init.method !== "GET") parts.push(`-X ${init.method}`);
    parts.push(shellQuote(url));
    for (const [k, v] of Object.entries(init.headers)) parts.push(`-H ${shellQuote(`${k}: ${v}`)}`);
    if (init.body !== undefined) parts.push(`--data-raw ${shellQuote(init.body)}`);
    return parts.join(" \\\n  ");
}

export function formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/** Pretty-prints JSON responses; anything else is returned unchanged. */
export function prettyBody(text: string, contentType: string | null): { text: string; language: "json" | "text" } {
    const looksJson = /json/i.test(contentType ?? "") || /^\s*[[{]/.test(text);
    if (looksJson) {
        try {
            return { text: JSON.stringify(JSON.parse(text), null, 2), language: "json" };
        } catch {
            // Not actually JSON; fall through.
        }
    }
    return { text, language: "text" };
}

export function statusTone(status: number): "success" | "redirect" | "client-error" | "server-error" | "info" {
    if (status >= 500) return "server-error";
    if (status >= 400) return "client-error";
    if (status >= 300) return "redirect";
    if (status >= 200) return "success";
    return "info";
}
