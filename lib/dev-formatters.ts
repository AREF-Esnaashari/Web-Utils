/** JSON, XML and YAML formatting with precise error positions, Markdown rendering, line-break formatting and QR codes. */

import { formatXml, findXmlError } from "@/lib/xml";

type Fields = Record<string, string>;

/** Line and column (1-based) of a character offset. */
export function lineCol(text: string, offset: number): { line: number; col: number } {
    const before = text.slice(0, Math.max(0, offset));
    const line = before.split("\n").length;
    return { line, col: offset - before.lastIndexOf("\n") };
}

function jsonErrorOffset(text: string, msg: string): number | null {
    const pos = /position (\d+)/i.exec(msg)?.[1];
    if (pos) return Number(pos);
    const lc = /line (\d+) column (\d+)/i.exec(msg);
    if (lc) {
        const lines = text.split("\n");
        return lines.slice(0, Number(lc[1]) - 1).reduce((s, l) => s + l.length + 1, 0) + Number(lc[2]) - 1;
    }
    return null;
}

function sortKeys(v: unknown): unknown {
    if (Array.isArray(v)) return v.map(sortKeys);
    if (v && typeof v === "object") return Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys((v as Record<string, unknown>)[k])]));
    return v;
}

export function formatJson(fields: Fields): string {
    const text = (fields.json ?? fields.text ?? "").replace(/^\ufeff/, "");
    if (!text.trim()) throw new Error("Paste JSON to format.");
    let value: unknown;
    try {
        value = JSON.parse(text);
    } catch (e) {
        const msg = (e as Error).message;
        const off = jsonErrorOffset(text, msg);
        if (off === null) throw new Error(`Invalid JSON: ${msg}`);
        const { line, col } = lineCol(text, off);
        const src = text.split("\n")[line - 1] ?? "";
        throw new Error(`Invalid JSON at line ${line}, column ${col}: ${msg.replace(/^.*?:\s*/, "").replace(/ in JSON at position \d+.*$/, "")}\n${src}\n${" ".repeat(Math.max(0, col - 1))}^`);
    }
    const v = fields.sort === "yes" ? sortKeys(value) : value;
    if (fields.mode === "minify") return JSON.stringify(v);
    const indent = fields.indent === "tab" ? "\t" : Number(fields.indent) || 2;
    return JSON.stringify(v, null, indent);
}

export function formatXmlTool(fields: Fields): string {
    const text = (fields.xml ?? fields.text ?? "").trim();
    if (!text) throw new Error("Paste XML to format.");
    const err = findXmlError(text);
    if (err) throw new Error(`Invalid XML: ${err}`);
    if (fields.mode === "minify") return text.replace(/>\s+</g, "><").replace(/<!--[\s\S]*?-->/g, fields.comments === "keep" ? "$&" : "").trim();
    return formatXml(text, fields.indent === "4" ? "    " : fields.indent === "tab" ? "\t" : "  ");
}

export async function formatYaml(fields: Fields): Promise<string> {
    const text = fields.yaml ?? fields.text ?? "";
    if (!text.trim()) throw new Error("Paste YAML to format.");
    const yaml = await import("js-yaml");
    let docs: unknown[];
    try {
        docs = yaml.loadAll(text, null, { json: false });
    } catch (e) {
        const err = e as { mark?: { line: number; column: number }; reason?: string; message: string };
        throw new Error(err.mark ? `Invalid YAML at line ${err.mark.line + 1}, column ${err.mark.column + 1}: ${err.reason ?? err.message}` : `Invalid YAML: ${err.message}`);
    }
    if (fields.output === "json") return docs.length === 1 ? JSON.stringify(docs[0], null, 2) : JSON.stringify(docs, null, 2);
    const indent = Number(fields.indent) || 2;
    return docs.map((d) => yaml.dump(d, { indent, lineWidth: Number(fields.width) || 100, sortKeys: fields.sort === "yes", noRefs: true })).join("---\n");
}

