// A stateless Model Context Protocol server (JSON-RPC 2.0 over Streamable
// HTTP) that exposes Web Utils' text and data tools to AI agents. It holds
// no state and stores nothing: every call is computed and returned.
//
// Transport-agnostic: `handleMcpMessage` takes a parsed JSON-RPC message and
// returns the response (or null for notifications). The Cloudflare Worker in
// lib/mcp/http.ts wires it to HTTP.

import { csvToJson, jsonToCsv, jsonToYaml, yamlToJson } from "@/lib/convert";
import { ASCII_CATEGORIES, runAsciiTableTool } from "@/lib/ascii-table";
import { BARCODE_FORMATS, generateBarcode } from "@/lib/barcode";
import {
    CURSIVE_CASE_MODES,
    CURSIVE_DIGIT_MODES,
    CURSIVE_STYLE_IDS,
    generateCursiveText,
} from "@/lib/cursive-text";
import { extractEmailsFromText } from "@/lib/extract-emails";
import { cleanEmailList } from "@/lib/email-list-cleaner";
import { generateGitignore } from "@/lib/gitignore";
import {
    HTML_ENTITY_FORMATS,
    HTML_ENTITY_SCOPES,
    encodeHtmlEntities,
} from "@/lib/html-entities";
import { parseMultipleJson } from "@/lib/json-parser";
import {
    PASSPHRASE_CASE_MODES,
    PASSPHRASE_SEPARATORS,
    formatPassphrasesJson,
    generatePassphrases,
} from "@/lib/passphrase-generator";
import {
    PASSWORD_GENERATOR_MODES,
    formatPasswordsJson,
    generatePasswords,
} from "@/lib/password-generator";
import {
    PIN_GROUP_SIZES,
    PIN_MODES,
    PIN_SEPARATORS,
    formatPinsJson,
    generatePins,
    type PinGroupSize,
} from "@/lib/pin-generator";
import {
    SECRET_KEY_FORMATS,
    SECRET_KEY_SEPARATORS,
    formatSecretKeysJson,
    generateSecretKeys,
} from "@/lib/secret-key-generator";
import { URL_SCHEME_MODES, formatParsedUrlJson, parseUrl } from "@/lib/url-parser";
import { WIFI_ENCRYPTION_TYPES, generateWifiQrCode } from "@/lib/wifi-qr";
import { findXmlError, formatXml } from "@/lib/xml";

export const MCP_PROTOCOL_VERSION = "2025-06-18";
export const SUPPORTED_PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
export const SERVER_INFO = { name: "web-utils", title: "Web Utils", version: "1.0.0" };

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
type Args = Record<string, unknown>;

interface ToolDef {
    name: string;
    title: string;
    description: string;
    inputSchema: { type: "object"; properties: Record<string, Json>; required?: string[] };
    run: (args: Args) => Promise<string> | string;
}

class ToolInputError extends Error {}

function str(args: Args, key: string, { optional = false } = {}): string {
    const v = args[key];
    if (v === undefined && optional) return "";
    if (typeof v !== "string") throw new ToolInputError(`"${key}" must be a string.`);
    return v;
}

function bool(args: Args, key: string, fallback: boolean): boolean {
    const v = args[key];
    if (v === undefined) return fallback;
    if (typeof v !== "boolean") throw new ToolInputError(`"${key}" must be a boolean.`);
    return v;
}

function oneOf<T extends string>(args: Args, key: string, allowed: readonly T[], fallback: T): T {
    const v = args[key] ?? fallback;
    if (!allowed.includes(v as T)) throw new ToolInputError(`"${key}" must be one of: ${allowed.join(", ")}.`);
    return v as T;
}

const utf8ToBase64 = (text: string) => {
    let binary = "";
    for (const b of new TextEncoder().encode(text)) binary += String.fromCharCode(b);
    return btoa(binary);
};

const base64ToUtf8 = (b64: string) => {
    const clean = b64.trim().replace(/-/g, "+").replace(/_/g, "/");
    const padded = clean + "=".repeat((4 - (clean.length % 4)) % 4);
    let binary: string;
    try {
        binary = atob(padded);
    } catch {
        throw new ToolInputError("The input is not valid base64.");
    }
    return new TextDecoder("utf-8", { fatal: false }).decode(Uint8Array.from(binary, (c) => c.charCodeAt(0)));
};

