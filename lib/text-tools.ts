/**
 * DOM-free text transforms used by the live text tools. Each function takes
 * the input text plus the tool's option values and returns text or stat rows.
 * Invalid input throws an Error whose message says what to fix.
 */
import type { StatRow } from "@/lib/text-stats";

type Opts = Record<string, string>;

const on = (opts: Opts, key: string) => opts[key] === "true";

function intOpt(opts: Opts, key: string, label: string, min: number, max: number, fallback: number): number {
    const raw = (opts[key] ?? "").trim();
    if (raw === "") return fallback;
    const value = Number(raw);
    if (!Number.isInteger(value) || value < min || value > max) throw new Error(`${label} must be a whole number from ${min} to ${max}.`);
    return value;
}

const lines = (text: string) => text.split(/\r?\n/);
const words = (text: string) => text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [];

// ---------------------------------------------------------------- Word wrap

export function wordWrap(text: string, opts: Opts): string {
    const width = intOpt(opts, "width", "Line width", 1, 1000, 80);
    const breakLong = on(opts, "breakLong");
    return lines(text)
        .map((line) => {
            if (line.length <= width) return line;
            const out: string[] = [];
            let current = "";
            for (let word of line.split(/\s+/).filter(Boolean)) {
                while (breakLong && word.length > width) {
                    if (current) {
                        out.push(current);
                        current = "";
                    }
                    out.push(word.slice(0, width));
                    word = word.slice(width);
                }
                if (!current) current = word;
                else if (current.length + 1 + word.length <= width) current += ` ${word}`;
                else {
                    out.push(current);
                    current = word;
                }
            }
            if (current) out.push(current);
            return out.join("\n");
        })
        .join("\n");
}

// ---------------------------------------------------------------- Whitespace

export function visualizeWhitespace(text: string): string {
    return text
        .replace(/\r/g, "␍")
        .replace(/\t/g, "→\t")
        .replace(/ /g, "·")
        .replace(/\u00a0/g, "⍽")
        .replace(/[\u200b-\u200d\u2060\ufeff]/g, (ch) => `[U+${ch.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")}]`)
        .replace(/\n/g, "¶\n");
}

export function normalizeUnicode(text: string, opts: Opts): string {
    const form = opts.form || "NFC";
    if (!["NFC", "NFD", "NFKC", "NFKD"].includes(form)) throw new Error("Choose NFC, NFD, NFKC or NFKD.");
    return text.normalize(form as "NFC");
}

export function repeatText(text: string, opts: Opts): string {
    const count = intOpt(opts, "count", "Repeat count", 1, 10000, 3);
    const sep = { newline: "\n", space: " ", none: "", comma: ", " }[opts.separator || "newline"] ?? "\n";
    if (text.length * count > 5_000_000) throw new Error("That output would be over 5 million characters. Use fewer repeats.");
    return Array.from({ length: count }, () => text).join(sep);
}

export function cleanText(text: string, opts: Opts): string {
    let out = text.replace(/\r\n?/g, "\n");
    if (on(opts, "invisible")) out = out.replace(/[\u200b-\u200d\u2060\ufeff\u00ad]/g, "").replace(/[^\P{Cc}\n\t]/gu, "");
    if (on(opts, "spaces")) out = out.replace(/[ \t\u00a0]+/g, " ");
    if (on(opts, "trim")) out = lines(out).map((line) => line.trim()).join("\n");
    if (on(opts, "empty")) out = lines(out).filter((line) => line.trim() !== "").join("\n");
    return out;
}

