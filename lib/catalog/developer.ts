import {
    base64ToUtf8,
    decodeUrl,
    encodeUrl,
    hashText,
    utf8ToBase64,
} from "@/lib/encoding-ops";
import { htmlToJsx } from "@/lib/tools/developer";
import { lookupStatusCode, validateStatusCode } from "@/lib/http-status-codes";
import { validateHtml } from "@/lib/html-validator";
import { encodeHtmlEntities, parseHtmlEntityOptionsFromFields } from "@/lib/html-entities";
import { runCatalogText } from "@/lib/catalog/text";
import { runGitCommandReference } from "@/lib/git-command-reference";
import { runAsciiTableTool } from "@/lib/ascii-table";
import { generateGitignore, parseGitignoreArgs } from "@/lib/gitignore";
import { formatHeaderBlock } from "@/lib/http-headers";
import { formatIpv6Report } from "@/lib/ipv6";
import { formatIpConversionReport } from "@/lib/ip-address-converter";
import { has } from "@/lib/catalog/shared";
import { formatParsedUrlReport, parseUrl, parseUrlOptionsFromFields } from "@/lib/url-parser";
/** A single-quoted JavaScript string literal for any text (quotes, backslashes and line breaks escaped). */
function jsString(value: string): string {
    const escaped = value
        .replace(/\\/g, "\\\\")
        .replace(/'/g, "\\'")
        .replace(/\r/g, "\\r")
        .replace(/\n/g, "\\n")
        .replace(/\u2028/g, "\\u2028")
        .replace(/\u2029/g, "\\u2029");
    return `'${escaped}'`;
}

/**
 * fetch() code for a request. A JSON body is sent with JSON.stringify so the
 * request carries JSON (a bare object literal would be sent as
 * "[object Object]"); any other body is sent as a string.
 */
export function buildFetchCode(url: string, method: string, headers: Record<string, string>, body: string): string {
    const lines = [`fetch(${jsString(url)}, {`, `  method: ${jsString(method)},`];
    const entries = Object.entries(headers);
    if (entries.length > 0) {
        lines.push("  headers: {");
        for (const [key, value] of entries) lines.push(`    ${jsString(key)}: ${jsString(value)},`);
        lines.push("  },");
    }
    const trimmed = body.trim();
    if (trimmed) {
        let json: unknown;
        let isJson = false;
        try {
            json = JSON.parse(trimmed);
            isJson = typeof json === "object" && json !== null;
        } catch {
            isJson = false;
        }
        if (isJson) {
            const pretty = JSON.stringify(json, null, 2).split("\n").join("\n  ");
            lines.push(`  body: JSON.stringify(${pretty}),`);
        } else {
            lines.push(`  body: ${jsString(body)},`);
        }
    }
    lines.push("})");
    lines.push(".then(response => response.json())");
    lines.push(".then(data => console.log(data))");
    lines.push(".catch(error => console.error('Error:', error))");
    return lines.join("\n");
}

export async function runDeveloper(slug: string, text: string, fields: Record<string, string> = {}): Promise<string> {
    if (has(slug, "fetch-code-generator")) {
        const url = (text || fields.url || "").trim();
        if (!url) throw new Error("Enter a URL.");
        const method = (fields.method || "GET").toUpperCase();
        const headersText = fields.headers || "";
        const body = fields.body || "";
        const headers = headersText.split(/\r?\n/).reduce((acc, line) => {
            const colonIdx = line.indexOf(":");
            if (colonIdx === -1) return acc;
            const key = line.slice(0, colonIdx).trim();
            const value = line.slice(colonIdx + 1).trim();
            if (key) acc[key] = value;
            return acc;
        }, {} as Record<string, string>);
        return buildFetchCode(url, method, headers, body);
    }

    if (has(slug, "ip-address-converter")) return formatIpConversionReport(text, fields.mode as Parameters<typeof formatIpConversionReport>[1]);
    if (has(slug, "ipv6")) return formatIpv6Report(text);
    if (has(slug, "uuid", "nanoid")) return crypto.randomUUID();
    if (has(slug, "url-encoder") || (has(slug, "url") && has(slug, "encode") && !has(slug, "decode"))) return encodeUrl(text, true);
    if (has(slug, "url-decoder") || (has(slug, "url") && has(slug, "decode"))) return decodeUrl(text);
    if (has(slug, "base64-decoder") || (has(slug, "base64") && has(slug, "decode"))) return base64ToUtf8(text);
    if (has(slug, "base64")) return utf8ToBase64(text);
    if (has(slug, "hash") && !has(slug, "hashtag")) return hashText(text, "SHA-256");
    if (has(slug, "json-minifier")) return JSON.stringify(JSON.parse(text || "{}"));
    if (has(slug, "json")) return JSON.stringify(JSON.parse(text || "{}"), null, 2);
    if (slug === "html-entity-encoder") {
        return encodeHtmlEntities(text, parseHtmlEntityOptionsFromFields(fields)).text;
    }
    if (has(slug, "html-entity-decoder")) {
        return text.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    }
    if (has(slug, "html-entity") || has(slug, "string-escaper")) {
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
    if (has(slug, "html-minifier") || has(slug, "css-minifier") || has(slug, "javascript-minifier") || has(slug, "sql-minifier")) {
        return text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").trim();
    }
    if (slug === "graphql-formatter") {
        const { formatGraphql, parseGraphqlOptionsFromFields } = await import("@/lib/graphql-formatter");
        const result = await formatGraphql(text, parseGraphqlOptionsFromFields(fields));
        return result.output;
    }
    if (has(slug, "css-formatter") || has(slug, "html-formatter") || has(slug, "javascript-formatter") || has(slug, "sql-formatter") || has(slug, "graphql")) {
        return text.replace(/;\s*/g, ";\n").replace(/\{\s*/g, " {\n  ").replace(/\s*\}/g, "\n}\n").trim();
    }
    if (has(slug, "html-validator")) return validateHtml(text);
    if (has(slug, "regex-escape")) return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (has(slug, "regex")) {
        const pattern = fields.a || text.split("\n")[0] || ".";
        const body = fields.b || text;
        return body.match(new RegExp(pattern, "g"))?.join("\n") ?? "No matches.";
    }
    if (has(slug, "query-string-parser")) {
        try {
            const url = new URL(text.includes("://") ? text : `https://example.com/${text.replace(/^\//, "")}`);
            return [`href: ${url.href}`, `host: ${url.host}`, `path: ${url.pathname}`, `query: ${url.search}`, `hash: ${url.hash}`].join("\n");
        } catch {
            throw new Error("Paste a URL.");
        }
    }
    if (has(slug, "github-url-parser")) {
        const trimmed = text.trim();
        const candidate = /^[a-z]+:\/\//i.test(trimmed)
            ? trimmed
            : `https://${trimmed.replace(/^\/+/, "")}`;
        let url: URL;
        try {
            url = new URL(candidate);
        } catch {
            throw new Error("Paste a Github URL.");
        }
        const hostname = url.hostname.replace(/^www\./, "");
        const pathParts = url.pathname.split("/").filter((p) => p.length > 0);
        if (hostname !== "github.com" || pathParts.length < 2) {
            throw new Error("Paste a Github URL.");
        }

        const owner = pathParts[0];
        const repo = pathParts[1];
        let type: "repository" | "issue" | "pull-request" | "commit" | "release" | "tree" | "blob" = "repository";
        let number: string | undefined;
        let path = "";
        let commitSha: string | undefined;
        let tagName: string | undefined;

        const segment = pathParts[2];
        if (segment === "issues" && pathParts.length >= 4 && !isNaN(Number(pathParts[3]))) {
            type = "issue";
            number = pathParts[3];
            path = pathParts.slice(4).join("/");
        } else if (segment === "pull" && pathParts.length >= 4 && !isNaN(Number(pathParts[3]))) {
            type = "pull-request";
            number = pathParts[3];
            path = pathParts.slice(4).join("/");
        } else if (segment === "commit" && pathParts.length >= 4) {
            type = "commit";
            commitSha = pathParts[3];
            path = pathParts.slice(4).join("/");
        } else if (segment === "releases" && pathParts[3] === "tag" && pathParts.length >= 5) {
            type = "release";
            tagName = pathParts[4];
        } else if (segment === "tree" || segment === "blob") {
            type = segment;
            commitSha = pathParts[3];
            if (pathParts.length >= 5) path = pathParts.slice(4).join("/");
        }

        const result: string[] = [`owner: ${owner}`, `repo: ${repo}`, `type: ${type}`];
        if (number) result.push(`number: ${number}`);
        if (commitSha) result.push(`commit: ${commitSha}`);
        if (tagName) result.push(`tag: ${tagName}`);
        if (path) result.push(`path: ${path}`);
        result.push(`url: ${url.href}`);
        return result.join("\n");
    }
    if (has(slug, "url-parser")) {
        return formatParsedUrlReport(parseUrl(text, parseUrlOptionsFromFields(fields)));
    }
    if (has(slug, "query-string-builder") || has(slug, "utm-link")) {
        const params = new URLSearchParams();
        for (const line of text.split(/\r?\n/)) {
            const [key, ...rest] = line.split("=");
            if (key?.trim()) params.set(key.trim(), rest.join("=").trim());
        }
        return params.toString();
    }
    if (has(slug, "utm-remover") || has(slug, "tracking-link")) {
        const url = new URL(text);
        for (const key of [...url.searchParams.keys()]) {
            if (/^utm_|fbclid|gclid/i.test(key)) url.searchParams.delete(key);
        }
        return url.toString();
    }
    if (has(slug, "hex-to-text")) {
        const hex = text.replace(/[^0-9a-f]/gi, "");
        const bytes = hex.match(/.{1,2}/g)?.map((pair) => parseInt(pair, 16)) ?? [];
        return new TextDecoder().decode(Uint8Array.from(bytes));
    }
    if (has(slug, "text-to-hex", "text-to-binary", "text-to-ascii", "text-to-octal")) {
        const bytes = new TextEncoder().encode(text);
        if (has(slug, "binary")) return [...bytes].map((byte) => byte.toString(2).padStart(8, "0")).join(" ");
        if (has(slug, "octal")) return [...bytes].map((byte) => byte.toString(8)).join(" ");
        if (has(slug, "ascii")) return [...bytes].join(" ");
        return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join(" ");
    }
    if (has(slug, "jwt")) {
        const parts = text.split(".");
        if (parts.length < 2) throw new Error("Paste a JWT.");
        return parts.slice(0, 2).map((part) => {
            try {
                return JSON.stringify(JSON.parse(base64ToUtf8(part)), null, 2);
            } catch {
                return base64ToUtf8(part);
            }
        }).join("\n");
    }
    if (has(slug, "chmod")) {
        const mode = (text.trim() || fields.a || "755").replace(/\D/g, "").slice(0, 3);
        const bit = (n: number) => `${n & 4 ? "r" : "-"}${n & 2 ? "w" : "-"}${n & 1 ? "x" : "-"}`;
        return [...mode].map((ch) => bit(Number(ch))).join("");
    }
    if (has(slug, "cron")) {
        return "minute hour day-of-month month day-of-week\n0 9 * * 1-5  →  09:00 on weekdays";
    }
    if (has(slug, "http-headers-reference")) {
        return formatHeaderBlock(text);
    }
    if (has(slug, "http-status")) {
        const code = text.trim();
        if (!validateStatusCode(code)) return "Enter a valid HTTP status code (e.g., 200, 404).";
        const result = lookupStatusCode(code);
        if (!result) return `Unknown status code: ${code}.`;
        return `${code} ${result.description} (${result.category})`;
    }
    if (has(slug, "gitignore")) {
        return generateGitignore(parseGitignoreArgs(text, fields)).content;
    }
    if (has(slug, "code-to-image")) {
        const [{ parseCodeToImageOptionsFromFields }, { renderSyntaxHighlightedSvg }] = await Promise.all([
            import("@/lib/code-to-image"),
            import("@/lib/code-to-image-prism"),
        ]);
        const options = parseCodeToImageOptionsFromFields(fields);
        return renderSyntaxHighlightedSvg(text, options).svg;
    }
    if (has(slug, "ascii-table")) {
        return runAsciiTableTool(text, fields);
    }
    if (has(slug, "user-agent")) return text || "Mozilla/5.0";
    if (has(slug, "diff")) {
        const [left, right] = text.split(/\n---\n/);
        if (!right) return text;
        return `Left lines: ${left.split("\n").length}\nRight lines: ${right.split("\n").length}`;
    }
    if (has(slug, "html-to-jsx")) {
        return htmlToJsx(text);
    }

    if (has(slug, "git-command-reference")) {
        return runGitCommandReference(text);
    }
    return runCatalogText(slug, text, fields);
}