function words(text: string): string[] {
    return text
        .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
        .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
        .split(/[^A-Za-z0-9]+/)
        .filter(Boolean);
}

const CASES = ["upper", "lower", "title", "sentence", "camel", "pascal", "snake", "kebab", "constant"] as const;

export function changeCase(text: string, to: (typeof CASES)[number]): string {
    const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    const w = words(text);
    switch (to) {
        case "upper":
            return text.toUpperCase();
        case "lower":
            return text.toLowerCase();
        case "title":
            return text.replace(/\S+/g, cap);
        case "sentence":
            return text.toLowerCase().replace(/(^\s*|[.!?]\s+)([a-z])/g, (_, p, c) => p + c.toUpperCase());
        case "camel":
            return w.map((x, i) => (i === 0 ? x.toLowerCase() : cap(x))).join("");
        case "pascal":
            return w.map(cap).join("");
        case "snake":
            return w.map((x) => x.toLowerCase()).join("_");
        case "kebab":
            return w.map((x) => x.toLowerCase()).join("-");
        case "constant":
            return w.map((x) => x.toUpperCase()).join("_");
    }
}

export const TOOLS: ToolDef[] = [
    {
        name: "base64_encode",
        title: "Base64 encode",
        description: "Encode UTF-8 text as base64 (standard alphabet, padded).",
        inputSchema: { type: "object", properties: { text: { type: "string" } }, required: ["text"] },
        run: (a) => utf8ToBase64(str(a, "text")),
    },
    {
        name: "base64_decode",
        title: "Base64 decode",
        description: "Decode base64 or base64url to UTF-8 text.",
        inputSchema: { type: "object", properties: { base64: { type: "string" } }, required: ["base64"] },
        run: (a) => base64ToUtf8(str(a, "base64")),
    },
    {
        name: "hash_text",
        title: "Hash text",
        description: "Hash UTF-8 text with SHA-1, SHA-256, SHA-384 or SHA-512 and return lowercase hex.",
        inputSchema: {
            type: "object",
            properties: { text: { type: "string" }, algorithm: { type: "string", enum: ["SHA-1", "SHA-256", "SHA-384", "SHA-512"], default: "SHA-256" } },
            required: ["text"],
        },
        run: async (a) => {
            const algorithm = oneOf(a, "algorithm", ["SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const, "SHA-256");
            const digest = await crypto.subtle.digest(algorithm, new TextEncoder().encode(str(a, "text")));
            return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
        },
    },
    {
        name: "generate_uuid",
        title: "Generate UUIDs",
        description: "Generate random version 4 UUIDs, one per line.",
        inputSchema: { type: "object", properties: { count: { type: "integer", minimum: 1, maximum: 100, default: 1 } } },
        run: (a) => {
            const count = a.count === undefined ? 1 : Number(a.count);
            if (!Number.isInteger(count) || count < 1 || count > 100) throw new ToolInputError('"count" must be an integer from 1 to 100.');
            return Array.from({ length: count }, () => crypto.randomUUID()).join("\n");
        },
    },
    {
        name: "format_json",
        title: "Format JSON",
        description:
            "Validate and pretty-print JSON (2-space indent). Invalid JSON is reported as an error unless repair is true, which fixes common mistakes (missing quotes, trailing commas, concatenated documents) first.",
        inputSchema: {
            type: "object",
            properties: { json: { type: "string" }, repair: { type: "boolean", default: false } },
            required: ["json"],
        },
        run: (a) => {
            const json = str(a, "json");
            try {
                return JSON.stringify(JSON.parse(json), null, 2);
            } catch (e) {
                if (a.repair !== true) throw new ToolInputError(`Invalid JSON: ${(e as Error).message}. Pass "repair": true to attempt a fix.`);
            }
            try {
                return parseMultipleJson(json).map((doc) => JSON.stringify(doc, null, 2)).join("\n\n");
            } catch {
                throw new ToolInputError("Invalid JSON, and it could not be repaired.");
            }
        },
    },
    {
        name: "format_xml",
        title: "Format XML",
        description: "Validate and pretty-print XML.",
        inputSchema: { type: "object", properties: { xml: { type: "string" } }, required: ["xml"] },
        run: (a) => {
            const xml = str(a, "xml");
            const error = findXmlError(xml);
            if (error) throw new ToolInputError(`Invalid XML: ${error}`);
            return formatXml(xml);
        },
    },
    {
        name: "convert_data",
        title: "Convert data formats",
        description: "Convert between JSON and YAML, or between CSV (with a header row) and a JSON array of objects.",
        inputSchema: {
            type: "object",
            properties: { input: { type: "string" }, conversion: { type: "string", enum: ["json-to-yaml", "yaml-to-json", "csv-to-json", "json-to-csv"] } },
            required: ["input", "conversion"],
        },
        run: (a) => {
            const conversion = oneOf(a, "conversion", ["json-to-yaml", "yaml-to-json", "csv-to-json", "json-to-csv"] as const, "json-to-yaml");
            const fn = { "json-to-yaml": jsonToYaml, "yaml-to-json": yamlToJson, "csv-to-json": csvToJson, "json-to-csv": jsonToCsv }[conversion];
            try {
                return fn(str(a, "input"));
            } catch (e) {
                throw new ToolInputError(`Couldn't convert: ${(e as Error).message}`);
            }
        },
    },
    {
        name: "url_encode",
        title: "URL encode / decode",
        description: "Percent-encode text for a URL component, or decode it.",
        inputSchema: {
            type: "object",
            properties: { text: { type: "string" }, mode: { type: "string", enum: ["encode", "decode"], default: "encode" } },
            required: ["text"],
        },
        run: (a) => {
            const text = str(a, "text");
            if (oneOf(a, "mode", ["encode", "decode"] as const, "encode") === "encode") return encodeURIComponent(text);
            try {
                return decodeURIComponent(text.replace(/\+/g, " "));
            } catch {
                throw new ToolInputError("The input contains an invalid percent-escape.");
            }
        },
    },
    {
        name: "convert_timestamp",
        title: "Convert Unix timestamps",
        description: "Convert a Unix timestamp (seconds or milliseconds, detected automatically) to ISO 8601 UTC, or an ISO date string to Unix seconds and milliseconds.",
        inputSchema: { type: "object", properties: { value: { type: "string", description: "e.g. 1700000000, 1700000000000 or 2024-01-31T12:00:00Z" } }, required: ["value"] },
        run: (a) => {
            const value = str(a, "value").trim();
            if (/^-?\d+(\.\d+)?$/.test(value)) {
                const n = Number(value);
                // 1e11 seconds is the year 5138; anything that large is milliseconds.
                const isMs = Math.abs(n) >= 1e11;
                const ms = isMs ? n : n * 1000;
                const date = new Date(ms);
                if (Number.isNaN(date.getTime())) throw new ToolInputError("That timestamp is out of range.");
                return JSON.stringify({ iso: date.toISOString(), unit: isMs ? "milliseconds" : "seconds", unixSeconds: Math.floor(ms / 1000), unixMilliseconds: ms }, null, 2);
            }
            const date = new Date(value);
            if (Number.isNaN(date.getTime())) throw new ToolInputError(`"${value}" is not a timestamp or a date the parser understands.`);
            return JSON.stringify({ iso: date.toISOString(), unixSeconds: Math.floor(date.getTime() / 1000), unixMilliseconds: date.getTime() }, null, 2);
        },
    },
    {
        name: "change_case",
        title: "Change text case",
        description: "Convert text to upper, lower, title, sentence, camelCase, PascalCase, snake_case, kebab-case or CONSTANT_CASE.",
        inputSchema: { type: "object", properties: { text: { type: "string" }, to: { type: "string", enum: [...CASES] } }, required: ["text", "to"] },
        run: (a) => changeCase(str(a, "text"), oneOf(a, "to", CASES, "lower")),
    },
    {
        name: "count_text",
        title: "Count words and characters",
        description: "Count characters, characters without spaces, words, lines, sentences and paragraphs, with an estimated reading time.",
        inputSchema: { type: "object", properties: { text: { type: "string" } }, required: ["text"] },
        run: (a) => {
            const text = str(a, "text");
            const wordCount = (text.match(/\S+/g) ?? []).length;
            return JSON.stringify(
                {
                    characters: [...text].length,
                    charactersNoSpaces: [...text.replace(/\s/g, "")].length,
                    words: wordCount,
                    lines: text === "" ? 0 : text.split(/\r?\n/).length,
                    sentences: (text.match(/[^.!?]+[.!?]+/g) ?? []).length,
                    paragraphs: text.split(/\n\s*\n/).filter((p) => p.trim()).length,
                    readingTimeMinutes: Math.max(wordCount ? 1 : 0, Math.round(wordCount / 238)),
                },
                null,
                2,
            );
        },
    },
    {
        name: "extract_emails",
        title: "Extract email addresses",
        description: "Extract email addresses from text. Duplicates are removed case-insensitively by default; results can be lowercased and sorted.",
        inputSchema: {
            type: "object",
            properties: {
                text: { type: "string" },
                unique: { type: "boolean", default: true },
                lowercase: { type: "boolean", default: false },
                sort: { type: "string", enum: ["original", "alphabetical", "domain"], default: "original" },
            },
            required: ["text"],
        },
        run: (a) =>
            extractEmailsFromText(str(a, "text"), {
                unique: a.unique !== false,
                lowercase: a.lowercase === true,
                sort: oneOf(a, "sort", ["original", "alphabetical", "domain"] as const, "original"),
                separator: "newline",
            }).text,
    },
    {
        name: "to_cursive",
        title: "Convert text to cursive",
        description: "Convert plain text into Unicode cursive and calligraphic script characters (Script, Bold Script, Italic Serif, Bold Italic, Fraktur, Bold Fraktur).",
        inputSchema: {
            type: "object",
            properties: {
                text: { type: "string" },
                style: { type: "string", enum: [...CURSIVE_STYLE_IDS], default: "script" },
                digits: { type: "string", enum: [...CURSIVE_DIGIT_MODES], default: "keep" },
                caseMode: { type: "string", enum: [...CURSIVE_CASE_MODES], default: "preserve" },
            },
            required: ["text"],
        },
        run: (a) =>
            generateCursiveText(str(a, "text"), {
                style: oneOf(a, "style", CURSIVE_STYLE_IDS, "script"),
                digits: oneOf(a, "digits", CURSIVE_DIGIT_MODES, "keep"),
                caseMode: oneOf(a, "caseMode", CURSIVE_CASE_MODES, "preserve"),
            }).text,
    },
    {
        name: "clean_email_list",
        title: "Clean an email list",
        description: "Extract, normalize, and deduplicate email addresses from text.",
        inputSchema: {
            type: "object",
            properties: {
                text: { type: "string" },
                lowercase: { type: "boolean" },
                removeDuplicates: { type: "boolean" },
                removeRoleAddresses: { type: "boolean" },
                sort: { type: "boolean" },
            },
            required: ["text"],
        },
        run: (a) => {
            const result = cleanEmailList(str(a, "text"), {
                lowercase: bool(a, "lowercase", true),
                removeDuplicates: bool(a, "removeDuplicates", true),
                removeRoleAddresses: bool(a, "removeRoleAddresses", false),
                sort: bool(a, "sort", false),
            });
            return JSON.stringify(result, null, 2);
        },
    },
    {
        name: "generate_gitignore",
        title: "Generate a .gitignore file",
        description: "Build a .gitignore file from language, framework, editor, and OS templates plus optional custom rules.",
        inputSchema: {
            type: "object",
            properties: {
                templates: { type: "array", items: { type: "string" } },
                customPatterns: { type: "string" },
                includeComments: { type: "boolean", default: true },
                deduplicate: { type: "boolean", default: true },
                sortPatterns: { type: "boolean", default: false },
            },
            required: ["templates"],
        },
        run: (a) => {
            const raw = a.templates;
            if (!Array.isArray(raw) || raw.some((item) => typeof item !== "string")) {
                throw new ToolInputError('"templates" must be an array of template names.');
            }
            return generateGitignore({
                templates: raw,
                customPatterns: str(a, "customPatterns", { optional: true }),
                includeComments: bool(a, "includeComments", true),
                deduplicate: bool(a, "deduplicate", true),
                sortPatterns: bool(a, "sortPatterns", false),
            }).content;
        },
    },
    {
        name: "encode_html_entities",
        title: "Encode HTML entities",
        description: "Encode HTML special characters and Unicode symbols as named, decimal, or hex HTML entities.",
        inputSchema: {
            type: "object",
            properties: {
                text: { type: "string" },
                format: { type: "string", enum: [...HTML_ENTITY_FORMATS], default: "named" },
                scope: { type: "string", enum: [...HTML_ENTITY_SCOPES], default: "non-ascii" },
                encodeQuotes: { type: "boolean", default: true },
                preserveExistingEntities: { type: "boolean", default: false },
            },
            required: ["text"],
        },
        run: (a) =>
            encodeHtmlEntities(str(a, "text"), {
                format: oneOf(a, "format", HTML_ENTITY_FORMATS, "named"),
                scope: oneOf(a, "scope", HTML_ENTITY_SCOPES, "non-ascii"),
                encodeQuotes: bool(a, "encodeQuotes", true),
                preserveExistingEntities: bool(a, "preserveExistingEntities", false),
            }).text,
    },
    {
        name: "lookup_ascii",
        title: "Look up ASCII characters",
        description: "Look up an ASCII character, code (decimal, hex, binary, octal), or mnemonic (LF, NUL, ESC), or list ASCII entries by category.",
        inputSchema: {
            type: "object",
            properties: {
                query: { type: "string" },
                category: { type: "string", enum: [...ASCII_CATEGORIES], default: "all" },
            },
        },
        run: (a) =>
            runAsciiTableTool(str(a, "query", { optional: true }), {
                category: oneOf(a, "category", ASCII_CATEGORIES, "all"),
            }),
    },
    {
        name: "parse_url",
        title: "Parse a URL",
        description: "Parse a URL into scheme, origin, host, hostname, port, path segments, query parameters, and hash fragment.",
        inputSchema: {
            type: "object",
            properties: {
                url: { type: "string" },
                defaultScheme: { type: "string", enum: [...URL_SCHEME_MODES], default: "https" },
                sortParams: { type: "boolean", default: false },
            },
            required: ["url"],
        },
        run: (a) =>
            formatParsedUrlJson(
                parseUrl(str(a, "url"), {
                    defaultScheme: oneOf(a, "defaultScheme", URL_SCHEME_MODES, "https"),
                    sortParams: bool(a, "sortParams", false),
                }),
            ),
    },
    {
        name: "decode_jwt",
        title: "Decode a JWT",
        description: "Decode a JSON Web Token's header and payload and report its expiry. Does NOT verify the signature.",
        inputSchema: { type: "object", properties: { token: { type: "string" } }, required: ["token"] },
        run: (a) => {
            const parts = str(a, "token").trim().split(".");
            if (parts.length !== 3) throw new ToolInputError("A JWT has three dot-separated parts.");
            const part = (s: string, name: string) => {
                try {
                    return JSON.parse(base64ToUtf8(s));
                } catch {
                    throw new ToolInputError(`The ${name} is not base64url-encoded JSON.`);
                }
            };
            const header = part(parts[0], "header");
            const payload = part(parts[1], "payload");
            const exp = typeof payload?.exp === "number" ? new Date(payload.exp * 1000) : null;
            return JSON.stringify(
                { header, payload, expiresAt: exp?.toISOString() ?? null, expired: exp ? exp.getTime() < Date.now() : null, signatureVerified: false },
                null,
                2,
            );
        },
    },
    {
        name: "generate_barcode",
        title: "Generate a barcode SVG",
        description: "Generate a standard 1D barcode (Code 128, EAN-13, EAN-8, UPC-A, Code 39, ITF-14) as crisp vector SVG with check digit calculation and validation.",
        inputSchema: {
            type: "object",
            properties: {
                value: { type: "string" },
                format: { type: "string", enum: [...BARCODE_FORMATS], default: "code128" },
                showText: { type: "boolean", default: true },
                includeChecksum: { type: "boolean", default: false },
            },
            required: ["value"],
        },
        run: (a) => {
            try {
                const barcode = generateBarcode({
                    value: str(a, "value"),
                    format: oneOf(a, "format", BARCODE_FORMATS, "code128"),
                    showText: bool(a, "showText", true),
                    includeChecksum: bool(a, "includeChecksum", false),
                });
                return JSON.stringify(
                    {
                        format: barcode.options.format,
                        normalizedValue: barcode.normalizedValue,
                        checkDigit: barcode.checkDigit,
                        totalModules: barcode.totalModules,
                        svgWidth: barcode.svgWidth,
                        svgHeight: barcode.svgHeight,
                        svg: barcode.svg,
                    },
                    null,
                    2,
                );
            } catch (e) {
                throw new ToolInputError(e instanceof Error ? e.message : "Invalid barcode input.");
            }
        },
    },
    {
        name: "generate_secret_key",
        title: "Generate secret keys",
        description: "Generate cryptographically random secret keys using Web Crypto in hex, Base64, Base64URL, Base32, Base62, unambiguous alphanumeric, or UUID v4 formats.",
        inputSchema: {
            type: "object",
            properties: {
                format: { type: "string", enum: [...SECRET_KEY_FORMATS], default: "hex" },
                byteLength: { type: "integer", minimum: 8, maximum: 512, default: 32 },
                count: { type: "integer", minimum: 1, maximum: 50, default: 1 },
                prefix: { type: "string", default: "" },
                separator: { type: "string", enum: [...SECRET_KEY_SEPARATORS], default: "none" },
                groupSize: { type: "integer", minimum: 4, maximum: 16, default: 4 },
            },
        },
        run: (a) => {
            const num = (key: string): number | undefined => {
                const v = a[key];
                if (v === undefined) return undefined;
                if (typeof v !== "number") throw new ToolInputError(`"${key}" must be a number.`);
                return v;
            };
            try {
                return formatSecretKeysJson(
                    generateSecretKeys({
                        format: oneOf(a, "format", SECRET_KEY_FORMATS, "hex"),
                        byteLength: num("byteLength"),
                        count: num("count"),
                        prefix: str(a, "prefix", { optional: true }),
                        separator: oneOf(a, "separator", SECRET_KEY_SEPARATORS, "none"),
                        groupSize: num("groupSize"),
                    }),
                );
            } catch (e) {
                throw new ToolInputError(e instanceof Error ? e.message : "Invalid secret key options.");
            }
        },
    },
    {
        name: "generate_wifi_qr",
        title: "Generate a Wi-Fi QR code",
        description: "Generate a standard WIFI: QR code payload and vector SVG for joining a WPA/WPA2/WPA3, WEP, or open wireless network.",
        inputSchema: {
            type: "object",
            properties: {
                ssid: { type: "string" },
                password: { type: "string", default: "" },
                encryption: { type: "string", enum: [...WIFI_ENCRYPTION_TYPES], default: "WPA" },
                hidden: { type: "boolean", default: false },
            },
            required: ["ssid"],
        },
        run: (a) => {
            try {
                const res = generateWifiQrCode({
                    ssid: str(a, "ssid"),
                    password: str(a, "password", { optional: true }),
                    encryption: oneOf(a, "encryption", WIFI_ENCRYPTION_TYPES, "WPA"),
                    hidden: bool(a, "hidden", false),
                });
                return JSON.stringify(
                    {
                        ssid: res.options.ssid,
                        encryption: res.options.encryption,
                        hidden: res.options.hidden,
                        payload: res.payload,
                        moduleCount: res.moduleCount,
                        svg: res.svg,
                    },
                    null,
                    2,
                );
            } catch (e) {
                throw new ToolInputError(e instanceof Error ? e.message : "Invalid Wi-Fi QR options.");
            }
        },
    },
    {
        name: "generate_passphrase",
        title: "Generate Diceware passphrases",
        description: "Generate cryptographically random multi-word Diceware passphrases from a 512-word list using Web Crypto, with configurable word count, separator, casing, numbers, and symbols.",
        inputSchema: {
            type: "object",
            properties: {
                wordCount: { type: "integer", minimum: 3, maximum: 15, default: 5 },
                separator: { type: "string", enum: [...PASSPHRASE_SEPARATORS], default: "-" },
                caseMode: { type: "string", enum: [...PASSPHRASE_CASE_MODES], default: "title" },
                uniqueWords: { type: "boolean", default: false },
                includeNumber: { type: "boolean", default: false },
                includeSymbol: { type: "boolean", default: false },
                count: { type: "integer", minimum: 1, maximum: 50, default: 1 },
            },
        },
        run: (a) => {
            const num = (key: string): number | undefined => {
                const v = a[key];
                if (v === undefined) return undefined;
                if (typeof v !== "number") throw new ToolInputError(`"${key}" must be a number.`);
                return v;
            };
            try {
                return formatPassphrasesJson(
                    generatePassphrases({
                        wordCount: num("wordCount"),
                        separator: oneOf(a, "separator", PASSPHRASE_SEPARATORS, "-"),
                        caseMode: oneOf(a, "caseMode", PASSPHRASE_CASE_MODES, "title"),
                        uniqueWords: bool(a, "uniqueWords", false),
                        includeNumber: bool(a, "includeNumber", false),
                        includeSymbol: bool(a, "includeSymbol", false),
                        count: num("count"),
                    }),
                );
            } catch (e) {
                throw new ToolInputError(e instanceof Error ? e.message : "Invalid passphrase options.");
            }
        },
    },
    {
        name: "generate_password",
        title: "Generate passwords or passphrases",
        description: "Generate cryptographically random passwords (custom length, character sets, ambiguous exclusion) or Diceware passphrases using Web Crypto.",
        inputSchema: {
            type: "object",
            properties: {
                mode: { type: "string", enum: [...PASSWORD_GENERATOR_MODES], default: "random" },
                length: { type: "integer", minimum: 4, maximum: 128, default: 16 },
                wordCount: { type: "integer", minimum: 3, maximum: 12, default: 5 },
                uppercase: { type: "boolean", default: true },
                lowercase: { type: "boolean", default: true },
                numbers: { type: "boolean", default: true },
                symbols: { type: "boolean", default: true },
                excludeAmbiguous: { type: "boolean", default: false },
                count: { type: "integer", minimum: 1, maximum: 50, default: 1 },
            },
        },
        run: (a) => {
            const num = (key: string): number | undefined => {
                const v = a[key];
                if (v === undefined) return undefined;
                if (typeof v !== "number") throw new ToolInputError(`"${key}" must be a number.`);
                return v;
            };
            try {
                return formatPasswordsJson(
                    generatePasswords({
                        mode: oneOf(a, "mode", PASSWORD_GENERATOR_MODES, "random"),
                        length: num("length"),
                        wordCount: num("wordCount"),
                        uppercase: bool(a, "uppercase", true),
                        lowercase: bool(a, "lowercase", true),
                        numbers: bool(a, "numbers", true),
                        symbols: bool(a, "symbols", true),
                        excludeAmbiguous: bool(a, "excludeAmbiguous", false),
                        count: num("count"),
                    }),
                );
            } catch (e) {
                throw new ToolInputError(e instanceof Error ? e.message : "Invalid password options.");
            }
        },
    },
    {
        name: "generate_pin",
        title: "Generate numeric or alphanumeric PINs",
        description: "Generate cryptographically random numeric, non-zero, hexadecimal, or alphanumeric PIN codes via Web Crypto with configurable length, grouping separators, uniqueness, and weak-pattern filtering.",
        inputSchema: {
            type: "object",
            properties: {
                mode: { type: "string", enum: [...PIN_MODES], default: "numeric" },
                length: { type: "integer", minimum: 3, maximum: 32, default: 6 },
                groupSize: { type: "integer", enum: [...PIN_GROUP_SIZES], default: 0 },
                separator: { type: "string", enum: [...PIN_SEPARATORS], default: "none" },
                uniqueCharacters: { type: "boolean", default: false },
                avoidSequential: { type: "boolean", default: false },
                excludeAmbiguous: { type: "boolean", default: false },
                count: { type: "integer", minimum: 1, maximum: 100, default: 1 },
            },
        },
        run: (a) => {
            const num = (key: string): number | undefined => {
                const v = a[key];
                if (v === undefined) return undefined;
                if (typeof v !== "number") throw new ToolInputError(`"${key}" must be a number.`);
                return v;
            };
            const groupSizeVal = num("groupSize");
            try {
                return formatPinsJson(
                    generatePins({
                        mode: oneOf(a, "mode", PIN_MODES, "numeric"),
                        length: num("length"),
                        groupSize: groupSizeVal as PinGroupSize | undefined,
                        separator: oneOf(a, "separator", PIN_SEPARATORS, "none"),
                        uniqueCharacters: bool(a, "uniqueCharacters", false),
                        avoidSequential: bool(a, "avoidSequential", false),
                        excludeAmbiguous: bool(a, "excludeAmbiguous", false),
                        count: num("count"),
                    }),
                );
            } catch (e) {
                throw new ToolInputError(e instanceof Error ? e.message : "Invalid PIN options.");
            }
        },
    },
];

// ---------------------------------------------------------------- JSON-RPC

interface RpcRequest {
    jsonrpc: "2.0";
    id?: string | number | null;
    method: string;
    params?: Record<string, unknown>;
}

export type RpcResponse =
    | { jsonrpc: "2.0"; id: string | number | null; result: unknown }
    | { jsonrpc: "2.0"; id: string | number | null; error: { code: number; message: string } };

const rpcError = (id: RpcRequest["id"], code: number, message: string): RpcResponse => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

export const SERVER_INSTRUCTIONS =
    "Web Utils developer utilities: base64, hashing, UUIDs, secret key generation, JSON/XML formatting, ASCII table lookup, .gitignore generation, HTML entity encoding, URL parsing and encoding, JSON/YAML/CSV conversion, Unix timestamps, text case and counts, cursive text conversion, email extraction, and JWT decoding. Inputs are processed and discarded; nothing is stored.";

/** Handles one JSON-RPC message. Returns null for notifications (no reply). */
export async function handleMcpMessage(message: unknown): Promise<RpcResponse | null> {
    const req = message as Partial<RpcRequest>;
    if (!req || typeof req !== "object" || req.jsonrpc !== "2.0" || typeof req.method !== "string") {
        return rpcError((req as RpcRequest | undefined)?.id ?? null, -32600, "Invalid JSON-RPC request.");
    }
    const isNotification = req.id === undefined;
    if (isNotification) return null;
    const id = req.id ?? null;

    switch (req.method) {
        case "initialize": {
            const requested = String(req.params?.protocolVersion ?? "");
            return {
                jsonrpc: "2.0",
                id,
                result: {
                    protocolVersion: SUPPORTED_PROTOCOL_VERSIONS.includes(requested) ? requested : MCP_PROTOCOL_VERSION,
                    capabilities: { tools: { listChanged: false } },
                    serverInfo: SERVER_INFO,
                    instructions: SERVER_INSTRUCTIONS,
                },
            };
        }
        case "ping":
            return { jsonrpc: "2.0", id, result: {} };
        case "tools/list":
            return {
                jsonrpc: "2.0",
                id,
                result: { tools: TOOLS.map(({ name, title, description, inputSchema }) => ({ name, title, description, inputSchema, annotations: { readOnlyHint: true, openWorldHint: false } })) },
            };
        case "tools/call": {
            const name = req.params?.name;
            const tool = TOOLS.find((t) => t.name === name);
            if (!tool) return rpcError(id, -32602, `Unknown tool "${String(name)}".`);
            const args = (req.params?.arguments ?? {}) as Args;
            if (typeof args !== "object" || Array.isArray(args)) return rpcError(id, -32602, '"arguments" must be an object.');
            try {
                const text = await tool.run(args);
                return { jsonrpc: "2.0", id, result: { content: [{ type: "text", text }], isError: false } };
            } catch (e) {
                // Bad input is reported to the model as a tool error it can fix.
                const message = e instanceof ToolInputError ? e.message : `The tool failed: ${(e as Error).message}`;
                return { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: message }], isError: true } };
            }
        }
        default:
            return rpcError(id, -32601, `Method "${req.method}" is not supported.`);
    }
}