export function analyzeText(text: string): StatRow[] {
    const ws = words(text);
    const sentences = (text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? []).length || (text.trim() ? 1 : 0);
    const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim()).length;
    const unique = new Set(ws.map((w) => w.toLowerCase())).size;
    const letters = ws.reduce((sum, w) => sum + w.length, 0);
    const minutes = ws.length / 238;
    return [
        { label: "Words", value: ws.length.toLocaleString("en-US"), primary: true },
        { label: "Characters", value: [...text].length.toLocaleString("en-US") },
        { label: "Characters without spaces", value: [...text.replace(/\s/g, "")].length.toLocaleString("en-US") },
        { label: "Sentences", value: sentences.toLocaleString("en-US") },
        { label: "Paragraphs", value: paragraphs.toLocaleString("en-US") },
        { label: "Unique words", value: unique.toLocaleString("en-US") },
        { label: "Average word length", value: ws.length ? (letters / ws.length).toFixed(1) : "0" },
        { label: "Average words per sentence", value: sentences ? (ws.length / sentences).toFixed(1) : "0" },
        { label: "Reading time", value: minutes < 1 ? `${Math.ceil(minutes * 60)} sec` : `${Math.ceil(minutes)} min` },
    ];
}

// ---------------------------------------------------------------- HTML and quotes

const NAMED_ENTITIES: Record<string, string> = {
    amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", copy: "©", reg: "®", trade: "™", hellip: "…",
    mdash: "—", ndash: "–", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", bull: "•", middot: "·", deg: "°",
    euro: "€", pound: "£", yen: "¥", cent: "¢", sect: "§", para: "¶", times: "×", divide: "÷", plusmn: "±",
    frac12: "½", frac14: "¼", frac34: "¾", laquo: "«", raquo: "»", iexcl: "¡", iquest: "¿", larr: "←", rarr: "→",
    uarr: "↑", darr: "↓", hearts: "♥", check: "✓", eacute: "é", egrave: "è", aacute: "á", agrave: "à", ntilde: "ñ",
    ouml: "ö", uuml: "ü", auml: "ä", szlig: "ß", ccedil: "ç", oacute: "ó", iacute: "í", uacute: "ú", shy: "\u00ad",
};

export function decodeHtmlEntities(text: string): string {
    return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi, (match, body: string) => {
        if (body[0] === "#") {
            const code = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
            return code > 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff) ? String.fromCodePoint(code) : "\ufffd";
        }
        return NAMED_ENTITIES[body] ?? NAMED_ENTITIES[body.toLowerCase()] ?? match;
    });
}

export function stripHtmlTags(text: string, opts: Opts): string {
    let out = text
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/<(script|style|noscript|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
    if (on(opts, "keepBreaks")) out = out.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|li|h[1-6]|tr|section|article)\s*>/gi, "\n");
    out = out.replace(/<\/?[a-z][^>]*>/gi, "");
    out = decodeHtmlEntities(out);
    return out.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

export function smartQuotesToStraight(text: string, opts: Opts): string {
    let out = text.replace(/[‘’‚‛′‹›]/g, "'").replace(/[“”„‟″«»]/g, '"');
    if (on(opts, "dashes")) out = out.replace(/[–—]/g, "-").replace(/…/g, "...");
    return out;
}

// ---------------------------------------------------------------- Slugs and ciphers

export function slugify(text: string, opts: Opts): string {
    const sep = opts.separator === "underscore" ? "_" : "-";
    const lower = opts.lowercase !== "false";
    return lines(text)
        .map((line) => {
            let slug = line
                .normalize("NFKD")
                .replace(/\p{M}/gu, "")
                .replace(/ß/g, "ss")
                .replace(/&/g, " and ")
                .replace(/[^\p{L}\p{N}]+/gu, sep)
                .replace(new RegExp(`^\\${sep}+|\\${sep}+$`, "g"), "");
            if (lower) slug = slug.toLowerCase();
            return slug;
        })
        .join("\n");
}

export function rot13(text: string): string {
    return text.replace(/[a-z]/gi, (ch) => {
        const base = ch <= "Z" ? 65 : 97;
        return String.fromCharCode(((ch.charCodeAt(0) - base + 13) % 26) + base);
    });
}

