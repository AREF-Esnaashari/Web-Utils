/**
 * DOM-free encoders, decoders and code helpers for the developer text tools.
 * Every function takes the input text plus option values and returns text;
 * invalid input throws an Error that says what to fix.
 */
import type { StatRow } from "@/lib/text-stats";

type Opts = Record<string, string>;

const on = (opts: Opts, key: string) => opts[key] === "true";
const lines = (text: string) => text.split(/\r?\n/);
const utf8 = new TextEncoder();

function decodeUtf8(bytes: Uint8Array): string {
    try {
        return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch {
        throw new Error("Those bytes are not valid UTF-8 text.");
    }
}

// ---------------------------------------------------------------- URLs

export function urlDecode(text: string, opts: Opts): string {
    const input = on(opts, "plus") ? text.replace(/\+/g, " ") : text;
    try {
        return decodeURIComponent(input);
    } catch {
        throw new Error("The text has a broken percent escape (a % that is not followed by two hex digits forming valid UTF-8).");
    }
}

const TRACKING = [
    /^utm_/i, /^fbclid$/i, /^gclid$/i, /^gclsrc$/i, /^dclid$/i, /^gbraid$/i, /^wbraid$/i, /^msclkid$/i, /^mc_(cid|eid)$/i,
    /^igshid$/i, /^yclid$/i, /^twclid$/i, /^ttclid$/i, /^li_fat_id$/i, /^_hs(enc|mi)$/i, /^mkt_tok$/i, /^vero_(id|conv)$/i,
    /^oly_(anon|enc)_id$/i, /^rb_clickid$/i, /^s_cid$/i, /^ref_?src$/i, /^_ga$/i, /^_gl$/i, /^spm$/i,
];

function cleanUrls(text: string, test: (key: string) => boolean): string {
    return lines(text)
        .map((line) =>
            line.replace(/https?:\/\/[^\s<>"']+/gi, (raw) => {
                let url: URL;
                try {
                    url = new URL(raw);
                } catch {
                    return raw;
                }
                for (const key of [...url.searchParams.keys()]) if (test(key)) url.searchParams.delete(key);
                url.hash = url.hash.replace(/[#&]?(utm_[^&]*|xtor=[^&]*)/gi, "");
                let out = url.toString();
                if (!url.search) out = out.replace("?", "");
                if (url.hash === "#") out = out.replace(/#$/, "");
                return out;
            }),
        )
        .join("\n");
}

export function removeUtm(text: string): string {
    return cleanUrls(text, (key) => /^utm_/i.test(key));
}

export function cleanTrackingLinks(text: string): string {
    return cleanUrls(text, (key) => TRACKING.some((re) => re.test(key)));
}

export function parseQueryString(text: string): string {
    let query = text.trim();
    if (!query) return "";
    try {
        if (/^[a-z][a-z0-9+.-]*:\/\//i.test(query)) query = new URL(query).search;
    } catch {
        throw new Error("That URL could not be parsed.");
    }
    query = query.replace(/^[?#]/, "");
    const result: Record<string, string | string[]> = {};
    for (const [key, value] of new URLSearchParams(query)) {
        const prev = result[key];
        result[key] = prev === undefined ? value : Array.isArray(prev) ? [...prev, value] : [prev, value];
    }
    return JSON.stringify(result, null, 2);
}

export function buildQueryString(text: string, opts: Opts): string {
    const params = new URLSearchParams();
    const trimmed = text.trim();
    if (!trimmed) return "";
    if (trimmed.startsWith("{")) {
        let data: unknown;
        try {
            data = JSON.parse(trimmed);
        } catch {
            throw new Error("The JSON object is not valid.");
        }
        if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Enter a JSON object of keys and values.");
        for (const [key, value] of Object.entries(data)) {
            for (const v of Array.isArray(value) ? value : [value]) params.append(key, v === null ? "" : String(v));
        }
    } else {
        for (const line of lines(trimmed)) {
            if (!line.trim()) continue;
            const idx = line.search(/[=:]/);
            if (idx < 0) params.append(line.trim(), "");
            else params.append(line.slice(0, idx).trim(), line.slice(idx + 1).trim());
        }
    }
    let qs = params.toString();
    if (opts.spaces === "percent") qs = qs.replace(/\+/g, "%20");
    const base = (opts.base ?? "").trim();
    return base ? `${base}${base.includes("?") ? "&" : "?"}${qs}` : qs;
}

// ---------------------------------------------------------------- Byte encodings

function encodeBytes(text: string, radix: number, width: number, sep: string): string {
    return Array.from(utf8.encode(text), (b) => b.toString(radix).padStart(width, "0")).join(sep);
}

const separator = (opts: Opts, fallback = " ") =>
    ({ space: " ", none: "", comma: ", ", newline: "\n" })[opts.separator ?? ""] ?? fallback;

export function textToBinary(text: string, opts: Opts): string {
    return encodeBytes(text, 2, 8, separator(opts));
}

export function textToOctal(text: string, opts: Opts): string {
    return encodeBytes(text, 8, 3, separator(opts));
}

export function textToHex(text: string, opts: Opts): string {
    const hex = encodeBytes(text, 16, 2, separator(opts));
    const prefixed = opts.prefix === "0x" ? hex.replace(/\b([0-9a-f]{2})\b/g, "0x$1") : opts.prefix === "\\x" ? hex.replace(/([0-9a-f]{2})/g, "\\x$1") : hex;
    return opts.case === "upper" ? prefixed.replace(/[a-f]/g, (c) => c.toUpperCase()).replace(/0X/g, "0x").replace(/\\X/g, "\\x") : prefixed;
}

export function textToAsciiCodes(text: string, opts: Opts): string {
    const radix = Number(opts.base || 10);
    if (![2, 8, 10, 16].includes(radix)) throw new Error("Choose base 2, 8, 10 or 16.");
    return Array.from(text, (ch) => ch.codePointAt(0)!.toString(radix).toUpperCase()).join(separator(opts));
}

export function hexToText(text: string): string {
    const cleaned = text.replace(/0x|\\x|%|[\s,:;-]/gi, "");
    if (!cleaned) return "";
    if (!/^[0-9a-f]*$/i.test(cleaned)) throw new Error("Hex input can only contain 0-9 and A-F (spaces, 0x and \\x prefixes are ignored).");
    if (cleaned.length % 2) throw new Error("Hex input needs an even number of digits (two per byte).");
    const bytes = new Uint8Array(cleaned.length / 2);
    for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(cleaned.slice(i * 2, i * 2 + 2), 16);
    return decodeUtf8(bytes);
}

export function base64Decode(text: string): string {
    let clean = text.replace(/\s/g, "").replace(/-/g, "+").replace(/_/g, "/");
    if (!clean) return "";
    if (/^data:[^,]*;base64,/i.test(clean)) clean = clean.slice(clean.indexOf(",") + 1);
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(clean) || clean.length % 4 === 1) throw new Error("That is not valid Base64.");
    clean = clean.padEnd(Math.ceil(clean.length / 4) * 4, "=");
    const binary = atob(clean);
    return decodeUtf8(Uint8Array.from(binary, (c) => c.charCodeAt(0)));
}

// ---------------------------------------------------------------- Base32 / Base58 / Ascii85

const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export function base32Encode(bytes: Uint8Array): string {
    let bits = 0;
    let value = 0;
    let out = "";
    for (const b of bytes) {
        value = (value << 8) | b;
        bits += 8;
        while (bits >= 5) {
            out += B32[(value >>> (bits - 5)) & 31];
            bits -= 5;
        }
    }
    if (bits > 0) out += B32[(value << (5 - bits)) & 31];
    return out.padEnd(Math.ceil(out.length / 8) * 8, "=");
}

export function base32Decode(text: string): Uint8Array {
    const clean = text.replace(/[\s=]/g, "").toUpperCase();
    const out: number[] = [];
    let bits = 0;
    let value = 0;
    for (const ch of clean) {
        const idx = B32.indexOf(ch);
        if (idx < 0) throw new Error(`"${ch}" is not a Base32 character (A-Z and 2-7).`);
        value = (value << 5) | idx;
        bits += 5;
        if (bits >= 8) {
            out.push((value >>> (bits - 8)) & 255);
            bits -= 8;
        }
    }
    return Uint8Array.from(out);
}

export function base32Codec(text: string, opts: Opts): string {
    return opts.mode === "decode" ? decodeUtf8(base32Decode(text)) : base32Encode(utf8.encode(text));
}

const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

export function base58Encode(bytes: Uint8Array): string {
    let zeros = 0;
    while (zeros < bytes.length && bytes[zeros] === 0) zeros++;
    let n = BigInt(0);
    for (const b of bytes) n = n * BigInt(256) + BigInt(b);
    let out = "";
    while (n > BigInt(0)) {
        out = B58[Number(n % BigInt(58))] + out;
        n /= BigInt(58);
    }
    return "1".repeat(zeros) + out;
}

export function base58Decode(text: string): Uint8Array {
    const clean = text.trim();
    let n = BigInt(0);
    for (const ch of clean) {
        const idx = B58.indexOf(ch);
        if (idx < 0) throw new Error(`"${ch}" is not a Base58 character.`);
        n = n * BigInt(58) + BigInt(idx);
    }
    const bytes: number[] = [];
    while (n > BigInt(0)) {
        bytes.unshift(Number(n % BigInt(256)));
        n /= BigInt(256);
    }
    let zeros = 0;
    while (clean[zeros] === "1") zeros++;
    return Uint8Array.from([...Array(zeros).fill(0), ...bytes]);
}

export function ascii85Encode(bytes: Uint8Array): string {
    let out = "";
    for (let i = 0; i < bytes.length; i += 4) {
        const chunk = [0, 1, 2, 3].map((k) => bytes[i + k] ?? 0);
        const pad = Math.max(0, i + 4 - bytes.length);
        let value = ((chunk[0] << 24) | (chunk[1] << 16) | (chunk[2] << 8) | chunk[3]) >>> 0;
        if (value === 0 && pad === 0) {
            out += "z";
            continue;
        }
        const digits: string[] = [];
        for (let k = 0; k < 5; k++) {
            digits.unshift(String.fromCharCode((value % 85) + 33));
            value = Math.floor(value / 85);
        }
        out += digits.slice(0, 5 - pad).join("");
    }
    return out;
}

export function ascii85Decode(text: string): Uint8Array {
    const clean = text.replace(/\s/g, "").replace(/^<~/, "").replace(/~>$/, "");
    const out: number[] = [];
    let group: number[] = [];
    const flush = (count: number) => {
        let value = 0;
        for (const d of group) value = value * 85 + d;
        if (value > 0xffffffff) throw new Error("That Ascii85 group is out of range.");
        const bytes = [(value >>> 24) & 255, (value >>> 16) & 255, (value >>> 8) & 255, value & 255];
        out.push(...bytes.slice(0, count));
    };
    for (const ch of clean) {
        if (ch === "z" && group.length === 0) {
            out.push(0, 0, 0, 0);
            continue;
        }
        const code = ch.charCodeAt(0) - 33;
        if (code < 0 || code > 84) throw new Error(`"${ch}" is not an Ascii85 character.`);
        group.push(code);
        if (group.length === 5) {
            flush(4);
            group = [];
        }
    }
    if (group.length === 1) throw new Error("Ascii85 input ends with a single stray character.");
    if (group.length) {
        const count = group.length - 1;
        while (group.length < 5) group.push(84);
        flush(count);
    }
    return Uint8Array.from(out);
}

export function base58Base85Codec(text: string, opts: Opts): string {
    const enc = opts.encoding === "ascii85" ? "ascii85" : "base58";
    if (opts.mode === "decode") return decodeUtf8(enc === "base58" ? base58Decode(text) : ascii85Decode(text));
    const bytes = utf8.encode(text);
    return enc === "base58" ? base58Encode(bytes) : ascii85Encode(bytes);
}

// ---------------------------------------------------------------- Unicode

export function unicodeEscape(text: string, opts: Opts): string {
    if (opts.mode === "unescape") {
        return text
            .replace(/\\u\{([0-9a-f]{1,6})\}/gi, (_, h: string) => String.fromCodePoint(parseInt(h, 16)))
            .replace(/\\u([0-9a-f]{4})/gi, (_, h: string) => String.fromCharCode(parseInt(h, 16)))
            .replace(/\\x([0-9a-f]{2})/gi, (_, h: string) => String.fromCharCode(parseInt(h, 16)))
            .replace(/&#x([0-9a-f]+);/gi, (_, h: string) => String.fromCodePoint(parseInt(h, 16)))
            .replace(/U\+([0-9a-f]{4,6})/gi, (_, h: string) => String.fromCodePoint(parseInt(h, 16)));
    }
    const style = opts.style || "js";
    const all = on(opts, "all");
    return Array.from(text, (ch) => {
        const cp = ch.codePointAt(0)!;
        if (!all && cp >= 0x20 && cp < 0x7f) return ch;
        const hex = cp.toString(16).toUpperCase();
        if (style === "es6") return `\\u{${hex}}`;
        if (style === "html") return `&#x${hex};`;
        if (style === "css") return `\\${hex} `;
        if (style === "python") return cp > 0xffff ? `\\U${hex.padStart(8, "0")}` : `\\u${hex.padStart(4, "0")}`;
        if (cp > 0xffff) return [...ch.split("")].map((u) => `\\u${u.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`).join("");
        return `\\u${hex.padStart(4, "0")}`;
    }).join("");
}

export function unicodeCodePoints(text: string, opts: Opts): string {
    const fmt = opts.format || "u+";
    return Array.from(text, (ch) => {
        const cp = ch.codePointAt(0)!;
        if (fmt === "decimal") return String(cp);
        const hex = cp.toString(16).toUpperCase().padStart(4, "0");
        return fmt === "hex" ? hex : `U+${hex}`;
    }).join(" ");
}

function category(ch: string): string {
    const tests: [RegExp, string][] = [
        [/\p{Lu}/u, "Uppercase letter"], [/\p{Ll}/u, "Lowercase letter"], [/\p{L}/u, "Letter"], [/\p{Nd}/u, "Digit"],
        [/\p{N}/u, "Number"], [/\p{M}/u, "Combining mark"], [/\p{Zs}/u, "Space"], [/\p{P}/u, "Punctuation"],
        [/\p{Sm}/u, "Math symbol"], [/\p{Sc}/u, "Currency symbol"], [/\p{Extended_Pictographic}/u, "Emoji / pictograph"],
        [/\p{S}/u, "Symbol"], [/\p{Cc}/u, "Control character"], [/\p{Cf}/u, "Format (invisible)"],
    ];
    return tests.find(([re]) => re.test(ch))?.[1] ?? "Other";
}

export function inspectCharacters(text: string): string {
    const chars = Array.from(text).slice(0, 500);
    return chars
        .map((ch) => {
            const cp = ch.codePointAt(0)!;
            const shown = /[\p{Cc}\p{Cf}\p{Zs}]/u.test(ch) ? "␣" : ch;
            const bytes = Array.from(utf8.encode(ch), (b) => b.toString(16).toUpperCase().padStart(2, "0")).join(" ");
            const units = ch.length > 1 ? ch.split("").map((u) => u.charCodeAt(0).toString(16).toUpperCase()).join(" ") : cp.toString(16).toUpperCase().padStart(4, "0");
            return `${shown}\tU+${cp.toString(16).toUpperCase().padStart(4, "0")}\tdec ${cp}\tUTF-8 ${bytes}\tUTF-16 ${units}\t&#${cp};\t${category(ch)}`;
        })
        .join("\n");
}

// ---------------------------------------------------------------- String escaping

export function escapeString(text: string, opts: Opts): string {
    const format = opts.format || "json";
    const unescape = opts.mode === "unescape";
    if (format === "json") {
        if (!unescape) return JSON.stringify(text).slice(1, -1);
        try {
            return JSON.parse(`"${text.replace(/^"|"$/g, "").replace(/\n/g, "\\n")}"`) as string;
        } catch {
            throw new Error("That is not a valid JSON string body. Check backslashes and quotes.");
        }
    }
    if (format === "javascript") {
        if (!unescape) return JSON.stringify(text).slice(1, -1).replace(/'/g, "\\'").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
        return text.replace(/\\(u\{[0-9a-f]+\}|u[0-9a-f]{4}|x[0-9a-f]{2}|[\s\S])/gi, (_, e: string) => {
            if (e[0] === "u" && e[1] === "{") return String.fromCodePoint(parseInt(e.slice(2, -1), 16));
            if ((e[0] === "u" || e[0] === "x") && e.length > 1) return String.fromCharCode(parseInt(e.slice(1), 16));
            return ({ n: "\n", r: "\r", t: "\t", b: "\b", f: "\f", v: "\v", "0": "\0" } as Record<string, string>)[e] ?? e;
        });
    }
    if (format === "html") {
        if (unescape) return text.replace(/&(amp|lt|gt|quot|#39|apos);/g, (m) => ({ "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&apos;": "'" })[m]!);
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    if (format === "sql") return unescape ? text.replace(/''/g, "'") : text.replace(/'/g, "''");
    if (format === "csv") {
        if (unescape) return text.replace(/^"([\s\S]*)"$/, "$1").replace(/""/g, '"');
        return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
    }
    if (format === "url") return unescape ? urlDecode(text, {}) : encodeURIComponent(text);
    throw new Error("Choose a format.");
}

export function escapeRegex(text: string, opts: Opts): string {
    const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&");
    return on(opts, "perLine") ? lines(text).map(escape).join("\n") : escape(text);
}

// ---------------------------------------------------------------- Minifiers

/** Splits source into string literals (kept as-is) and code chunks. */
function mapOutsideStrings(src: string, quotes: string, fn: (code: string) => string): string {
    let out = "";
    let code = "";
    for (let i = 0; i < src.length; i++) {
        const ch = src[i];
        if (quotes.includes(ch)) {
            out += fn(code);
            code = "";
            let j = i + 1;
            while (j < src.length && src[j] !== ch) {
                if (src[j] === "\\" && ch !== "'") j++;
                else if (ch === "'" && src[j] === "'" && src[j + 1] === "'") j++;
                j++;
            }
            out += src.slice(i, j + 1);
            i = j;
        } else code += ch;
    }
    return out + fn(code);
}

export function minifyCss(text: string): string {
    const noComments = mapOutsideStrings(text, `"'`, (code) => code.replace(/\/\*[\s\S]*?\*\//g, ""));
    const minified = mapOutsideStrings(noComments, `"'`, (code) =>
        code
            .replace(/\s+/g, " ")
            .replace(/\s*([{};,>~])\s*/g, "$1")
            .replace(/:\s+/g, ":")
            .replace(/;}/g, "}")
            .replace(/(^|[^.\d\w])0(\.\d)/g, "$1$2")
            .replace(/([\s:,(])(-?)0(px|em|rem|pt|vh|vw)\b/g, "$1$20"),
    );
    return collapseDeclarationColons(minified).trim();
}

/** Drops the space in "color :red" but keeps "a :hover" (a selector), skipping string literals. */
function collapseDeclarationColons(css: string): string {
    let out = "";
    let quote = "";
    for (let i = 0; i < css.length; i++) {
        const ch = css[i];
        if (quote) {
            if (ch === "\\") {
                out += ch + (css[i + 1] ?? "");
                i++;
            }
            else {
                if (ch === quote) quote = "";
                out += ch;
            }
            continue;
        }
        if (ch === '"' || ch === "'") quote = ch;
        if (ch === " " && css[i + 1] === ":" && isDeclarationColon(css, i + 1)) continue;
        out += ch;
    }
    return out;
}

/** A colon starts a declaration value when ';' or '}' comes before the next '{' (strings skipped). */
function isDeclarationColon(css: string, index: number): boolean {
    for (let i = index + 1; i < css.length; i++) {
        const ch = css[i];
        if (ch === '"' || ch === "'") {
            const end = css.indexOf(ch, i + 1);
            if (end < 0) return true;
            i = end;
        } else if (ch === ";" || ch === "}") return true;
        else if (ch === "{") return false;
    }
    return true;
}

export function minifySql(text: string): string {
    const noComments = mapOutsideStrings(text, `'"\``, (code) => code.replace(/--[^\n]*/g, "").replace(/\/\*[\s\S]*?\*\//g, ""));
    return mapOutsideStrings(noComments, `'"\``, (code) => code.replace(/\s+/g, " ").replace(/\s*([(),;=])\s*/g, "$1")).trim();
}

export function minifyHtml(text: string, opts: Opts): string {
    const keep: string[] = [];
    let out = text.replace(/<(pre|textarea|script|style)\b[\s\S]*?<\/\1\s*>/gi, (m) => {
        keep.push(m);
        return `<wu-keep-${keep.length - 1}/>`;
    });
    if (opts.comments !== "false") out = out.replace(/<!--(?!\[if)[\s\S]*?-->/g, "");
    out = out.replace(/\s+/g, " ").replace(/>\s+</g, "><").replace(/\s+\/>/g, "/>").trim();
    return out.replace(/<wu-keep-(\d+)\/>/g, (_, i: string) => keep[Number(i)]);
}

// ---------------------------------------------------------------- JSON to TypeScript

export function jsonToTypescript(text: string, opts: Opts): string {
    let data: unknown;
    try {
        data = JSON.parse(text);
    } catch (error) {
        throw new Error(`Invalid JSON: ${(error as Error).message}`);
    }
    const rootName = (opts.name || "Root").replace(/[^A-Za-z0-9_$]/g, "") || "Root";
    const useType = opts.style === "type";
    const decls: string[] = [];
    const names = new Set<string>();
    const pascal = (key: string) => key.replace(/(^|[^A-Za-z0-9]+)([A-Za-z0-9])/g, (_, __, c: string) => c.toUpperCase()).replace(/^\d/, "_$&") || "Item";
    const unique = (base: string) => {
        let name = base;
        for (let i = 2; names.has(name); i++) name = `${base}${i}`;
        names.add(name);
        return name;
    };
    const typeOf = (value: unknown, hint: string): string => {
        if (value === null) return "null";
        if (Array.isArray(value)) {
            if (!value.length) return "unknown[]";
            const objects = value.filter((v) => v && typeof v === "object" && !Array.isArray(v)) as Record<string, unknown>[];
            const types = new Set<string>();
            if (objects.length) {
                const merged: Record<string, unknown> = {};
                const counts: Record<string, number> = {};
                for (const o of objects) for (const [k, v] of Object.entries(o)) {
                        merged[k] ??= v;
                        counts[k] = (counts[k] ?? 0) + 1;
                    }
                types.add(declare(merged, hint.replace(/s$/, ""), (k) => counts[k] < objects.length));
            }
            for (const v of value) if (!(v && typeof v === "object" && !Array.isArray(v))) types.add(typeOf(v, hint));
            const inner = [...types].join(" | ");
            return types.size > 1 ? `(${inner})[]` : `${inner}[]`;
        }
        if (typeof value === "object") return declare(value as Record<string, unknown>, hint, () => false);
        return typeof value;
    };
    const declare = (obj: Record<string, unknown>, hint: string, optional: (key: string) => boolean): string => {
        const name = unique(pascal(hint));
        const body = Object.entries(obj).map(([k, v]) => {
            const key = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
            return `    ${key}${optional(k) ? "?" : ""}: ${typeOf(v, k)};`;
        });
        decls.push(useType ? `export type ${name} = {\n${body.join("\n")}\n};` : `export interface ${name} {\n${body.join("\n")}\n}`);
        return name;
    };
    const root = typeOf(data, rootName);
    if (!decls.length || root !== rootName) decls.push(`export type ${rootName === root ? `${rootName}Value` : rootName} = ${root};`);
    return decls.join("\n\n");
}

// ---------------------------------------------------------------- Git branch names

export function gitBranchName(text: string, opts: Opts): string {
    const type = (opts.type ?? "feature").trim();
    const ticket = (opts.ticket ?? "").trim().replace(/[^A-Za-z0-9-]/g, "");
    const max = Number(opts.max || 60);
    return lines(text)
        .filter((l) => l.trim())
        .map((title) => {
            const slug = title
                .normalize("NFKD")
                .replace(/\p{M}/gu, "")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "");
            let name = [ticket, slug].filter(Boolean).join("-");
            const prefix = type && type !== "none" ? `${type}/` : "";
            if (prefix.length + name.length > max) name = name.slice(0, Math.max(1, max - prefix.length)).replace(/-+$/, "");
            if (!name) throw new Error("Enter a title with at least one letter or number.");
            return prefix + name;
        })
        .join("\n");
}

// ---------------------------------------------------------------- Semver

const SEMVER = /^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;

export function parseSemver(text: string): StatRow[] {
    const input = text.trim();
    if (!input) return [];
    const m = SEMVER.exec(input);
    if (!m) throw new Error(`"${input}" is not a valid semantic version (MAJOR.MINOR.PATCH, e.g. 1.4.2-beta.1+build.5).`);
    const [major, minor, patch] = [m[1], m[2], m[3]].map(Number);
    return [
        { label: "Version", value: `${m[1]}.${m[2]}.${m[3]}${m[4] ? `-${m[4]}` : ""}${m[5] ? `+${m[5]}` : ""}`, primary: true },
        { label: "Major", value: m[1] },
        { label: "Minor", value: m[2] },
        { label: "Patch", value: m[3] },
        { label: "Pre-release", value: m[4] ?? "none" },
        { label: "Build metadata", value: m[5] ?? "none" },
        { label: "Stable release", value: major > 0 && !m[4] ? "yes" : "no" },
        { label: "Next patch", value: m[4] ? `${major}.${minor}.${patch}` : `${major}.${minor}.${patch + 1}` },
        { label: "Next minor", value: `${major}.${minor + 1}.0` },
        { label: "Next major", value: `${major + 1}.0.0` },
    ];
}

// ---------------------------------------------------------------- chmod

export function chmod(text: string): StatRow[] {
    const input = text.trim();
    if (!input) return [];
    let bits: number;
    if (/^[0-7]{3,4}$/.test(input)) bits = parseInt(input, 8);
    else if (/^[-dlbcps]?[rwxsStT-]{9}$/.test(input)) {
        const s = input.length === 10 ? input.slice(1) : input;
        bits = 0;
        const map = [256, 128, 64, 32, 16, 8, 4, 2, 1];
        for (let i = 0; i < 9; i++) {
            const ch = s[i];
            const exec = i % 3 === 2;
            if (ch === "-" || (exec && (ch === "S" || ch === "T"))) {
                if (ch === "S") bits |= i === 2 ? 0o4000 : 0o2000;
                if (ch === "T") bits |= 0o1000;
                continue;
            }
            const expected = "rwx"[i % 3];
            if (exec && (ch === "s" || ch === "t")) {
                bits |= map[i];
                bits |= ch === "t" ? 0o1000 : i === 2 ? 0o4000 : 0o2000;
            } else if (ch === expected) bits |= map[i];
            else throw new Error(`"${ch}" is not valid at position ${i + 1}. Use r, w, x or -.`);
        }
    } else throw new Error("Enter an octal mode like 755 or 0644, or a symbolic mode like rwxr-xr-x.");
    const who = ["Owner", "Group", "Others"];
    const perm = (n: number) => `${n & 4 ? "read " : ""}${n & 2 ? "write " : ""}${n & 1 ? "execute" : ""}`.trim() || "none";
    const sym = (shift: number, special: number, ch: string) => {
        const n = (bits >> shift) & 7;
        const x = n & 1;
        const s = bits & special;
        return `${n & 4 ? "r" : "-"}${n & 2 ? "w" : "-"}${s ? (x ? ch : ch.toUpperCase()) : x ? "x" : "-"}`;
    };
    const symbolic = sym(6, 0o4000, "s") + sym(3, 0o2000, "s") + sym(0, 0o1000, "t");
    const octal = (bits & 0o7777).toString(8).padStart(bits > 0o777 ? 4 : 3, "0");
    return [
        { label: "Octal", value: octal, primary: true },
        { label: "Symbolic", value: symbolic, primary: true },
        { label: "Command", value: `chmod ${octal} file` },
        ...who.map((w, i) => ({ label: w, value: perm((bits >> (6 - i * 3)) & 7) })),
        { label: "Special bits", value: [bits & 0o4000 && "setuid", bits & 0o2000 && "setgid", bits & 0o1000 && "sticky"].filter(Boolean).join(", ") || "none" },
    ];
}

// ---------------------------------------------------------------- Punycode (RFC 3492)

const BASE = 36, TMIN = 1, TMAX = 26, SKEW = 38, DAMP = 700, INITIAL_BIAS = 72, INITIAL_N = 128;

function adapt(delta: number, numPoints: number, first: boolean): number {
    delta = first ? Math.floor(delta / DAMP) : delta >> 1;
    delta += Math.floor(delta / numPoints);
    let k = 0;
    while (delta > ((BASE - TMIN) * TMAX) >> 1) {
        delta = Math.floor(delta / (BASE - TMIN));
        k += BASE;
    }
    return k + Math.floor(((BASE - TMIN + 1) * delta) / (delta + SKEW));
}

const digit = (d: number) => String.fromCharCode(d + 22 + 75 * Number(d < 26));

export function punycodeEncode(input: string): string {
    const cps = Array.from(input, (c) => c.codePointAt(0)!);
    let out = cps.filter((c) => c < 128).map((c) => String.fromCharCode(c)).join("");
    const basic = out.length;
    let h = basic;
    if (basic) out += "-";
    let n = INITIAL_N, delta = 0, bias = INITIAL_BIAS;
    while (h < cps.length) {
        const m = Math.min(...cps.filter((c) => c >= n));
        delta += (m - n) * (h + 1);
        n = m;
        for (const c of cps) {
            if (c < n) delta++;
            if (c === n) {
                let q = delta;
                for (let k = BASE; ; k += BASE) {
                    const t = k <= bias ? TMIN : k >= bias + TMAX ? TMAX : k - bias;
                    if (q < t) break;
                    out += digit(t + ((q - t) % (BASE - t)));
                    q = Math.floor((q - t) / (BASE - t));
                }
                out += digit(q);
                bias = adapt(delta, h + 1, h === basic);
                delta = 0;
                h++;
            }
        }
        delta++;
        n++;
    }
    return out;
}

export function punycodeDecode(input: string): string {
    const out: number[] = [];
    const idx = input.lastIndexOf("-");
    for (let j = 0; j < Math.max(idx, 0); j++) {
        if (input.charCodeAt(j) >= 128) throw new Error("Punycode input must be ASCII.");
        out.push(input.charCodeAt(j));
    }
    let n = INITIAL_N, i = 0, bias = INITIAL_BIAS;
    for (let pos = idx > 0 ? idx + 1 : 0; pos < input.length; ) {
        const oldi = i;
        for (let w = 1, k = BASE; ; k += BASE) {
            if (pos >= input.length) throw new Error("Punycode input ended too early.");
            const c = input.charCodeAt(pos++);
            const d = c - 48 < 10 ? c - 22 : c - 65 < 26 ? c - 65 : c - 97 < 26 ? c - 97 : BASE;
            if (d >= BASE) throw new Error(`"${input[pos - 1]}" is not a Punycode digit.`);
            i += d * w;
            const t = k <= bias ? TMIN : k >= bias + TMAX ? TMAX : k - bias;
            if (d < t) break;
            w *= BASE - t;
        }
        bias = adapt(i - oldi, out.length + 1, oldi === 0);
        n += Math.floor(i / (out.length + 1));
        i %= out.length + 1;
        if (n > 0x10ffff) throw new Error("Punycode input decodes to an invalid code point.");
        out.splice(i++, 0, n);
    }
    return String.fromCodePoint(...out);
}

export function punycodeConvert(text: string, opts: Opts): string {
    const toAscii = opts.mode !== "decode" && !(opts.mode === "auto" && /xn--/i.test(text));
    return lines(text)
        .map((line) => {
            const value = line.trim();
            if (!value) return "";
            const labels = value.split(".");
            return labels
                .map((label) => {
                    if (toAscii) return /[^\x00-\x7f]/.test(label) ? `xn--${punycodeEncode(label.toLowerCase())}` : label;
                    return /^xn--/i.test(label) ? punycodeDecode(label.slice(4).toLowerCase()) : label;
                })
                .join(".");
        })
        .join("\n");
}

// ---------------------------------------------------------------- Ports

const PORTS: [number, string, string][] = [
    [20, "TCP", "FTP data"], [21, "TCP", "FTP control"], [22, "TCP", "SSH, SFTP, SCP"], [23, "TCP", "Telnet"], [25, "TCP", "SMTP"],
    [53, "TCP/UDP", "DNS"], [67, "UDP", "DHCP server"], [68, "UDP", "DHCP client"], [69, "UDP", "TFTP"], [80, "TCP", "HTTP"],
    [88, "TCP/UDP", "Kerberos"], [110, "TCP", "POP3"], [119, "TCP", "NNTP"], [123, "UDP", "NTP"], [135, "TCP", "Microsoft RPC"],
    [137, "UDP", "NetBIOS name"], [139, "TCP", "NetBIOS session (SMB)"], [143, "TCP", "IMAP"], [161, "UDP", "SNMP"],
    [162, "UDP", "SNMP trap"], [179, "TCP", "BGP"], [389, "TCP", "LDAP"], [443, "TCP/UDP", "HTTPS (UDP for HTTP/3)"],
    [445, "TCP", "SMB over TCP"], [465, "TCP", "SMTP over TLS"], [500, "UDP", "IPsec IKE"], [514, "UDP", "Syslog"],
    [515, "TCP", "LPD printing"], [587, "TCP", "SMTP submission"], [631, "TCP", "IPP / CUPS printing"], [636, "TCP", "LDAPS"],
    [873, "TCP", "rsync"], [989, "TCP", "FTPS data"], [990, "TCP", "FTPS control"], [993, "TCP", "IMAPS"], [995, "TCP", "POP3S"],
    [1080, "TCP", "SOCKS proxy"], [1194, "UDP", "OpenVPN"], [1433, "TCP", "Microsoft SQL Server"], [1521, "TCP", "Oracle DB"],
    [1883, "TCP", "MQTT"], [2049, "TCP/UDP", "NFS"], [2375, "TCP", "Docker API (plain)"], [2376, "TCP", "Docker API (TLS)"],
    [3000, "TCP", "Common dev server (Node, Grafana)"], [3306, "TCP", "MySQL / MariaDB"], [3389, "TCP", "RDP"],
    [5000, "TCP", "Common dev server (Flask)"], [5060, "TCP/UDP", "SIP"], [5222, "TCP", "XMPP"], [5353, "UDP", "mDNS"],
    [5432, "TCP", "PostgreSQL"], [5672, "TCP", "AMQP (RabbitMQ)"], [5900, "TCP", "VNC"], [6379, "TCP", "Redis"],
    [6443, "TCP", "Kubernetes API"], [8080, "TCP", "HTTP alternate"], [8443, "TCP", "HTTPS alternate"], [8883, "TCP", "MQTT over TLS"],
    [9000, "TCP", "Common app port (PHP-FPM, SonarQube)"], [9092, "TCP", "Kafka"], [9200, "TCP", "Elasticsearch"],
    [9418, "TCP", "Git protocol"], [11211, "TCP/UDP", "Memcached"], [25565, "TCP", "Minecraft"], [27017, "TCP", "MongoDB"],
    [51820, "UDP", "WireGuard"],
];

export function commonPorts(text: string): string {
    const q = text.trim().toLowerCase();
    const found = PORTS.filter(([port, proto, name]) => !q || String(port) === q || String(port).startsWith(q) || name.toLowerCase().includes(q) || proto.toLowerCase() === q);
    if (!found.length) return `No common port matches "${text.trim()}".`;
    return found.map(([port, proto, name]) => `${String(port).padEnd(6)}${proto.padEnd(9)}${name}`).join("\n");
}
