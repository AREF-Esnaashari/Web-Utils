const STATUS_CODES: Record<string, { description: string; category: "1xx" | "2xx" | "3xx" | "4xx" | "5xx" }> = {
    "100": { description: "Continue", category: "1xx" },
    "101": { description: "Switching Protocols", category: "1xx" },
    "102": { description: "Processing", category: "1xx" },
    "103": { description: "Early Hints", category: "1xx" },
    "200": { description: "OK", category: "2xx" },
    "201": { description: "Created", category: "2xx" },
    "202": { description: "Accepted", category: "2xx" },
    "203": { description: "Non-Authoritative Information", category: "2xx" },
    "204": { description: "No Content", category: "2xx" },
    "205": { description: "Reset Content", category: "2xx" },
    "206": { description: "Partial Content", category: "2xx" },
    "207": { description: "Multi-Status", category: "2xx" },
    "208": { description: "Already Reported", category: "2xx" },
    "226": { description: "IM Used", category: "2xx" },
    "300": { description: "Multiple Choices", category: "3xx" },
    "301": { description: "Moved Permanently", category: "3xx" },
    "302": { description: "Found", category: "3xx" },
    "303": { description: "See Other", category: "3xx" },
    "304": { description: "Not Modified", category: "3xx" },
    "305": { description: "Use Proxy", category: "3xx" },
    "307": { description: "Temporary Redirect", category: "3xx" },
    "308": { description: "Permanent Redirect", category: "3xx" },
    "400": { description: "Bad Request", category: "4xx" },
    "401": { description: "Unauthorized", category: "4xx" },
    "402": { description: "Payment Required", category: "4xx" },
    "403": { description: "Forbidden", category: "4xx" },
    "404": { description: "Not Found", category: "4xx" },
    "405": { description: "Method Not Allowed", category: "4xx" },
    "406": { description: "Not Acceptable", category: "4xx" },
    "407": { description: "Proxy Authentication Required", category: "4xx" },
    "408": { description: "Request Timeout", category: "4xx" },
    "409": { description: "Conflict", category: "4xx" },
    "410": { description: "Gone", category: "4xx" },
    "411": { description: "Length Required", category: "4xx" },
    "412": { description: "Precondition Failed", category: "4xx" },
    "413": { description: "Payload Too Large", category: "4xx" },
    "414": { description: "URI Too Long", category: "4xx" },
    "415": { description: "Unsupported Media Type", category: "4xx" },
    "416": { description: "Range Not Satisfiable", category: "4xx" },
    "417": { description: "Expectation Failed", category: "4xx" },
    "418": { description: "I'm a Teapot", category: "4xx" },
    "421": { description: "Misdirected Request", category: "4xx" },
    "422": { description: "Unprocessable Entity", category: "4xx" },
    "423": { description: "Locked", category: "4xx" },
    "424": { description: "Failed Dependency", category: "4xx" },
    "425": { description: "Unordered Collection", category: "4xx" },
    "426": { description: "Upgrade Required", category: "4xx" },
    "428": { description: "Precondition Required", category: "4xx" },
    "429": { description: "Too Many Requests", category: "4xx" },
    "431": { description: "Request Header Fields Too Large", category: "4xx" },
    "451": { description: "Unavailable For Legal Reasons", category: "4xx" },
    "500": { description: "Internal Server Error", category: "5xx" },
    "501": { description: "Not Implemented", category: "5xx" },
    "502": { description: "Bad Gateway", category: "5xx" },
    "503": { description: "Service Unavailable", category: "5xx" },
    "504": { description: "Gateway Timeout", category: "5xx" },
    "505": { description: "HTTP Version Not Supported", category: "5xx" },
    "506": { description: "Variant Also Negotiates", category: "5xx" },
    "507": { description: "Insufficient Storage", category: "5xx" },
    "508": { description: "Loop Detected", category: "5xx" },
    "510": { description: "Not Extended", category: "5xx" },
    "511": { description: "Network Authentication Required", category: "5xx" },
};

export function lookupStatusCode(code: string): { description: string; category: "1xx" | "2xx" | "3xx" | "4xx" | "5xx" } | null {
    const normalized = code.trim();
    if (!normalized) return null;
    const entry = STATUS_CODES[normalized];
    if (!entry) return null;
    return { description: entry.description, category: entry.category };
}

export function getStatusCodesByCategory(category: "1xx" | "2xx" | "3xx" | "4xx" | "5xx"): Record<string, { description: string }> {
    const result: Record<string, { description: string }> = {};
    for (const [code, info] of Object.entries(STATUS_CODES)) {
        if (info.category === category) {
            result[code] = { description: info.description };
        }
    }
    return result;
}

export function validateStatusCode(code: string): boolean {
    const normalized = code.trim();
    if (!normalized) return false;
    return normalized in STATUS_CODES;
}

export function getAllStatusCodes(): Record<string, { description: string; category: "1xx" | "2xx" | "3xx" | "4xx" | "5xx" }> {
    return { ...STATUS_CODES };
}