export function reverseText(text: string, opts: Opts): string {
    const mode = opts.mode || "characters";
    if (mode === "lines") return lines(text).reverse().join("\n");
    if (mode === "words") return lines(text).map((line) => line.split(/(\s+)/).reverse().join("")).join("\n");
    const segmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter(undefined, { granularity: "grapheme" }) : null;
    const chars = segmenter ? Array.from(segmenter.segment(text), (s) => s.segment) : [...text];
    return chars.reverse().join("");
}

export function removeDiacritics(text: string): string {
    return text
        .normalize("NFD")
        .replace(/\p{M}/gu, "")
        .replace(/ø/g, "o").replace(/Ø/g, "O").replace(/ł/g, "l").replace(/Ł/g, "L").replace(/đ/g, "d").replace(/Đ/g, "D")
        .replace(/ß/g, "ss").replace(/æ/g, "ae").replace(/Æ/g, "AE").replace(/œ/g, "oe").replace(/Œ/g, "OE")
        .normalize("NFC");
}

export function repeatedPhrases(text: string, opts: Opts): string {
    const size = intOpt(opts, "size", "Phrase length", 2, 8, 3);
    const min = intOpt(opts, "min", "Minimum count", 2, 1000, 2);
    const ws = words(text).map((w) => w.toLowerCase());
    const counts = new Map<string, number>();
    for (let i = 0; i + size <= ws.length; i++) {
        const phrase = ws.slice(i, i + size).join(" ");
        counts.set(phrase, (counts.get(phrase) ?? 0) + 1);
    }
    const found = [...counts].filter(([, n]) => n >= min).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    if (!found.length) return `No ${size}-word phrase appears ${min} or more times.`;
    return found.map(([phrase, n]) => `${n}\t${phrase}`).join("\n");
}

export function checkPalindromes(text: string, opts: Opts): string {
    const strict = on(opts, "strict");
    const rows = lines(text).filter((line) => line.trim());
    if (!rows.length) return "";
    return rows
        .map((line) => {
            const chars = [...(strict ? line : line.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]/gu, ""))];
            const ok = chars.length > 0 && chars.join("") === [...chars].reverse().join("");
            return `${ok ? "✓ Palindrome" : "✗ Not a palindrome"}: ${line}`;
        })
        .join("\n");
}

const NATO: Record<string, string> = {
    a: "Alfa", b: "Bravo", c: "Charlie", d: "Delta", e: "Echo", f: "Foxtrot", g: "Golf", h: "Hotel", i: "India", j: "Juliett",
    k: "Kilo", l: "Lima", m: "Mike", n: "November", o: "Oscar", p: "Papa", q: "Quebec", r: "Romeo", s: "Sierra", t: "Tango",
    u: "Uniform", v: "Victor", w: "Whiskey", x: "X-ray", y: "Yankee", z: "Zulu", "0": "Zero", "1": "One", "2": "Two",
    "3": "Three", "4": "Four", "5": "Five", "6": "Six", "7": "Seven", "8": "Eight", "9": "Niner", "-": "Dash", ".": "Stop",
};

export function toNato(text: string): string {
    return lines(text)
        .map((line) =>
            [...removeDiacritics(line)]
                .map((ch) => (ch === " " ? "(space)" : NATO[ch.toLowerCase()] ?? ch))
                .join(" ")
                .replace(/ \(space\) /g, " / "),
        )
        .join("\n");
}

