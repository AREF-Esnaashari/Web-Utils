/** Byte-level file tools: type detection, hex dumps, BOMs, line endings, encodings, gzip, split/join, dummy files, compare, duplicates, rename, ZIP browsing and encrypted ZIPs. */

import { gunzipSync, gzipSync, strFromU8, strToU8, unzipSync, zipSync } from "fflate";

export interface FIn {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface FOut {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

type Fields = Record<string, string>;
const stem = (n: string) => n.replace(/\.[^.]+$/, "") || "file";
const kb = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(2)} MB`);
const need = (files: FIn[], what = "a file") => {
    if (!files.length) throw new Error(`Choose ${what}.`);
    return files[0];
};
const bundle = (files: NonNullable<FOut["files"]>, zipName: string) =>
    files.length <= 12 ? files : [{ name: zipName, bytes: zipSync(Object.fromEntries(files.map((f) => [f.name, f.bytes])), { level: 6 }), mime: "application/zip" }];

/* ---------- type detection ---------- */

const MAGIC: [string, string, string, number[], number?][] = [
    ["PNG image", "png", "image/png", [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]],
    ["JPEG image", "jpg", "image/jpeg", [0xff, 0xd8, 0xff]],
    ["GIF image", "gif", "image/gif", [0x47, 0x49, 0x46, 0x38]],
    ["BMP image", "bmp", "image/bmp", [0x42, 0x4d]],
    ["ICO icon", "ico", "image/x-icon", [0, 0, 1, 0]],
    ["TIFF image", "tif", "image/tiff", [0x49, 0x49, 0x2a, 0]],
    ["TIFF image", "tif", "image/tiff", [0x4d, 0x4d, 0, 0x2a]],
    ["PDF document", "pdf", "application/pdf", [0x25, 0x50, 0x44, 0x46]],
    ["ZIP archive (or DOCX/XLSX/APK/JAR/EPUB)", "zip", "application/zip", [0x50, 0x4b, 0x03, 0x04]],
    ["ZIP archive (empty)", "zip", "application/zip", [0x50, 0x4b, 0x05, 0x06]],
    ["GZIP archive", "gz", "application/gzip", [0x1f, 0x8b]],
    ["7-Zip archive", "7z", "application/x-7z-compressed", [0x37, 0x7a, 0xbc, 0xaf, 0x27, 0x1c]],
    ["RAR archive", "rar", "application/vnd.rar", [0x52, 0x61, 0x72, 0x21, 0x1a, 0x07]],
    ["XZ archive", "xz", "application/x-xz", [0xfd, 0x37, 0x7a, 0x58, 0x5a, 0x00]],
    ["BZIP2 archive", "bz2", "application/x-bzip2", [0x42, 0x5a, 0x68]],
    ["Zstandard archive", "zst", "application/zstd", [0x28, 0xb5, 0x2f, 0xfd]],
    ["OLE compound file (DOC/XLS/PPT/MSG)", "doc", "application/x-ole-storage", [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]],
    ["Windows executable (PE)", "exe", "application/vnd.microsoft.portable-executable", [0x4d, 0x5a]],
    ["ELF executable", "elf", "application/x-elf", [0x7f, 0x45, 0x4c, 0x46]],
    ["Mach-O binary", "macho", "application/x-mach-binary", [0xcf, 0xfa, 0xed, 0xfe]],
    ["Java class", "class", "application/java-vm", [0xca, 0xfe, 0xba, 0xbe]],
    ["WebAssembly module", "wasm", "application/wasm", [0x00, 0x61, 0x73, 0x6d]],
    ["SQLite database", "sqlite", "application/vnd.sqlite3", [0x53, 0x51, 0x4c, 0x69, 0x74, 0x65, 0x20, 0x66]],
    ["MP3 audio (ID3)", "mp3", "audio/mpeg", [0x49, 0x44, 0x33]],
    ["FLAC audio", "flac", "audio/flac", [0x66, 0x4c, 0x61, 0x43]],
    ["Ogg media", "ogg", "audio/ogg", [0x4f, 0x67, 0x67, 0x53]],
    ["Matroska/WebM video", "webm", "video/webm", [0x1a, 0x45, 0xdf, 0xa3]],
    ["MIDI audio", "mid", "audio/midi", [0x4d, 0x54, 0x68, 0x64]],
    ["Windows shortcut", "lnk", "application/x-ms-shortcut", [0x4c, 0, 0, 0]],
    ["Parquet file", "parquet", "application/vnd.apache.parquet", [0x50, 0x41, 0x52, 0x31]],
    ["Apple binary plist", "plist", "application/x-plist", [0x62, 0x70, 0x6c, 0x69, 0x73, 0x74]],
    ["WOFF font", "woff", "font/woff", [0x77, 0x4f, 0x46, 0x46]],
    ["WOFF2 font", "woff2", "font/woff2", [0x77, 0x4f, 0x46, 0x32]],
    ["OpenType font", "otf", "font/otf", [0x4f, 0x54, 0x54, 0x4f]],
    ["TrueType font", "ttf", "font/ttf", [0, 1, 0, 0]],
    ["PostScript", "ps", "application/postscript", [0x25, 0x21]],
    ["RTF document", "rtf", "application/rtf", [0x7b, 0x5c, 0x72, 0x74, 0x66]],
];

export interface Detected {
    label: string;
    ext: string;
    mime: string;
}

export function detectType(b: Uint8Array): Detected {
    const ascii = (o: number, n: number) => String.fromCharCode(...b.subarray(o, o + n));
    if (ascii(0, 4) === "RIFF") {
        const kind = ascii(8, 4);
        return kind === "WEBP" ? { label: "WebP image", ext: "webp", mime: "image/webp" } : kind === "WAVE" ? { label: "WAV audio", ext: "wav", mime: "audio/wav" } : kind === "AVI " ? { label: "AVI video", ext: "avi", mime: "video/x-msvideo" } : { label: `RIFF (${kind})`, ext: "riff", mime: "application/octet-stream" };
    }
    if (ascii(4, 4) === "ftyp") {
        const brand = ascii(8, 4);
        if (/heic|heix|mif1|msf1/.test(brand)) return { label: "HEIC image", ext: "heic", mime: "image/heic" };
        if (/avif/.test(brand)) return { label: "AVIF image", ext: "avif", mime: "image/avif" };
        if (/M4A /.test(brand)) return { label: "M4A audio", ext: "m4a", mime: "audio/mp4" };
        if (/qt {2}/.test(brand)) return { label: "QuickTime video", ext: "mov", mime: "video/quicktime" };
        return { label: `MP4 media (${brand.trim()})`, ext: "mp4", mime: "video/mp4" };
    }
    if (b[0] === 0xff && (b[1] & 0xe0) === 0xe0 && b[1] !== 0xff && b[1] !== 0xd8) return { label: "MP3 / AAC audio frame", ext: "mp3", mime: "audio/mpeg" };
    for (const [label, ext, mime, sig] of MAGIC) if (sig.every((v, i) => b[i] === v)) {
        if (ext === "zip") {
            const head = new TextDecoder("latin1").decode(b.subarray(0, Math.min(b.length, 4000)));
            if (head.includes("mimetypeapplication/epub+zip")) return { label: "EPUB e-book", ext: "epub", mime: "application/epub+zip" };
            if (head.includes("word/")) return { label: "Word document (DOCX)", ext: "docx", mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" };
            if (head.includes("xl/")) return { label: "Excel workbook (XLSX)", ext: "xlsx", mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" };
            if (head.includes("ppt/")) return { label: "PowerPoint (PPTX)", ext: "pptx", mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation" };
            if (head.includes("AndroidManifest.xml")) return { label: "Android package (APK)", ext: "apk", mime: "application/vnd.android.package-archive" };
            if (head.includes("mimetypeapplication/vnd.oasis.opendocument.text")) return { label: "OpenDocument text (ODT)", ext: "odt", mime: "application/vnd.oasis.opendocument.text" };
            if (head.includes("META-INF/MANIFEST.MF")) return { label: "Java archive (JAR)", ext: "jar", mime: "application/java-archive" };
        }
        return { label, ext, mime };
    }
    const text = new TextDecoder("utf-8", { fatal: false }).decode(b.subarray(0, 2048));
    const printable = text.length && [...text].filter((c) => c === "\ufffd" || (c < " " && !"\n\r\t".includes(c))).length / text.length < 0.02;
    if (printable) {
        const t = text.trimStart();
        if (/^<svg|^<\?xml[\s\S]*<svg/i.test(t)) return { label: "SVG image", ext: "svg", mime: "image/svg+xml" };
        if (/^<!doctype html|^<html/i.test(t)) return { label: "HTML document", ext: "html", mime: "text/html" };
        if (/^<\?xml/.test(t)) return { label: "XML document", ext: "xml", mime: "application/xml" };
        if (/^[[{]/.test(t)) return { label: "JSON (probably)", ext: "json", mime: "application/json" };
        if (/^BEGIN:VCALENDAR/.test(t)) return { label: "iCalendar", ext: "ics", mime: "text/calendar" };
        if (/^BEGIN:VCARD/.test(t)) return { label: "vCard contacts", ext: "vcf", mime: "text/vcard" };
        if (/^#!/.test(t)) return { label: "Script", ext: "sh", mime: "text/x-shellscript" };
        if (/^-----BEGIN /.test(t)) return { label: "PEM key or certificate", ext: "pem", mime: "application/x-pem-file" };
        return { label: "Plain text", ext: "txt", mime: "text/plain" };
    }
    return { label: "Unknown binary data", ext: "bin", mime: "application/octet-stream" };
}

function entropy(b: Uint8Array): number {
    const counts = new Array(256).fill(0);
    for (const v of b) counts[v]++;
    let h = 0;
    for (const c of counts) if (c) h -= (c / b.length) * Math.log2(c / b.length);
    return h;
}

export async function detectFileType(files: FIn[]): Promise<FOut> {
    if (!files.length) throw new Error("Choose one or more files.");
    return {
        text: files
            .map((f) => {
                const d = detectType(f.bytes);
                const ext = (/\.([^.]+)$/.exec(f.name)?.[1] ?? "").toLowerCase();
                const mismatch = ext && ext !== d.ext && !(ext === "jpeg" && d.ext === "jpg") && !(d.ext === "zip" && ["jar", "apk", "xpi", "aab"].includes(ext));
                return `${f.name}\n  Detected: ${d.label}\n  MIME: ${d.mime}\n  Usual extension: .${d.ext}${mismatch ? `\n  ⚠ The extension .${ext} does not match the content.` : ""}\n  First bytes: ${hexBytes(f.bytes.subarray(0, 16))}`;
            })
            .join("\n\n"),
    };
}

const hexBytes = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join(" ");

export async function inspectFile(files: FIn[]): Promise<FOut> {
    const f = need(files);
    const d = detectType(f.bytes);
    const sha = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", f.bytes as BufferSource)), (x) => x.toString(16).padStart(2, "0")).join("");
    const nul = f.bytes.subarray(0, 65536).filter((x) => x === 0).length;
    const text = d.mime.startsWith("text/") || d.ext === "json" || d.ext === "svg";
    const lines = text ? strFromU8(f.bytes).split(/\r\n|\r|\n/).length : 0;
    return {
        text: [
            `Name: ${f.name}`,
            `Size: ${f.bytes.length.toLocaleString("en-US")} bytes (${kb(f.bytes.length)})`,
            `Browser type: ${f.type || "unknown"}`,
            `Detected: ${d.label} (${d.mime})`,
            `SHA-256: ${sha}`,
            `Entropy: ${entropy(f.bytes.subarray(0, 1 << 20)).toFixed(3)} bits/byte${entropy(f.bytes.subarray(0, 1 << 20)) > 7.5 ? " (compressed or encrypted)" : ""}`,
            text ? `Lines: ${lines.toLocaleString("en-US")}` : `Null bytes in first 64 KB: ${nul}`,
            text ? `Line endings: ${describeEol(strFromU8(f.bytes.subarray(0, 1 << 20)))}` : "",
            text ? `BOM: ${bomOf(f.bytes)?.name ?? "none"}` : "",
            "",
            hexDump(f.bytes.subarray(0, 256), 0),
        ]
            .filter((l, i, a) => l || a[i - 1])
            .join("\n"),
    };
}

/* ---------- hex ---------- */

export function hexDump(b: Uint8Array, offset = 0, width = 16): string {
    const lines: string[] = [];
    for (let o = 0; o < b.length; o += width) {
        const row = b.subarray(o, o + width);
        const hex = Array.from(row, (x) => x.toString(16).padStart(2, "0"));
        const mid = width / 2;
        const hexStr = [...hex.slice(0, mid), "", ...hex.slice(mid)].join(" ").padEnd(width * 3 + 1);
        const ascii = Array.from(row, (x) => (x >= 32 && x < 127 ? String.fromCharCode(x) : ".")).join("");
        lines.push(`${(offset + o).toString(16).padStart(8, "0")}  ${hexStr} |${ascii}|`);
    }
    return lines.join("\n");
}

export async function hexView(files: FIn[], fields: Fields = {}): Promise<FOut> {
    const f = need(files);
    const start = Math.max(0, parseInt(fields.offset || "0", /^0x/i.test(fields.offset ?? "") ? 16 : 10) || 0);
    const length = Math.max(16, Math.min(65536, Number(fields.length) || 4096));
    const width = fields.width === "32" ? 32 : fields.width === "8" ? 8 : 16;
    if (start >= f.bytes.length) throw new Error(`The file is only ${f.bytes.length} bytes long.`);
    const slice = f.bytes.subarray(start, start + length);
    const dump = hexDump(slice, start, width);
    return { text: `${f.name}: bytes ${start}–${start + slice.length - 1} of ${f.bytes.length}\n\n${dump}`, files: [{ name: `${stem(f.name)}-hex.txt`, bytes: strToU8(dump), mime: "text/plain" }] };
}

/* ---------- BOM, line endings, encodings ---------- */

const BOMS: { name: string; bytes: number[] }[] = [
    { name: "UTF-8", bytes: [0xef, 0xbb, 0xbf] },
    { name: "UTF-32 LE", bytes: [0xff, 0xfe, 0, 0] },
    { name: "UTF-32 BE", bytes: [0, 0, 0xfe, 0xff] },
    { name: "UTF-16 LE", bytes: [0xff, 0xfe] },
    { name: "UTF-16 BE", bytes: [0xfe, 0xff] },
];

export function bomOf(b: Uint8Array) {
    return BOMS.find((x) => x.bytes.every((v, i) => b[i] === v)) ?? null;
}

export async function removeBom(files: FIn[], fields: Fields = {}): Promise<FOut> {
    if (!files.length) throw new Error("Choose one or more text files.");
    const add = fields.mode === "add";
    const out = files.map((f) => {
        const bom = bomOf(f.bytes);
        if (add) return { name: f.name, bytes: bom ? f.bytes : new Uint8Array([0xef, 0xbb, 0xbf, ...f.bytes]), mime: f.type || "text/plain", note: bom ? `already has a ${bom.name} BOM` : "UTF-8 BOM added" };
        if (bom && bom.name !== "UTF-8") return { name: f.name, bytes: strToU8(new TextDecoder(bom.name.startsWith("UTF-16") ? (bom.name.endsWith("LE") ? "utf-16le" : "utf-16be") : "utf-8").decode(f.bytes.subarray(bom.bytes.length))), mime: f.type || "text/plain", note: `${bom.name} BOM removed and converted to UTF-8` };
        return { name: f.name, bytes: bom ? f.bytes.subarray(3) : f.bytes, mime: f.type || "text/plain", note: bom ? "UTF-8 BOM removed" : "no BOM found, unchanged" };
    });
    return { text: out.map((o) => `${o.name}: ${o.note}`).join("\n"), files: bundle(out.filter((o) => !o.note.includes("unchanged") && !o.note.startsWith("already")).map(({ name, bytes, mime }) => ({ name, bytes, mime })), "no-bom.zip") };
}

function describeEol(s: string): string {
    const crlf = (s.match(/\r\n/g) ?? []).length, lf = (s.match(/(?<!\r)\n/g) ?? []).length, cr = (s.match(/\r(?!\n)/g) ?? []).length;
    const parts = [crlf && `${crlf} CRLF (Windows)`, lf && `${lf} LF (Unix)`, cr && `${cr} CR (old Mac)`].filter(Boolean);
    return parts.length ? parts.join(", ") : "none";
}

export async function convertLineEndings(files: FIn[], fields: Fields = {}): Promise<FOut> {
    if (!files.length) throw new Error("Choose one or more text files.");
    const target = fields.to === "crlf" ? "\r\n" : fields.to === "cr" ? "\r" : "\n";
    const out = files.map((f) => {
        const bom = bomOf(f.bytes)?.name === "UTF-8" ? 3 : 0;
        const text = strFromU8(f.bytes.subarray(bom));
        const next = text.replace(/\r\n|\r|\n/g, target);
        return { name: f.name, bytes: new Uint8Array([...(bom ? [0xef, 0xbb, 0xbf] : []), ...strToU8(next)]), mime: f.type || "text/plain", note: `${describeEol(text)} → ${fields.to === "crlf" ? "CRLF" : fields.to === "cr" ? "CR" : "LF"}` };
    });
    return { text: out.map((o) => `${o.name}: ${o.note}`).join("\n"), files: bundle(out.map(({ name, bytes, mime }) => ({ name, bytes, mime })), "converted.zip") };
}

export const DECODINGS = ["utf-8", "utf-16le", "utf-16be", "windows-1252", "iso-8859-1", "iso-8859-2", "iso-8859-15", "windows-1250", "windows-1251", "koi8-r", "shift_jis", "euc-jp", "iso-2022-jp", "gbk", "gb18030", "big5", "euc-kr", "windows-874", "windows-1253", "windows-1254", "windows-1255", "windows-1256", "macintosh"];

function encodeAs(text: string, enc: string): Uint8Array {
    if (enc === "utf-8") return strToU8(text);
    if (enc === "utf-16le" || enc === "utf-16be") {
        const out = new Uint8Array(text.length * 2);
        for (let i = 0; i < text.length; i++) {
            const c = text.charCodeAt(i);
            out[i * 2 + (enc === "utf-16le" ? 0 : 1)] = c & 255;
            out[i * 2 + (enc === "utf-16le" ? 1 : 0)] = c >> 8;
        }
        return out;
    }
    // Single-byte targets: build the reverse map from TextDecoder.
    const dec = new TextDecoder(enc);
    const map = new Map<string, number>();
    for (let b = 0; b < 256; b++) map.set(dec.decode(new Uint8Array([b])), b);
    const out = new Uint8Array(text.length);
    let bad = 0;
    [...text].forEach((ch, i) => {
        const v = map.get(ch);
        if (v === undefined) bad++;
        out[i] = v ?? 0x3f;
    });
    if (bad) console.warn(`${bad} characters replaced with ?`);
    return out.subarray(0, [...text].length);
}

export const ENCODINGS_OUT = ["utf-8", "utf-16le", "utf-16be", "windows-1252", "iso-8859-1", "iso-8859-2", "iso-8859-15", "windows-1250", "windows-1251", "koi8-r", "windows-1253", "windows-1254", "macintosh"];

/** Guess an encoding: valid UTF-8 first, then BOMs, then a Windows code page. */
export function guessEncoding(b: Uint8Array): string {
    const bom = bomOf(b);
    if (bom) return bom.name === "UTF-8" ? "utf-8" : bom.name.startsWith("UTF-16") ? (bom.name.endsWith("LE") ? "utf-16le" : "utf-16be") : "utf-8";
    try {
        new TextDecoder("utf-8", { fatal: true }).decode(b);
        return "utf-8";
    } catch {
        return "windows-1252";
    }
}

export async function convertEncoding(files: FIn[], fields: Fields = {}): Promise<FOut> {
    const f = need(files, "a text file");
    const from = fields.from && fields.from !== "auto" ? fields.from : guessEncoding(f.bytes);
    const to = fields.to || "utf-8";
    let text: string;
    try {
        text = new TextDecoder(from).decode(f.bytes);
    } catch {
        throw new Error(`This browser cannot read the ${from} encoding.`);
    }
    if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
    const bytes = encodeAs(text, to);
    const lost = to !== "utf-8" && !to.startsWith("utf-16") ? [...text].filter((ch) => new TextDecoder(to).decode(encodeAs(ch, to)) !== ch).length : 0;
    const withBom = fields.bom === "yes" ? (to === "utf-8" ? new Uint8Array([0xef, 0xbb, 0xbf, ...bytes]) : to === "utf-16le" ? new Uint8Array([0xff, 0xfe, ...bytes]) : to === "utf-16be" ? new Uint8Array([0xfe, 0xff, ...bytes]) : bytes) : bytes;
    return { text: `${f.name}: ${from} → ${to}, ${[...text].length.toLocaleString("en-US")} characters.${lost ? ` ${lost} characters do not exist in ${to} and became “?”.` : ""}\n\nPreview:\n${text.slice(0, 600)}`, files: [{ name: f.name, bytes: withBom, mime: `text/plain;charset=${to}` }] };
}

/* ---------- gzip, split/join, dummy files ---------- */

export async function gzipTool(files: FIn[], fields: Fields = {}): Promise<FOut> {
    if (!files.length) throw new Error("Choose a file.");
    const out: NonNullable<FOut["files"]> = [];
    const lines: string[] = [];
    for (const f of files) {
        const isGz = f.bytes[0] === 0x1f && f.bytes[1] === 0x8b;
        if ((fields.mode || "auto") === "decompress" || ((fields.mode || "auto") === "auto" && isGz)) {
            if (!isGz) throw new Error(`${f.name} is not gzip data.`);
            let data: Uint8Array;
            try {
                data = gunzipSync(f.bytes);
            } catch {
                throw new Error(`${f.name} is damaged or not gzip.`);
            }
            const name = /\.t?gz$/i.test(f.name) ? f.name.replace(/\.gz$/i, "").replace(/\.tgz$/i, ".tar") : `${f.name}.out`;
            out.push({ name, bytes: data, mime: detectType(data).mime });
            lines.push(`${f.name}: ${kb(f.bytes.length)} → ${kb(data.length)} (decompressed)`);
        } else {
            const level = Math.max(1, Math.min(9, Number(fields.level) || 9)) as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
            const data = gzipSync(f.bytes, { level, filename: f.name, mtime: Date.now() });
            out.push({ name: `${f.name}.gz`, bytes: data, mime: "application/gzip" });
            lines.push(`${f.name}: ${kb(f.bytes.length)} → ${kb(data.length)} (${((1 - data.length / Math.max(1, f.bytes.length)) * 100).toFixed(1)}% smaller)`);
        }
    }
    return { text: lines.join("\n"), files: bundle(out, "gzip.zip") };
}

export async function splitOrJoin(files: FIn[], fields: Fields = {}): Promise<FOut> {
    if (!files.length) throw new Error("Choose a file to split, or the parts to join.");
    const parts = files.filter((f) => /\.part\d+$|\.\d{3}$/i.test(f.name));
    if ((fields.mode || "auto") === "join" || (fields.mode !== "split" && parts.length >= 2)) {
        const list = (parts.length ? parts : files).slice().sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
        const total = list.reduce((s, f) => s + f.bytes.length, 0);
        const out = new Uint8Array(total);
        let o = 0;
        for (const f of list) {
            out.set(f.bytes, o);
            o += f.bytes.length;
        }
        const name = list[0].name.replace(/\.part\d+$|\.\d{3}$/i, "");
        const sha = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", out as BufferSource)).subarray(0, 8), (x) => x.toString(16).padStart(2, "0")).join("");
        return { text: `Joined ${list.length} parts in order (${list.map((f) => f.name).join(", ")}) into ${name}, ${kb(total)}. SHA-256 starts ${sha}.`, files: [{ name, bytes: out, mime: detectType(out).mime }] };
    }
    const f = files[0];
    const unit = fields.unit === "kb" ? 1024 : 1048576;
    const size = Math.round((Number(fields.size) || 10) * unit);
    if (size < 1024) throw new Error("Use a part size of at least 1 KB.");
    const count = Math.ceil(f.bytes.length / size);
    if (count < 2) throw new Error("The file is already smaller than one part.");
    if (count > 500) throw new Error("That would make more than 500 parts; use a larger part size.");
    const out = Array.from({ length: count }, (_, i) => ({ name: `${f.name}.${String(i + 1).padStart(3, "0")}`, bytes: f.bytes.slice(i * size, (i + 1) * size), mime: "application/octet-stream" }));
    return { text: `Split ${f.name} (${kb(f.bytes.length)}) into ${count} parts of up to ${kb(size)}. Choose all parts here again to join them.`, files: [{ name: `${f.name}-parts.zip`, bytes: zipSync(Object.fromEntries(out.map((p) => [p.name, [p.bytes, { level: 0 }]])) as Parameters<typeof zipSync>[0]), mime: "application/zip" }] };
}

export function dummyBytes(size: number, kind: string): Uint8Array {
    if (!(size >= 0) || size > 512 * 1048576) throw new Error("Choose a size from 0 bytes to 512 MB.");
    const out = new Uint8Array(size);
    if (kind === "random") for (let o = 0; o < size; o += 65536) crypto.getRandomValues(out.subarray(o, Math.min(size, o + 65536)));
    else if (kind === "text") {
        const line = strToU8("The quick brown fox jumps over the lazy dog. 0123456789\n");
        for (let o = 0; o < size; o++) out[o] = line[o % line.length];
    } else if (kind === "pattern") for (let o = 0; o < size; o++) out[o] = o & 255;
    return out;
}

export async function dummyFile(_files: FIn[], fields: Fields = {}): Promise<FOut> {
    const unit = { b: 1, kb: 1024, mb: 1048576 }[fields.unit || "mb"] ?? 1048576;
    const size = Math.round((Number(fields.size) || 1) * unit);
    const kind = fields.content || "zeros";
    const ext = (fields.extension || (kind === "text" ? "txt" : "bin")).replace(/^\./, "");
    const bytes = dummyBytes(size, kind);
    return { text: `${kb(size)} of ${kind} data.`, files: [{ name: `dummy-${size}.${ext}`, bytes, mime: "application/octet-stream" }] };
}

/* ---------- compare, duplicates, rename ---------- */

export function lineDiff(a: string[], b: string[]): { op: " " | "-" | "+"; line: string }[] {
    const n = a.length, m = b.length;
    if (n * m > 25_000_000) throw new Error("The files are too long to compare line by line here.");
    const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const out: { op: " " | "-" | "+"; line: string }[] = [];
    let i = 0, j = 0;
    while (i < n || j < m) {
        if (i < n && j < m && a[i] === b[j]) out.push({ op: " ", line: a[i++] }), j++;
        else if (j < m && (i >= n || dp[i][j + 1] >= dp[i + 1][j])) out.push({ op: "+", line: b[j++] });
        else out.push({ op: "-", line: a[i++] });
    }
    return out;
}

export async function compareFiles(files: FIn[]): Promise<FOut> {
    if (files.length < 2) throw new Error("Choose two files to compare.");
    const [a, b] = files;
    const ha = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", a.bytes as BufferSource)), (x) => x.toString(16).padStart(2, "0")).join("");
    const hb = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", b.bytes as BufferSource)), (x) => x.toString(16).padStart(2, "0")).join("");
    const head = [`${a.name}: ${kb(a.bytes.length)}, SHA-256 ${ha.slice(0, 16)}…`, `${b.name}: ${kb(b.bytes.length)}, SHA-256 ${hb.slice(0, 16)}…`];
    if (ha === hb) return { text: [...head, "", "The files are identical."].join("\n") };
    const isText = (x: FIn) => detectType(x.bytes).mime.startsWith("text/") || /json|xml|svg/.test(detectType(x.bytes).mime);
    if (isText(a) && isText(b)) {
        const diff = lineDiff(strFromU8(a.bytes).split(/\r?\n/), strFromU8(b.bytes).split(/\r?\n/));
        const add = diff.filter((d) => d.op === "+").length, del = diff.filter((d) => d.op === "-").length;
        const shown: string[] = [];
        diff.forEach((d, k) => {
            if (d.op !== " " || diff.slice(Math.max(0, k - 2), k + 3).some((x) => x.op !== " ")) shown.push(`${d.op} ${d.line}`);
            else if (shown[shown.length - 1] !== "…") shown.push("…");
        });
        return { text: [...head, "", `${add} lines added, ${del} lines removed.`, "", ...shown.slice(0, 2000)].join("\n") };
    }
    let first = -1, count = 0;
    const len = Math.min(a.bytes.length, b.bytes.length);
    for (let i = 0; i < len; i++) if (a.bytes[i] !== b.bytes[i]) {
        if (first < 0) first = i;
        count++;
    }
    return { text: [...head, "", `${count.toLocaleString("en-US")} differing bytes in the shared ${kb(len)}${a.bytes.length !== b.bytes.length ? `, plus ${Math.abs(a.bytes.length - b.bytes.length)} extra bytes in the longer file` : ""}.`, first >= 0 ? `First difference at offset 0x${first.toString(16)} (${first}).` : "", "", first >= 0 ? `${a.name}:\n${hexDump(a.bytes.subarray(first & ~15, (first & ~15) + 48), first & ~15)}\n\n${b.name}:\n${hexDump(b.bytes.subarray(first & ~15, (first & ~15) + 48), first & ~15)}` : ""].join("\n") };
}

export async function findDuplicates(files: FIn[]): Promise<FOut> {
    if (files.length < 2) throw new Error("Choose at least two files (or a whole folder).");
    const groups = new Map<string, FIn[]>();
    for (const f of files) {
        const h = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", f.bytes as BufferSource)), (x) => x.toString(16).padStart(2, "0")).join("");
        groups.set(h, [...(groups.get(h) ?? []), f]);
    }
    const dups = [...groups.entries()].filter(([, g]) => g.length > 1).sort((a, b) => b[1][0].bytes.length * b[1].length - a[1][0].bytes.length * a[1].length);
    const wasted = dups.reduce((s, [, g]) => s + g[0].bytes.length * (g.length - 1), 0);
    if (!dups.length) return { text: `No duplicates among ${files.length} files.` };
    const csv = ["sha256,size,file", ...dups.flatMap(([h, g]) => g.map((f) => `${h},${f.bytes.length},"${f.name.replace(/"/g, '""')}"`))].join("\n");
    return {
        text: [`${dups.length} groups of identical files; ${kb(wasted)} could be freed by keeping one copy of each.`, "", ...dups.map(([h, g]) => `${kb(g[0].bytes.length)} × ${g.length} (SHA-256 ${h.slice(0, 12)}…)\n${g.map((f) => `  ${f.name}`).join("\n")}`)].join("\n"),
        files: [{ name: "duplicates.csv", bytes: strToU8(csv), mime: "text/csv" }],
    };
}

