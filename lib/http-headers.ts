export type HeaderDirection = "request" | "response" | "both";

export interface HttpHeaderReference {
    name: string;
    direction: HeaderDirection;
    description: string;
    example: string;
}

export interface ParsedHeader {
    name: string;
    value: string;
    line: number;
}

export interface HeaderParseError {
    line: number;
    text: string;
    reason: string;
}

export interface HeaderParseResult {
    headers: ParsedHeader[];
    errors: HeaderParseError[];
    skipped: number;
}

const TOKEN = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
const REQUEST_LINE = /^(?:[A-Z]+ \S+(?: HTTP\/\d(?:\.\d)?)?|HTTP\/\d(?:\.\d)? \d{3}\b.*)$/;

export const EMPTY_HEADERS_MESSAGE = "No valid HTTP headers found. Paste headers in 'Key: Value' format, one per line.";

export const HTTP_HEADERS: HttpHeaderReference[] = [
    { name: "Accept", direction: "request", description: "Media types the client is willing to receive.", example: "Accept: application/json" },
    { name: "Accept-Charset", direction: "request", description: "Character sets the client can display.", example: "Accept-Charset: utf-8" },
    { name: "Accept-Encoding", direction: "request", description: "Compression algorithms the client understands.", example: "Accept-Encoding: gzip, br" },
    { name: "Accept-Language", direction: "request", description: "Natural languages preferred by the client.", example: "Accept-Language: en-US,en;q=0.9" },
    { name: "Accept-Ranges", direction: "response", description: "Range units the server supports for this resource.", example: "Accept-Ranges: bytes" },
    { name: "Access-Control-Allow-Credentials", direction: "response", description: "Whether a cross-origin response may expose credentials.", example: "Access-Control-Allow-Credentials: true" },
    { name: "Access-Control-Allow-Headers", direction: "response", description: "Request headers allowed in a cross-origin request.", example: "Access-Control-Allow-Headers: Content-Type" },
    { name: "Access-Control-Allow-Methods", direction: "response", description: "HTTP methods allowed for a cross-origin request.", example: "Access-Control-Allow-Methods: GET, POST" },
    { name: "Access-Control-Allow-Origin", direction: "response", description: "Origins that may read this cross-origin response.", example: "Access-Control-Allow-Origin: https://example.com" },
    { name: "Access-Control-Expose-Headers", direction: "response", description: "Response headers a browser script may read.", example: "Access-Control-Expose-Headers: X-Request-Id" },
    { name: "Access-Control-Max-Age", direction: "response", description: "How long a preflight result may be cached, in seconds.", example: "Access-Control-Max-Age: 600" },
    { name: "Age", direction: "response", description: "Time the response spent in caches, in seconds.", example: "Age: 120" },
    { name: "Allow", direction: "response", description: "Methods supported by the target resource.", example: "Allow: GET, HEAD, OPTIONS" },
    { name: "Alt-Svc", direction: "response", description: "Alternative services for the same origin.", example: "Alt-Svc: h3=\":443\"; ma=86400" },
    { name: "Authorization", direction: "request", description: "Credentials authenticating the client.", example: "Authorization: Bearer <token>" },
    { name: "Cache-Control", direction: "both", description: "Directives that control caching in browsers and proxies.", example: "Cache-Control: no-store" },
    { name: "Connection", direction: "both", description: "Options for the current connection, such as keep-alive.", example: "Connection: keep-alive" },
    { name: "Content-Disposition", direction: "response", description: "Whether content is displayed inline or saved as a file.", example: "Content-Disposition: attachment; filename=\"report.pdf\"" },
    { name: "Content-Encoding", direction: "both", description: "Encoding applied to the body, such as gzip or br.", example: "Content-Encoding: gzip" },
    { name: "Content-Language", direction: "both", description: "Natural language of the body.", example: "Content-Language: en-US" },
    { name: "Content-Length", direction: "both", description: "Body size in bytes.", example: "Content-Length: 348" },
    { name: "Content-Range", direction: "response", description: "Which part of a resource a partial response contains.", example: "Content-Range: bytes 0-1023/4096" },
    { name: "Content-Security-Policy", direction: "response", description: "Restricts the sources a page may load or execute.", example: "Content-Security-Policy: default-src 'self'" },
    { name: "Content-Type", direction: "both", description: "Media type and charset of the body.", example: "Content-Type: application/json; charset=utf-8" },
    { name: "Cookie", direction: "request", description: "Stored cookies sent back to the server.", example: "Cookie: session=abc123" },
    { name: "Cross-Origin-Embedder-Policy", direction: "response", description: "Controls which cross-origin resources a document may embed.", example: "Cross-Origin-Embedder-Policy: require-corp" },
    { name: "Cross-Origin-Opener-Policy", direction: "response", description: "Isolates the document from cross-origin windows.", example: "Cross-Origin-Opener-Policy: same-origin" },
    { name: "Cross-Origin-Resource-Policy", direction: "response", description: "Who may embed this resource cross-origin.", example: "Cross-Origin-Resource-Policy: same-origin" },
    { name: "DNT", direction: "request", description: "Do Not Track preference: 1 asks not to be tracked.", example: "DNT: 1" },
    { name: "ETag", direction: "response", description: "Validator for a specific version of a resource.", example: "ETag: \"33a64df5\"" },
    { name: "Expect", direction: "request", description: "Behaviors the client expects the server to support.", example: "Expect: 100-continue" },
    { name: "Expires", direction: "response", description: "Date after which the response is considered stale.", example: "Expires: Wed, 21 Oct 2026 07:28:00 GMT" },
    { name: "Forwarded", direction: "request", description: "Original client and proxy information added along the way.", example: "Forwarded: for=192.0.2.60;proto=https" },
    { name: "Host", direction: "request", description: "Domain name and port of the requested server.", example: "Host: example.com" },
    { name: "If-Match", direction: "request", description: "Runs the request only if the entity tag matches.", example: "If-Match: \"33a64df5\"" },
    { name: "If-Modified-Since", direction: "request", description: "Runs the request only if the resource changed after a date.", example: "If-Modified-Since: Wed, 21 Oct 2026 07:28:00 GMT" },
    { name: "If-None-Match", direction: "request", description: "Runs the request only if the entity tag does not match.", example: "If-None-Match: \"33a64df5\"" },
    { name: "If-Range", direction: "request", description: "Applies a range request only if the validator still matches.", example: "If-Range: \"33a64df5\"" },
    { name: "If-Unmodified-Since", direction: "request", description: "Runs the request only if the resource is unchanged since a date.", example: "If-Unmodified-Since: Wed, 21 Oct 2026 07:28:00 GMT" },
    { name: "Keep-Alive", direction: "response", description: "Parameters for a persistent connection.", example: "Keep-Alive: timeout=5, max=1000" },
    { name: "Last-Modified", direction: "response", description: "Date the resource was last changed.", example: "Last-Modified: Wed, 21 Oct 2026 07:28:00 GMT" },
    { name: "Link", direction: "both", description: "Related resources, such as pagination or preloads.", example: "Link: </style.css>; rel=preload; as=style" },
    { name: "Location", direction: "response", description: "URL to redirect to or the location of a created resource.", example: "Location: /users/42" },
    { name: "Max-Forwards", direction: "request", description: "Limits how many proxies may forward the request.", example: "Max-Forwards: 10" },
    { name: "Origin", direction: "request", description: "Origin that initiated a cross-origin request.", example: "Origin: https://example.com" },
    { name: "Permissions-Policy", direction: "response", description: "Enables or disables browser features for the page.", example: "Permissions-Policy: camera=(), microphone=()" },
    { name: "Pragma", direction: "both", description: "Legacy cache directive, kept for HTTP/1.0 compatibility.", example: "Pragma: no-cache" },
    { name: "Proxy-Authenticate", direction: "response", description: "Authentication method required by a proxy.", example: "Proxy-Authenticate: Basic realm=\"proxy\"" },
    { name: "Range", direction: "request", description: "Requests only part of a resource.", example: "Range: bytes=0-1023" },
    { name: "Referer", direction: "request", description: "URL of the page that led to this request (the spelling is historical).", example: "Referer: https://example.com/docs" },
    { name: "Referrer-Policy", direction: "response", description: "How much referrer information accompanies navigations.", example: "Referrer-Policy: strict-origin-when-cross-origin" },
    { name: "Retry-After", direction: "response", description: "How long a client should wait before retrying, in seconds or a date.", example: "Retry-After: 120" },
    { name: "Sec-Fetch-Dest", direction: "request", description: "Where the fetched resource will be used.", example: "Sec-Fetch-Dest: document" },
    { name: "Sec-Fetch-Mode", direction: "request", description: "Mode of a fetch request, such as cors or navigate.", example: "Sec-Fetch-Mode: cors" },
    { name: "Sec-Fetch-Site", direction: "request", description: "Relationship between the request initiator and target origins.", example: "Sec-Fetch-Site: same-origin" },
    { name: "Server", direction: "response", description: "Software or product handling the request.", example: "Server: nginx/1.27" },
    { name: "Set-Cookie", direction: "response", description: "Asks the client to store a cookie. May appear more than once.", example: "Set-Cookie: session=abc123; HttpOnly; Secure" },
    { name: "Strict-Transport-Security", direction: "response", description: "Forces HTTPS for future visits during a period.", example: "Strict-Transport-Security: max-age=31536000; includeSubDomains" },
    { name: "TE", direction: "request", description: "Transfer codings the client accepts.", example: "TE: trailers" },
    { name: "Trailer", direction: "both", description: "Headers that appear after the body in a chunked message.", example: "Trailer: X-Checksum" },
    { name: "Transfer-Encoding", direction: "both", description: "Encoding used to transfer the body, such as chunked.", example: "Transfer-Encoding: chunked" },
    { name: "Upgrade", direction: "both", description: "Protocols the connection may switch to.", example: "Upgrade: websocket" },
    { name: "Upgrade-Insecure-Requests", direction: "request", description: "Signals the client prefers secure versions of resources.", example: "Upgrade-Insecure-Requests: 1" },
    { name: "User-Agent", direction: "request", description: "Product and version information about the client.", example: "User-Agent: Mozilla/5.0 (X11; Linux x86_64)" },
    { name: "Vary", direction: "response", description: "Request headers that influenced the response, for cache keys.", example: "Vary: Accept-Encoding" },
    { name: "Via", direction: "both", description: "Proxies and gateways a message passed through.", example: "Via: 1.1 proxy.example.com" },
    { name: "WWW-Authenticate", direction: "response", description: "Authentication scheme the server expects.", example: "WWW-Authenticate: Bearer realm=\"api\"" },
    { name: "Warning", direction: "both", description: "Status or cache warnings carried with a message.", example: "Warning: 110 - \"Response is stale\"" },
    { name: "X-Content-Type-Options", direction: "response", description: "Stops browsers from guessing a different media type.", example: "X-Content-Type-Options: nosniff" },
    { name: "X-CSRF-Token", direction: "request", description: "Application token that protects against cross-site request forgery.", example: "X-CSRF-Token: <token>" },
    { name: "X-Forwarded-For", direction: "request", description: "Client and proxy IP addresses added by proxies.", example: "X-Forwarded-For: 203.0.113.7, 10.0.0.2" },
    { name: "X-Forwarded-Proto", direction: "request", description: "Original protocol seen by a proxy, such as https.", example: "X-Forwarded-Proto: https" },
    { name: "X-Frame-Options", direction: "response", description: "Legacy control over whether the page may be framed.", example: "X-Frame-Options: DENY" },
    { name: "X-Request-ID", direction: "both", description: "Correlation id used to trace a request through logs.", example: "X-Request-ID: 9f1c2a7e" },
    { name: "X-XSS-Protection", direction: "response", description: "Legacy browser XSS filter directive.", example: "X-XSS-Protection: 0" },
];