const MORSE: Record<string, string> = {
    a: ".-", b: "-...", c: "-.-.", d: "-..", e: ".", f: "..-.", g: "--.", h: "....", i: "..", j: ".---", k: "-.-", l: ".-..",
    m: "--", n: "-.", o: "---", p: ".--.", q: "--.-", r: ".-.", s: "...", t: "-", u: "..-", v: "...-", w: ".--", x: "-..-",
    y: "-.--", z: "--..", "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-", "5": ".....", "6": "-....",
    "7": "--...", "8": "---..", "9": "----.", ".": ".-.-.-", ",": "--..--", "?": "..--..", "'": ".----.", "!": "-.-.--",
    "/": "-..-.", "(": "-.--.", ")": "-.--.-", "&": ".-...", ":": "---...", ";": "-.-.-.", "=": "-...-", "+": ".-.-.",
    "-": "-....-", _: "..--.-", '"': ".-..-.", $: "...-..-", "@": ".--.-.",
};
const FROM_MORSE = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));

export function morse(text: string, opts: Opts): string {
    const mode = opts.mode || "auto";
    const decode = mode === "decode" || (mode === "auto" && /^[\s.\-/_|]*$/.test(text) && /[.-]/.test(text));
    if (decode) {
        return lines(text)
            .map((line) =>
                line
                    .trim()
                    .split(/\s*[/|]\s*|\s{3,}/)
                    .map((word) =>
                        word
                            .split(/\s+/)
                            .filter(Boolean)
                            .map((code) => {
                                const ch = FROM_MORSE[code.replace(/_/g, "-")];
                                if (!ch) throw new Error(`"${code}" is not a Morse code letter.`);
                                return ch.toUpperCase();
                            })
                            .join(""),
                    )
                    .join(" "),
            )
            .join("\n");
    }
    return lines(text)
        .map((line) =>
            removeDiacritics(line)
                .toLowerCase()
                .split(/\s+/)
                .filter(Boolean)
                .map((word) => [...word].map((ch) => MORSE[ch] ?? "").filter(Boolean).join(" "))
                .join(" / "),
        )
        .join("\n");
}

// ---------------------------------------------------------------- Markdown

export function githubAnchor(heading: string): string {
    return heading
        .trim()
        .toLowerCase()
        .replace(/<[^>]+>/g, "")
        .replace(/[^\p{L}\p{N}\s_-]/gu, "")
        .replace(/\s/g, "-");
}