/** Apply a rename pattern: {name} {ext} {n} {n:3} {date}; plus optional find/replace and case. */
export function renameAll(names: string[], fields: Fields): string[] {
    const pattern = fields.pattern || "{name}";
    const start = Number(fields.start ?? 1) || 1;
    const date = new Date().toISOString().slice(0, 10);
    const used = new Set<string>();
    return names.map((full, i) => {
        const base = full.split(/[\\/]/).pop()!;
        const dot = base.lastIndexOf(".");
        let name = dot > 0 ? base.slice(0, dot) : base;
        const ext = dot > 0 ? base.slice(dot + 1) : "";
        if (fields.find) {
            const re = fields.regex === "yes" ? new RegExp(fields.find, "g") : new RegExp(fields.find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
            name = name.replace(re, fields.replace ?? "");
        }
        let out = pattern.replace(/\{name\}/g, name).replace(/\{ext\}/g, ext).replace(/\{date\}/g, date).replace(/\{n(?::(\d+))?\}/g, (_, w) => String(start + i).padStart(Number(w) || 1, "0"));
        if (fields.case === "lower") out = out.toLowerCase();
        else if (fields.case === "upper") out = out.toUpperCase();
        else if (fields.case === "kebab") out = out.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
        if (fields.spaces === "underscore") out = out.replace(/\s+/g, "_");
        out = out.replace(/[\\/:*?"<>|]+/g, "_").trim() || `file-${i + 1}`;
        let final = /\{ext\}/.test(pattern) || !ext ? out : `${out}.${ext}`;
        if (fields.case === "lower" || fields.case === "kebab") final = final.toLowerCase();
        else if (fields.case === "upper") final = final.toUpperCase();
        let unique = final, k = 2;
        while (used.has(unique.toLowerCase())) unique = final.replace(/(\.[^.]+)?$/, `-${k++}$1`);
        used.add(unique.toLowerCase());
        return unique;
    });
}

export async function batchRename(files: FIn[], fields: Fields = {}): Promise<FOut> {
    if (!files.length) throw new Error("Choose the files to rename.");
    const names = renameAll(files.map((f) => f.name), fields);
    const zip: Record<string, [Uint8Array, { level: 0 }]> = {};
    names.forEach((n, i) => (zip[n] = [files[i].bytes, { level: 0 }]));
    return { text: files.map((f, i) => `${f.name} → ${names[i]}`).join("\n"), files: [{ name: "renamed-files.zip", bytes: zipSync(zip), mime: "application/zip" }] };
}

/* ---------- ZIP browsing ---------- */

export async function browseZip(files: FIn[], fields: Fields = {}): Promise<FOut> {
    const f = need(files, "a ZIP file");
    let entries: Record<string, Uint8Array>;
    try {
        entries = unzipSync(f.bytes);
    } catch {
        throw new Error("This is not a readable ZIP file (encrypted ZIPs cannot be opened here).");
    }
    const names = Object.keys(entries).filter((n) => !n.endsWith("/"));
    const filter = (fields.filter ?? "").trim().toLowerCase();
    const chosen = filter ? names.filter((n) => n.toLowerCase().includes(filter) || new RegExp(`^${filter.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".")}$`).test(n.toLowerCase())) : names;
    const total = names.reduce((s, n) => s + entries[n].length, 0);
    const tree = folderTree(names.map((n) => ({ path: n, size: entries[n].length })), { sizes: true });
    const out = chosen.map((n) => ({ name: n.split("/").pop()!, bytes: entries[n], mime: detectType(entries[n]).mime }));
    return {
        text: `${names.length} files, ${kb(total)} uncompressed (${kb(f.bytes.length)} zipped, ${((1 - f.bytes.length / Math.max(1, total)) * 100).toFixed(0)}% saved).${filter ? ` ${chosen.length} match “${filter}”.` : ""}\n\n${tree}`,
        files: filter && chosen.length ? bundle(out, "extracted.zip") : undefined,
    };
}

/* ---------- folder tools ---------- */

export interface PathSize {
    path: string;
    size: number;
}

export function folderTree(items: PathSize[], opts: { sizes?: boolean; maxDepth?: number; style?: string } = {}): string {
    interface Node {
        name: string;
        size: number;
        files: number;
        kids: Map<string, Node>;
        isFile: boolean;
    }
    const root: Node = { name: "", size: 0, files: 0, kids: new Map(), isFile: false };
    for (const it of items) {
        const parts = it.path.split(/[\\/]/).filter(Boolean);
        let node = root;
        node.size += it.size;
        node.files++;
        parts.forEach((p, i) => {
            const isFile = i === parts.length - 1;
            if (!node.kids.has(p)) node.kids.set(p, { name: p, size: 0, files: 0, kids: new Map(), isFile });
            node = node.kids.get(p)!;
            node.size += it.size;
            node.files++;
        });
    }
    const lines: string[] = [];
    const ascii = opts.style === "ascii";
    const walk = (n: Node, prefix: string, depth: number) => {
        const kids = [...n.kids.values()].sort((a, b) => Number(a.isFile) - Number(b.isFile) || a.name.localeCompare(b.name));
        kids.forEach((k, i) => {
            const last = i === kids.length - 1;
            lines.push(`${prefix}${ascii ? (last ? "`-- " : "|-- ") : last ? "└── " : "├── "}${k.name}${k.isFile ? "" : "/"}${opts.sizes ? `  (${kb(k.size)}${k.isFile ? "" : `, ${k.files} files`})` : ""}`);
            if (!k.isFile && (opts.maxDepth === undefined || depth + 1 < opts.maxDepth)) walk(k, prefix + (last ? "    " : ascii ? "|   " : "│   "), depth + 1);
        });
    };
    const top = root.kids.size === 1 && ![...root.kids.values()][0].isFile ? [...root.kids.values()][0] : root;
    if (top !== root) lines.push(`${top.name}/${opts.sizes ? `  (${kb(top.size)}, ${top.files} files)` : ""}`);
    walk(top, "", 0);
    return lines.join("\n");
}

export function folderSizes(items: PathSize[]): { byFolder: [string, number, number][]; byExt: [string, number, number][]; largest: PathSize[]; total: number } {
    const folders = new Map<string, [number, number]>(), exts = new Map<string, [number, number]>();
    let total = 0;
    for (const it of items) {
        total += it.size;
        const parts = it.path.split(/[\\/]/);
        for (let d = 1; d < parts.length; d++) {
            const k = parts.slice(0, d).join("/");
            const v = folders.get(k) ?? [0, 0];
            folders.set(k, [v[0] + it.size, v[1] + 1]);
        }
        const ext = (/\.([^./\\]+)$/.exec(it.path)?.[1] ?? "(none)").toLowerCase();
        const v = exts.get(ext) ?? [0, 0];
        exts.set(ext, [v[0] + it.size, v[1] + 1]);
    }
    return {
        byFolder: [...folders.entries()].map(([k, v]) => [k, v[0], v[1]] as [string, number, number]).sort((a, b) => b[1] - a[1]),
        byExt: [...exts.entries()].map(([k, v]) => [k, v[0], v[1]] as [string, number, number]).sort((a, b) => b[1] - a[1]),
        largest: [...items].sort((a, b) => b.size - a.size).slice(0, 25),
        total,
    };
}

export const formatSize = kb;

/* ---------- encrypted ZIP (WinZip AES-256, AE-2) ---------- */

export async function encryptedZip(files: FIn[], fields: Fields = {}): Promise<FOut> {
    if (!files.length) throw new Error("Choose the files to put in the ZIP.");
    const password = fields.password ?? "";
    if (password.length < 8) throw new Error("Use a password of at least 8 characters.");
    if (fields.confirm !== undefined && fields.confirm !== password) throw new Error("The passwords do not match.");
    const { deflateSync } = await import("fflate");
    const { getKdfWasm } = await import("@/wasm/loader");
    const kdf = await getKdfWasm();
    const enc = new TextEncoder();
    const local: Uint8Array[] = [];
    const central: Uint8Array[] = [];
    let offset = 0;
    for (const f of files) {
        const name = enc.encode(f.name.replace(/\\/g, "/"));
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const base = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
        const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-1", salt, iterations: 1000 }, base, (32 + 32 + 2) * 8));
        const hmacKey = await crypto.subtle.importKey("raw", bits.subarray(32, 64), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
        const deflated = deflateSync(f.bytes, { level: 6 });
        const ct = kdf.aesCtrLe(bits.subarray(0, 32), deflated);
        const mac = new Uint8Array(await crypto.subtle.sign("HMAC", hmacKey, ct as BufferSource)).subarray(0, 10);
        const payload = new Uint8Array([...salt, ...bits.subarray(64, 66), ...ct, ...mac]);
        const extra = new Uint8Array([0x01, 0x99, 7, 0, 2, 0, 0x41, 0x45, 3, 8, 0]);
        const header = (central: boolean) => {
            const h = new Uint8Array((central ? 46 : 30) + name.length + extra.length);
            const v = new DataView(h.buffer);
            v.setUint32(0, central ? 0x02014b50 : 0x04034b50, true);
            let p = 4;
            if (central) {
                v.setUint16(p, 51, true);
                p += 2;
            }
            v.setUint16(p, 51, true);
            v.setUint16(p + 2, 1 | 0x800, true);
            v.setUint16(p + 4, 99, true);
            v.setUint32(p + 10, 0, true);
            v.setUint32(p + 14, payload.length, true);
            v.setUint32(p + 18, f.bytes.length, true);
            v.setUint16(p + 22, name.length, true);
            v.setUint16(p + 24, extra.length, true);
            if (central) v.setUint32(42, offset, true);
            h.set(name, central ? 46 : 30);
            h.set(extra, (central ? 46 : 30) + name.length);
            return h;
        };
        const lh = header(false);
        local.push(lh, payload);
        central.push(header(true));
        offset += lh.length + payload.length;
    }
    const cdSize = central.reduce((s, c) => s + c.length, 0);
    const end = new Uint8Array(22);
    const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    const all = [...local, ...central, end];
    const out = new Uint8Array(all.reduce((s, p) => s + p.length, 0));
    let o = 0;
    for (const p of all) {
        out.set(p, o);
        o += p.length;
    }
    return { text: `${files.length} files encrypted with AES-256 (WinZip AE-2). Open it with 7-Zip, WinZip, WinRAR, Keka or The Unarchiver; Windows Explorer's built-in ZIP support cannot open AES ZIPs.`, files: [{ name: fields.name?.trim() ? `${fields.name.trim().replace(/\.zip$/i, "")}.zip` : "encrypted.zip", bytes: out, mime: "application/zip" }] };
}