const REFERENCE_BY_NAME = new Map(HTTP_HEADERS.map((header) => [header.name.toLowerCase(), header]));

export function findHeaderReference(name: string): HttpHeaderReference | undefined {
    return REFERENCE_BY_NAME.get(name.trim().toLowerCase());
}

export function filterHeaderReferences(query: string, direction: "all" | Exclude<HeaderDirection, "both"> = "all"): HttpHeaderReference[] {
    const needle = query.trim().toLowerCase();
    return HTTP_HEADERS.filter((header) => {
        if (direction !== "all" && header.direction !== "both" && header.direction !== direction) return false;
        if (!needle) return true;
        return (
            header.name.toLowerCase().includes(needle) ||
            header.description.toLowerCase().includes(needle) ||
            header.example.toLowerCase().includes(needle)
        );
    });
}

export function parseHttpHeaders(input: string): HeaderParseResult {
    const lines = input.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/);
    const headers: ParsedHeader[] = [];
    const errors: HeaderParseError[] = [];
    let skipped = 0;

    lines.forEach((line, index) => {
        const lineNumber = index + 1;
        if (!line.trim()) return;

        if (/^[ \t]/.test(line)) {
            const previous = headers[headers.length - 1];
            if (!previous) {
                errors.push({ line: lineNumber, text: line.trim(), reason: "Continuation line without a header before it." });
                return;
            }
            previous.value = `${previous.value} ${line.trim()}`.trim();
            return;
        }

        if (line.startsWith(":")) {
            skipped += 1;
            return;
        }

        if (REQUEST_LINE.test(line.trim())) {
            skipped += 1;
            return;
        }

        const colon = line.indexOf(":");
        if (colon === -1) {
            errors.push({ line: lineNumber, text: line.trim(), reason: "Missing ':' between the header name and value." });
            return;
        }

        const name = line.slice(0, colon).trim();
        const value = line.slice(colon + 1).trim();
        if (!name) {
            errors.push({ line: lineNumber, text: line.trim(), reason: "Header name is empty." });
            return;
        }
        if (!TOKEN.test(name)) {
            errors.push({ line: lineNumber, text: line.trim(), reason: `"${name}" is not a valid header name.` });
            return;
        }
        headers.push({ name, value, line: lineNumber });
    });

    return { headers, errors, skipped };
}

export function formatHttpHeaders(headers: Pick<ParsedHeader, "name" | "value">[]): string {
    return headers.map((header) => (header.value ? `${header.name}: ${header.value}` : `${header.name}:`)).join("\n");
}

/** Normalizes a pasted header block, returning the catalog error message when nothing parses. */
export function formatHeaderBlock(input: string): string {
    const { headers } = parseHttpHeaders(input);
    if (!headers.length) return EMPTY_HEADERS_MESSAGE;
    return formatHttpHeaders(headers);
}