export function markdownToc(text: string, opts: Opts): string {
    const maxDepth = intOpt(opts, "depth", "Maximum depth", 1, 6, 3);
    const used = new Map<string, number>();
    const out: string[] = [];
    let fence = false;
    for (const line of lines(text)) {
        if (/^\s*(```|~~~)/.test(line)) fence = !fence;
        if (fence) continue;
        const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
        if (!match) continue;
        const depth = match[1].length;
        const title = match[2].replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "");
        let anchor = githubAnchor(title);
        const seen = used.get(anchor) ?? 0;
        used.set(anchor, seen + 1);
        if (seen) anchor += `-${seen}`;
        if (depth <= maxDepth) out.push(`${"  ".repeat(depth - 1)}- [${title}](#${anchor})`);
    }
    if (!out.length) throw new Error("No Markdown headings (lines starting with #) were found.");
    const minIndent = Math.min(...out.map((l) => l.length - l.trimStart().length));
    return out.map((l) => l.slice(minIndent)).join("\n");
}

export function extractMarkdownLinks(text: string, opts: Opts): string {
    const found: { text: string; url: string }[] = [];
    const re = /(!?)\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)|<(https?:\/\/[^>\s]+)>|^\s*\[([^\]]+)\]:\s*(\S+)/gm;
    for (const m of text.matchAll(re)) {
        if (m[3]) {
            if (m[1] && !on(opts, "images")) continue;
            found.push({ text: m[2], url: m[3] });
        } else if (m[4]) found.push({ text: m[4], url: m[4] });
        else found.push({ text: m[5], url: m[6] });
    }
    const list = on(opts, "unique") ? found.filter((f, i) => found.findIndex((g) => g.url === f.url) === i) : found;
    if (opts.format === "urls") return list.map((f) => f.url).join("\n");
    if (opts.format === "csv") return ["text,url", ...list.map((f) => `"${f.text.replace(/"/g, '""')}","${f.url.replace(/"/g, '""')}"`)].join("\n");
    return list.map((f) => `${f.text}\t${f.url}`).join("\n");
}

export function markdownTable(text: string, opts: Opts): string {
    const rows = lines(text.trim()).filter((l) => l.trim());
    if (!rows.length) return "";
    const delimiter = rows[0].includes("\t") ? "\t" : rows[0].includes("|") ? "|" : ",";
    const cells = rows.map((r) => {
        const parts = delimiter === "," ? splitCsvLine(r) : r.split(delimiter);
        return parts.map((c) => c.trim().replace(/\|/g, "\\|"));
    });
    if (delimiter === "|") cells.forEach((r, i) => (cells[i] = r.filter((c, j) => !(c === "" && (j === 0 || j === r.length - 1)))));
    const width = Math.max(...cells.map((r) => r.length));
    const norm = cells.map((r) => [...r, ...Array(width - r.length).fill("")]);
    const align = opts.align || "left";
    const rule = { left: ":---", center: ":---:", right: "---:", none: "---" }[align] ?? "---";
    const sizes = Array.from({ length: width }, (_, i) => Math.max(rule.length, ...norm.map((r) => r[i].length)));
    const fmt = (r: string[]) => `| ${r.map((c, i) => c.padEnd(sizes[i])).join(" | ")} |`;
    const ruleRow = `| ${sizes.map((s) => (rule.startsWith(":") && rule.endsWith(":") ? `:${"-".repeat(s - 2)}:` : rule.startsWith(":") ? `:${"-".repeat(s - 1)}` : rule.endsWith(":") ? `${"-".repeat(s - 1)}:` : "-".repeat(s))).join(" | ")} |`;
    return [fmt(norm[0]), ruleRow, ...norm.slice(1).map(fmt)].join("\n");
}

function splitCsvLine(line: string): string[] {
    const out: string[] = [];
    let cur = "";
    let quoted = false;
    for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (quoted) {
            if (ch === '"' && line[i + 1] === '"') {
                cur += '"';
                i++;
            }
            else if (ch === '"') quoted = false;
            else cur += ch;
        } else if (ch === '"') quoted = true;
        else if (ch === ",") {
            out.push(cur);
            cur = "";
        }
        else cur += ch;
    }
    out.push(cur);
    return out;
}

// ---------------------------------------------------------------- Frequencies

export function letterFrequency(text: string, opts: Opts): string {
    const caseSensitive = on(opts, "caseSensitive");
    const counts = new Map<string, number>();
    let total = 0;
    for (const ch of text) {
        if (!/[\p{L}\p{N}]/u.test(ch)) continue;
        const key = caseSensitive ? ch : ch.toLowerCase();
        counts.set(key, (counts.get(key) ?? 0) + 1);
        total++;
    }
    if (!total) return "";
    const sorted = [...counts].sort((a, b) => (opts.sort === "alpha" ? a[0].localeCompare(b[0]) : b[1] - a[1] || a[0].localeCompare(b[0])));
    return sorted.map(([ch, n]) => `${ch}\t${n}\t${((n / total) * 100).toFixed(2)}%`).join("\n");
}

export function duplicateWords(text: string, opts: Opts): string {
    const ignoreCase = opts.caseSensitive !== "true";
    const counts = new Map<string, number>();
    for (const w of words(text)) {
        const key = ignoreCase ? w.toLowerCase() : w;
        counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    const dupes = [...counts].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const doubled = [...text.matchAll(/\b([\p{L}\p{N}']+)\s+\1\b/giu)].map((m) => m[0]);
    const parts: string[] = [];
    if (doubled.length) parts.push(`Back-to-back repeats: ${doubled.join(", ")}`, "");
    parts.push(dupes.length ? dupes.map(([w, n]) => `${n}\t${w}`).join("\n") : "No word appears more than once.");
    return parts.join("\n");
}