/** Social posts: Instagram and LinkedIn drop single line breaks and collapse blank lines, so pad them with invisible characters. */
export function formatLineBreaks(text: string, fields: Fields = {}): string {
    if (!text) return "";
    const mode = fields.mode || "social";
    const lines = text.replace(/\r\n?/g, "\n").split("\n").map((l) => (fields.trim === "no" ? l : l.trimEnd()));
    if (mode === "join") return lines.filter((l) => l.trim()).join(" ");
    if (mode === "single") return lines.filter((l) => l.trim()).join("\n");
    if (mode === "double") return lines.filter((l) => l.trim()).join("\n\n");
    // Paragraph gaps become a line holding one invisible Braille blank (U+2800), which Instagram,
    // LinkedIn, Threads and TikTok keep instead of collapsing.
    const blank = fields.blank === "hangul" ? "\u3164" : "\u2800";
    const out: string[] = [];
    let gap = false;
    for (const l of lines) {
        if (!l.trim()) {
            gap = out.length > 0;
            continue;
        }
        if (gap) out.push(blank);
        out.push(l);
        gap = false;
    }
    return out.join("\n");
}

/* ---------- QR codes ---------- */

export interface QrMatrix {
    size: number;
    get(x: number, y: number): boolean;
}

export async function qrMatrix(text: string, level: string): Promise<QrMatrix> {
    if (!text) throw new Error("Type the text or URL to encode.");
    const z = await import("@zxing/library");
    const hints = new Map();
    hints.set(z.EncodeHintType.ERROR_CORRECTION, ({ L: "L", M: "M", Q: "Q", H: "H" } as Record<string, string>)[level] ?? "M");
    hints.set(z.EncodeHintType.CHARACTER_SET, "UTF-8");
    hints.set(z.EncodeHintType.MARGIN, 0);
    let bits: { getWidth(): number; get(x: number, y: number): boolean };
    try {
        bits = new z.QRCodeWriter().encode(text, z.BarcodeFormat.QR_CODE, 1, 1, hints) as unknown as typeof bits;
    } catch {
        throw new Error("The text is too long for a QR code. Shorten it or lower the error correction.");
    }
    return { size: bits.getWidth(), get: (x, y) => bits.get(x, y) };
}

export function qrSvg(m: QrMatrix, opts: { fg?: string; bg?: string; margin?: number; scale?: number; rounded?: boolean } = {}): string {
    const margin = opts.margin ?? 4, scale = opts.scale ?? 10;
    const total = m.size + margin * 2;
    const parts: string[] = [];
    for (let y = 0; y < m.size; y++) for (let x = 0; x < m.size; x++) if (m.get(x, y)) parts.push(opts.rounded ? `<circle cx="${x + margin + 0.5}" cy="${y + margin + 0.5}" r="0.46"/>` : `M${x + margin} ${y + margin}h1v1h-1z`);
    const fg = opts.fg ?? "#000000", bg = opts.bg ?? "#ffffff";
    const shapes = opts.rounded ? `<g fill="${fg}">${parts.join("")}</g>` : `<path fill="${fg}" d="${parts.join("")}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${total * scale}" height="${total * scale}" shape-rendering="crispEdges">${bg === "transparent" ? "" : `<rect width="100%" height="100%" fill="${bg}"/>`}${shapes}</svg>`;
}

/** Build the payload for common QR content types. */
export function qrPayload(fields: Fields): string {
    const t = fields.type || "text";
    const e = (s: string) => (s ?? "").replace(/([\\;,:"])/g, "\\$1");
    if (t === "wifi") {
        if (!fields.ssid) throw new Error("Enter the Wi-Fi network name.");
        return `WIFI:T:${fields.security || "WPA"};S:${e(fields.ssid)};P:${e(fields.password ?? "")};${fields.hidden === "yes" ? "H:true;" : ""};`;
    }
    if (t === "email") return `mailto:${fields.email ?? ""}${fields.subject ? `?subject=${encodeURIComponent(fields.subject)}` : ""}`;
    if (t === "phone") return `tel:${(fields.phone ?? "").replace(/[^\d+]/g, "")}`;
    if (t === "sms") return `SMSTO:${(fields.phone ?? "").replace(/[^\d+]/g, "")}:${fields.text ?? ""}`;
    if (t === "vcard") return ["BEGIN:VCARD", "VERSION:3.0", `FN:${fields.name ?? ""}`, fields.phone ? `TEL:${fields.phone}` : "", fields.email ? `EMAIL:${fields.email}` : "", fields.url ? `URL:${fields.url}` : "", "END:VCARD"].filter(Boolean).join("\n");
    if (t === "url") {
        const u = (fields.text ?? "").trim();
        return /^[a-z][\w+.-]*:/i.test(u) ? u : `https://${u}`;
    }
    return fields.text ?? "";
}
