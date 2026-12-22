/** Parsers and viewers for file formats: torrents, plists, PE/ELF, APK, iCalendar, vCard, EML, Outlook MSG, ODT, DOCX, Jupyter notebooks and MIME types. */

import { strFromU8, strToU8, unzipSync } from "fflate";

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
const one = (files: FIn[], what: string) => {
    if (!files.length) throw new Error(`Choose ${what}.`);
    return files[0];
};
const size = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : n < 1073741824 ? `${(n / 1048576).toFixed(1)} MB` : `${(n / 1073741824).toFixed(2)} GB`);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ---------- bencode / torrent ---------- */

export type BValue = number | Uint8Array | BValue[] | { [k: string]: BValue };

export function bdecode(b: Uint8Array): { value: BValue; infoRange: [number, number] | null } {
    let o = 0;
    let infoRange: [number, number] | null = null;
    const read = (depth: number): BValue => {
        if (depth > 64) throw new Error("The torrent is nested too deeply.");
        const c = b[o];
        if (c === 0x69) {
            const end = b.indexOf(0x65, o);
            const v = Number(strFromU8(b.subarray(o + 1, end)));
            o = end + 1;
            return v;
        }
        if (c === 0x6c) {
            o++;
            const list: BValue[] = [];
            while (b[o] !== 0x65) {
                if (o >= b.length) throw new Error("The torrent file is truncated.");
                list.push(read(depth + 1));
            }
            o++;
            return list;
        }
        if (c === 0x64) {
            o++;
            const dict: { [k: string]: BValue } = {};
            while (b[o] !== 0x65) {
                if (o >= b.length) throw new Error("The torrent file is truncated.");
                const key = strFromU8(read(depth + 1) as Uint8Array);
                const start = o;
                dict[key] = read(depth + 1);
                if (key === "info" && depth === 0) infoRange = [start, o];
            }
            o++;
            return dict;
        }
        if (c >= 0x30 && c <= 0x39) {
            const colon = b.indexOf(0x3a, o);
            const len = Number(strFromU8(b.subarray(o, colon)));
            const v = b.subarray(colon + 1, colon + 1 + len);
            o = colon + 1 + len;
            return v;
        }
        throw new Error("This is not a valid .torrent (bencode) file.");
    };
    const value = read(0);
    return { value, infoRange };
}

const bstr = (v: BValue | undefined) => (v instanceof Uint8Array ? strFromU8(v) : v === undefined ? "" : String(v));

export async function inspectTorrent(files: FIn[]): Promise<FOut> {
    const f = one(files, "a .torrent file");
    const { value, infoRange } = bdecode(f.bytes);
    const t = value as Record<string, BValue>;
    const info = t.info as Record<string, BValue> | undefined;
    if (!info) throw new Error("This torrent has no info dictionary.");
    const hash = infoRange ? Array.from(new Uint8Array(await crypto.subtle.digest("SHA-1", f.bytes.subarray(...infoRange) as BufferSource)), (x) => x.toString(16).padStart(2, "0")).join("") : "";
    const list = info.files ? (info.files as Record<string, BValue>[]).map((x) => ({ path: (x.path as Uint8Array[]).map(bstr).join("/"), length: Number(x.length) })) : [{ path: bstr(info.name), length: Number(info.length) }];
    const total = list.reduce((s, x) => s + x.length, 0);
    const trackers = [bstr(t.announce), ...((t["announce-list"] as Uint8Array[][] | undefined) ?? []).flat().map(bstr)].filter((x, i, a) => x && a.indexOf(x) === i);
    const magnet = hash ? `magnet:?xt=urn:btih:${hash}&dn=${encodeURIComponent(bstr(info.name))}${trackers.slice(0, 5).map((tr) => `&tr=${encodeURIComponent(tr)}`).join("")}` : "";
    return {
        text: [
            `Name: ${bstr(info.name)}`,
            `Info hash (v1): ${hash}`,
            `Total size: ${size(total)} in ${list.length} file${list.length === 1 ? "" : "s"}`,
            `Piece size: ${size(Number(info["piece length"]))}, ${(info.pieces as Uint8Array).length / 20} pieces`,
            `Private: ${info.private === 1 ? "yes" : "no"}`,
            t["creation date"] ? `Created: ${new Date(Number(t["creation date"]) * 1000).toISOString()}` : "",
            t["created by"] ? `Created by: ${bstr(t["created by"])}` : "",
            t.comment ? `Comment: ${bstr(t.comment)}` : "",
            `Trackers: ${trackers.length ? trackers.join("\n  ") : "none (DHT only)"}`,
            magnet ? `\nMagnet link:\n${magnet}` : "",
            "",
            "Files:",
            ...list.slice(0, 500).map((x) => `  ${x.path}  (${size(x.length)})`),
            list.length > 500 ? `  … ${list.length - 500} more` : "",
        ]
            .filter((l) => l !== "")
            .join("\n"),
    };
}

/* ---------- plist ---------- */

export type PValue = string | number | boolean | Date | Uint8Array | PValue[] | { [k: string]: PValue } | null;

export function parseBinaryPlist(b: Uint8Array): PValue {
    const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
    const t = b.length - 32;
    const offSize = b[t + 6], refSize = b[t + 7];
    const num = Number(v.getBigUint64(t + 8)), top = Number(v.getBigUint64(t + 16)), table = Number(v.getBigUint64(t + 24));
    const uint = (o: number, n: number) => {
        let x = 0;
        for (let i = 0; i < n; i++) x = x * 256 + b[o + i];
        return x;
    };
    const offsets = Array.from({ length: num }, (_, i) => uint(table + i * offSize, offSize));
    const seen = new Set<number>();
    const obj = (ref: number): PValue => {
        if (seen.has(ref)) throw new Error("The plist has a cycle.");
        seen.add(ref);
        try {
            let o = offsets[ref];
            const marker = b[o], hi = marker >> 4, lo = marker & 15;
            const count = () => {
                if (lo !== 15) return [lo, o + 1] as const;
                const intSize = 1 << (b[o + 1] & 15);
                return [uint(o + 2, intSize), o + 2 + intSize] as const;
            };
            switch (hi) {
                case 0:
                    return lo === 8 ? false : lo === 9 ? true : null;
                case 1:
                    return lo === 3 ? Number(v.getBigInt64(o + 1)) : uint(o + 1, 1 << lo);
                case 2:
                    return lo === 2 ? v.getFloat32(o + 1) : v.getFloat64(o + 1);
                case 3:
                    return new Date(Date.UTC(2001, 0, 1) + v.getFloat64(o + 1) * 1000);
                case 4: {
                    const [n, s] = count();
                    return b.slice(s, s + n);
                }
                case 5: {
                    const [n, s] = count();
                    return String.fromCharCode(...b.subarray(s, s + n));
                }
                case 6: {
                    const [n, s] = count();
                    let str = "";
                    for (let i = 0; i < n; i++) str += String.fromCharCode(v.getUint16(s + i * 2));
                    return str;
                }
                case 8:
                    return uint(o + 1, lo + 1);
                case 10: {
                    const [n, s] = count();
                    return Array.from({ length: n }, (_, i) => obj(uint(s + i * refSize, refSize)));
                }
                case 13: {
                    const [n, s] = count();
                    const d: Record<string, PValue> = {};
                    for (let i = 0; i < n; i++) d[String(obj(uint(s + i * refSize, refSize)))] = obj(uint(s + (n + i) * refSize, refSize));
                    return d;
                }
                default:
                    o = 0;
                    return `<unsupported type 0x${marker.toString(16)}>`;
            }
        } finally {
            seen.delete(ref);
        }
    };
    return obj(top);
}

export function parseXmlPlist(xml: string): PValue {
    const tokens = [...xml.replace(/<!--[\s\S]*?-->/g, "").matchAll(/<(\/?)(\w+)(\s*\/)?>([^<]*)/g)];
    let i = tokens.findIndex((t) => t[2] === "plist") + 1;
    const decode = (s: string) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
    const val = (): PValue => {
        const [, close, tag, selfClose, text] = tokens[i++];
        if (close) throw new Error("Unexpected closing tag in plist.");
        if (selfClose) return tag === "true" ? true : tag === "false" ? false : tag === "dict" ? {} : tag === "array" ? [] : "";
        switch (tag) {
            case "string":
            case "key":
                i++;
                return decode(text);
            case "integer":
            case "real":
                i++;
                return Number(text);
            case "true":
            case "false":
                i++;
                return tag === "true";
            case "date":
                i++;
                return new Date(text.trim());
            case "data":
                i++;
                return Uint8Array.from(atob(text.replace(/\s+/g, "")), (c) => c.charCodeAt(0));
            case "array": {
                const out: PValue[] = [];
                while (!(tokens[i][1] && tokens[i][2] === "array")) out.push(val());
                i++;
                return out;
            }
            case "dict": {
                const out: Record<string, PValue> = {};
                while (!(tokens[i][1] && tokens[i][2] === "dict")) {
                    const k = String(val());
                    out[k] = val();
                }
                i++;
                return out;
            }
            default:
                throw new Error(`Unknown plist element <${tag}>.`);
        }
    };
    if (i <= 0 || i >= tokens.length) throw new Error("This is not a property list.");
    return val();
}

const toJson = (v: PValue): unknown => (v instanceof Uint8Array ? `<data ${v.length} bytes: ${btoa(String.fromCharCode(...v.subarray(0, 48)))}${v.length > 48 ? "…" : ""}>` : v instanceof Date ? v.toISOString() : Array.isArray(v) ? v.map(toJson) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, toJson(x)])) : v);

export async function viewPlist(files: FIn[]): Promise<FOut> {
    const f = one(files, "a .plist file");
    const binary = String.fromCharCode(...f.bytes.subarray(0, 6)) === "bplist";
    const value = binary ? parseBinaryPlist(f.bytes) : parseXmlPlist(strFromU8(f.bytes));
    const json = JSON.stringify(toJson(value), null, 2);
    return { text: `${binary ? "Binary" : "XML"} property list.\n\n${json.length > 200000 ? `${json.slice(0, 200000)}\n…` : json}`, files: [{ name: `${stem(f.name)}.json`, bytes: strToU8(json), mime: "application/json" }] };
}

/* ---------- PE / ELF ---------- */

const MACHINES: Record<number, string> = { 0x14c: "x86 (32-bit)", 0x8664: "x86-64", 0xaa64: "ARM64", 0x1c4: "ARM Thumb-2", 0x3: "x86", 0x3e: "x86-64", 0xb7: "AArch64", 0x28: "ARM", 0xf3: "RISC-V", 0x8: "MIPS", 0x14: "PowerPC", 0x15: "PowerPC64" };

export function inspectPe(b: Uint8Array): string[] {
    const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
    const pe = v.getUint32(0x3c, true);
    if (String.fromCharCode(...b.subarray(pe, pe + 4)) !== "PE\0\0") return ["MZ header found, but no PE signature: an old DOS executable."];
    const machine = v.getUint16(pe + 4, true), sections = v.getUint16(pe + 6, true), time = v.getUint32(pe + 8, true), optSize = v.getUint16(pe + 20, true), chars = v.getUint16(pe + 22, true);
    const opt = pe + 24, magic = v.getUint16(opt, true), is64 = magic === 0x20b;
    const subsystem = v.getUint16(opt + 68, true), dllChars = v.getUint16(opt + 70, true);
    const SUB: Record<number, string> = { 1: "Native", 2: "Windows GUI", 3: "Windows console", 9: "Windows CE", 10: "EFI application", 14: "Xbox" };
    const lines = [
        "Format: Portable Executable (Windows)",
        `Architecture: ${MACHINES[machine] ?? `0x${machine.toString(16)}`} (${is64 ? "PE32+" : "PE32"})`,
        `Type: ${chars & 0x2000 ? "DLL" : chars & 0x0002 ? "Executable" : "Object"}`,
        `Subsystem: ${SUB[subsystem] ?? subsystem}`,
        `Linker timestamp: ${time ? new Date(time * 1000).toISOString() : "not set"} (may be a reproducible-build value)`,
        `Entry point RVA: 0x${v.getUint32(opt + 16, true).toString(16)}`,
        `Image base: 0x${(is64 ? v.getBigUint64(opt + 24, true) : BigInt(v.getUint32(opt + 28, true))).toString(16)}`,
        `Security: ASLR ${dllChars & 0x40 ? "on" : "off"}, DEP ${dllChars & 0x100 ? "on" : "off"}, CFG ${dllChars & 0x4000 ? "on" : "off"}, high-entropy VA ${dllChars & 0x20 ? "on" : "off"}`,
    ];
    const dd = opt + (is64 ? 112 : 96);
    const dirs = ["Export", "Import", "Resource", "Exception", "Certificate", "Relocation", "Debug", "Architecture", "Global pointer", "TLS", "Load config", "Bound import", "IAT", "Delay import", ".NET runtime"];
    const present = dirs.filter((_, i) => v.getUint32(dd + i * 8 + 4, true) > 0);
    lines.push(`Data directories: ${present.join(", ") || "none"}`);
    if (present.includes("Certificate")) lines.push("Signed: has an Authenticode certificate table (signature not verified here)");
    if (present.includes(".NET runtime")) lines.push(".NET assembly: yes");
    const st = opt + optSize;
    lines.push("", `Sections (${sections}):`);
    for (let i = 0; i < sections; i++) {
        const o = st + i * 40;
        const name = String.fromCharCode(...b.subarray(o, o + 8)).replace(/\0+$/, "");
        const vsize = v.getUint32(o + 8, true), raw = v.getUint32(o + 16, true), c = v.getUint32(o + 36, true);
        lines.push(`  ${name.padEnd(8)} virtual ${size(vsize).padStart(9)}  raw ${size(raw).padStart(9)}  ${c & 0x20000000 ? "X" : "-"}${c & 0x40000000 ? "R" : "-"}${c & 0x80000000 ? "W" : "-"}`);
    }
    return lines;
}

export function inspectElf(b: Uint8Array): string[] {
    const is64 = b[4] === 2, le = b[5] === 1;
    const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
    const u16 = (o: number) => v.getUint16(o, le), u32 = (o: number) => v.getUint32(o, le), uN = (o: number) => (is64 ? Number(v.getBigUint64(o, le)) : u32(o));
    const TYPES: Record<number, string> = { 1: "Relocatable object", 2: "Executable", 3: "Shared object / PIE executable", 4: "Core dump" };
    const OS: Record<number, string> = { 0: "System V / Linux", 3: "Linux", 6: "Solaris", 9: "FreeBSD", 12: "OpenBSD" };
    const type = u16(16), machine = u16(18);
    const phoff = uN(is64 ? 32 : 28), shoff = uN(is64 ? 40 : 32);
    const phentsize = u16(is64 ? 54 : 42), phnum = u16(is64 ? 56 : 44), shentsize = u16(is64 ? 58 : 46), shnum = u16(is64 ? 60 : 48), shstrndx = u16(is64 ? 62 : 50);
    const lines = ["Format: ELF (Linux, Android, BSD)", `Class: ${is64 ? "64-bit" : "32-bit"}, ${le ? "little" : "big"}-endian`, `OS ABI: ${OS[b[7]] ?? b[7]}`, `Type: ${TYPES[type] ?? type}`, `Architecture: ${MACHINES[machine] ?? `0x${machine.toString(16)}`}`, `Entry point: 0x${uN(24).toString(16)}`];
    let interp = "", stack = "", relro = false;
    for (let i = 0; i < phnum; i++) {
        const o = phoff + i * phentsize;
        const pt = u32(o);
        const off = uN(o + (is64 ? 8 : 4)), filesz = uN(o + (is64 ? 32 : 16)), flags = u32(o + (is64 ? 4 : 24));
        if (pt === 3) interp = strFromU8(b.subarray(off, off + filesz)).replace(/\0+$/, "");
        if (pt === 0x6474e551) stack = flags & 1 ? "executable (no NX)" : "non-executable (NX)";
        if (pt === 0x6474e552) relro = true;
    }
    if (interp) lines.push(`Interpreter: ${interp} (dynamically linked)`);
    else lines.push("Linking: static or no interpreter");
    if (stack) lines.push(`Stack: ${stack}`);
    lines.push(`RELRO: ${relro ? "yes" : "no"}`, `PIE: ${type === 3 && interp ? "yes" : "no"}`);
    if (shoff && shnum && shstrndx < shnum) {
        const sec = (i: number) => shoff + i * shentsize;
        const strOff = uN(sec(shstrndx) + (is64 ? 24 : 16));
        const name = (n: number) => {
            const s = strOff + n;
            return strFromU8(b.subarray(s, b.indexOf(0, s)));
        };
        const names = Array.from({ length: shnum }, (_, i) => ({ n: name(u32(sec(i))), size: uN(sec(i) + (is64 ? 32 : 20)) })).filter((s) => s.n);
        lines.push(`Stripped: ${names.some((s) => s.n === ".symtab") ? "no (has symbols)" : "yes"}`, `Debug info: ${names.some((s) => s.n.startsWith(".debug")) ? "yes" : "no"}`, "", `Sections (${names.length}):`, ...names.map((s) => `  ${s.n.padEnd(22)} ${size(s.size)}`));
    }
    return lines;
}

export async function inspectBinary(files: FIn[]): Promise<FOut> {
    const f = one(files, "an .exe, .dll or ELF file");
    const b = f.bytes;
    let lines: string[];
    if (b[0] === 0x4d && b[1] === 0x5a) lines = inspectPe(b);
    else if (b[0] === 0x7f && b[1] === 0x45 && b[2] === 0x4c && b[3] === 0x46) lines = inspectElf(b);
    else throw new Error("This is not a PE (Windows) or ELF (Linux) binary.");
    const sha = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", b as BufferSource)), (x) => x.toString(16).padStart(2, "0")).join("");
    return { text: [`File: ${f.name} (${size(b.length)})`, `SHA-256: ${sha}`, ...lines].join("\n") };
}

/* ---------- Android binary XML / APK ---------- */

/** Decode Android's compiled binary XML (AndroidManifest.xml inside an APK) into text XML. */
export function decodeAxml(b: Uint8Array): string {
    const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
    if (v.getUint16(0, true) !== 0x0003) throw new Error("The manifest is not Android binary XML.");
    let strings: string[] = [];
    const out: string[] = [];
    let depth = 0;
    const ns = new Map<string, string>();
    let o = v.getUint16(2, true);
    while (o + 8 <= b.length) {
        const type = v.getUint16(o, true), headerSize = v.getUint16(o + 2, true), chunkSize = v.getUint32(o + 4, true);
        if (chunkSize < 8) break;
        if (type === 0x0001) {
            const count = v.getUint32(o + 8, true), flags = v.getUint32(o + 16, true), strStart = v.getUint32(o + 20, true);
            const utf8 = !!(flags & 0x100);
            strings = Array.from({ length: count }, (_, i) => {
                let p = o + strStart + v.getUint32(o + headerSize + i * 4, true);
                if (utf8) {
                    p += b[p] & 0x80 ? 2 : 1;
                    let len = b[p];
                    if (len & 0x80) len = ((len & 0x7f) << 8) | b[p + 1];
                    p += b[p] & 0x80 ? 2 : 1;
                    return new TextDecoder().decode(b.subarray(p, p + len));
                }
                let len = v.getUint16(p, true);
                if (len & 0x8000) {
                    len = ((len & 0x7fff) << 16) | v.getUint16(p + 2, true);
                    p += 2;
                }
                p += 2;
                let s = "";
                for (let k = 0; k < len; k++) s += String.fromCharCode(v.getUint16(p + k * 2, true));
                return s;
            });
        } else if (type === 0x0100) ns.set(strings[v.getUint32(o + 20, true)] ?? "", strings[v.getUint32(o + 16, true)] ?? "");
        else if (type === 0x0102) {
            const name = strings[v.getUint32(o + 20, true)];
            const attrStart = v.getUint16(o + 24, true), attrSize = v.getUint16(o + 26, true), count = v.getUint16(o + 28, true);
            const attrs: string[] = [];
            for (let i = 0; i < count; i++) {
                const a = o + 16 + attrStart + i * attrSize;
                const nsIdx = v.getInt32(a, true), aname = strings[v.getUint32(a + 4, true)], raw = v.getInt32(a + 8, true);
                const dtype = b[a + 15], data = v.getUint32(a + 16, true);
                const prefix = nsIdx >= 0 ? `${ns.get(strings[nsIdx]) ?? "android"}:` : "";
                let value: string;
                if (raw >= 0) value = strings[raw];
                else if (dtype === 0x03) value = strings[data];
                else if (dtype === 0x12) value = data ? "true" : "false";
                else if (dtype === 0x01) value = `@0x${data.toString(16)}`;
                else if (dtype >= 0x10 && dtype <= 0x1f) value = String(dtype === 0x11 ? `0x${data.toString(16)}` : v.getInt32(a + 16, true));
                else value = `0x${data.toString(16)}`;
                attrs.push(`${prefix}${aname}="${esc(String(value))}"`);
            }
            out.push(`${"  ".repeat(depth)}<${name}${attrs.length ? " " + attrs.join(" ") : ""}>`);
            depth++;
        } else if (type === 0x0103) {
            depth = Math.max(0, depth - 1);
            out.push(`${"  ".repeat(depth)}</${strings[v.getUint32(o + 20, true)]}>`);
        }
        o += chunkSize;
    }
    return out.join("\n");
}

export async function inspectApk(files: FIn[]): Promise<FOut> {
    const f = one(files, "an .apk file");
    let zip: Record<string, Uint8Array>;
    try {
        zip = unzipSync(f.bytes);
    } catch {
        throw new Error("This is not a readable APK (ZIP) file.");
    }
    const manifestBin = zip["AndroidManifest.xml"];
    if (!manifestBin) throw new Error("No AndroidManifest.xml found. This may be an AAB or not an APK.");
    const xml = decodeAxml(manifestBin);
    const attr = (tag: string, a: string) => new RegExp(`<${tag}\\b[^>]*\\b${a}="([^"]*)"`).exec(xml)?.[1];
    const perms = [...xml.matchAll(/<uses-permission\b[^>]*android:name="([^"]+)"/g)].map((m) => m[1]);
    const names = Object.keys(zip);
    const dex = names.filter((n) => /^classes\d*\.dex$/.test(n));
    const abis = [...new Set(names.filter((n) => n.startsWith("lib/")).map((n) => n.split("/")[1]))];
    const sig = names.filter((n) => /^META-INF\/.*\.(RSA|DSA|EC)$/i.test(n));
    const count = (tag: string) => (xml.match(new RegExp(`<${tag}\\b`, "g")) ?? []).length;
    return {
        text: [
            `Package: ${attr("manifest", "package") ?? "?"}`,
            `Version: ${attr("manifest", "android:versionName") ?? "?"} (code ${attr("manifest", "android:versionCode") ?? "?"})`,
            `Min SDK: ${attr("uses-sdk", "android:minSdkVersion") ?? "?"}, target SDK: ${attr("uses-sdk", "android:targetSdkVersion") ?? "?"}`,
            `Debuggable: ${attr("application", "android:debuggable") === "true" ? "yes" : "no"}`,
            `Components: ${count("activity")} activities, ${count("service")} services, ${count("receiver")} receivers, ${count("provider")} providers`,
            `DEX files: ${dex.length}`,
            `Native ABIs: ${abis.join(", ") || "none (pure Java/Kotlin)"}`,
            `v1 signature files: ${sig.join(", ") || "none (may use v2/v3 APK signing only)"}`,
            "",
            `Permissions (${perms.length}):`,
            ...perms.map((p) => `  ${p}`),
            "",
            "Manifest:",
            xml,
        ].join("\n"),
        files: [{ name: `${stem(f.name)}-AndroidManifest.xml`, bytes: strToU8(xml), mime: "application/xml" }],
    };
}

/* ---------- iCalendar ---------- */

export interface CalEvent {
    summary: string;
    start: string;
    end: string;
    location: string;
    description: string;
    allDay: boolean;
}

const unfold = (s: string) => s.replace(/\r?\n[ \t]/g, "");
const icsUnescape = (s: string) => s.replace(/\\n/gi, "\n").replace(/\\([,;\\])/g, "$1");
const icsEscape = (s: string) => s.replace(/\\/g, "\\\\").replace(/[,;]/g, (c) => `\\${c}`).replace(/\r?\n/g, "\\n");

function icsDate(v: string): { iso: string; allDay: boolean } {
    const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/.exec(v.trim());
    if (!m) return { iso: v, allDay: false };
    if (!m[4]) return { iso: `${m[1]}-${m[2]}-${m[3]}`, allDay: true };
    return { iso: `${m[1]}-${m[2]}-${m[3]} ${m[4]}:${m[5]}${m[7] ? " UTC" : ""}`, allDay: false };
}

export function parseIcs(text: string): CalEvent[] {
    const events: CalEvent[] = [];
    for (const block of unfold(text).split("BEGIN:VEVENT").slice(1)) {
        const body = block.split("END:VEVENT")[0];
        const get = (k: string) => {
            const m = new RegExp(`^${k}(?:;[^:\\n]*)?:(.*)$`, "m").exec(body);
            return m ? icsUnescape(m[1].trim()) : "";
        };
        const s = icsDate(get("DTSTART")), e = icsDate(get("DTEND"));
        events.push({ summary: get("SUMMARY") || "(no title)", start: s.iso, end: e.iso, location: get("LOCATION"), description: get("DESCRIPTION"), allDay: s.allDay });
    }
    return events.sort((a, b) => a.start.localeCompare(b.start));
}

const icsStamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");

export function buildIcs(events: { summary: string; start: Date; end: Date; location?: string; description?: string; allDay?: boolean }[]): string {
    const fold = (line: string) => line.match(/.{1,74}/g)!.join("\r\n ");
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Web Utils//ICS Tool//EN", "CALSCALE:GREGORIAN"];
    for (const ev of events) {
        const day = (d: Date) => d.toISOString().slice(0, 10).replace(/-/g, "");
        lines.push("BEGIN:VEVENT", `UID:${crypto.randomUUID()}@web-utils`, `DTSTAMP:${icsStamp(new Date())}`, ev.allDay ? `DTSTART;VALUE=DATE:${day(ev.start)}` : `DTSTART:${icsStamp(ev.start)}`, ev.allDay ? `DTEND;VALUE=DATE:${day(ev.end)}` : `DTEND:${icsStamp(ev.end)}`, fold(`SUMMARY:${icsEscape(ev.summary)}`));
        if (ev.location) lines.push(fold(`LOCATION:${icsEscape(ev.location)}`));
        if (ev.description) lines.push(fold(`DESCRIPTION:${icsEscape(ev.description)}`));
        lines.push("END:VEVENT");
    }
    lines.push("END:VCALENDAR");
    return lines.join("\r\n") + "\r\n";
}

const csvCell = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);

export async function icsTool(files: FIn[], fields: Fields = {}): Promise<FOut> {
    if (fields.mode === "create" || !files.length) {
        const start = new Date(`${fields.start || ""}`.replace(" ", "T"));
        if (Number.isNaN(start.getTime())) throw new Error("Enter a start like 2025-06-01 14:00 (or choose an .ics file to read).");
        const allDay = !/\d{1,2}:\d{2}/.test(fields.start ?? "");
        const end = fields.end ? new Date(fields.end.replace(" ", "T")) : new Date(start.getTime() + (allDay ? 86400000 : (Number(fields.minutes) || 60) * 60000));
        if (Number.isNaN(end.getTime()) || end <= start) throw new Error("The end must be after the start.");
        const ics = buildIcs([{ summary: fields.title || "Event", start, end, location: fields.location, description: fields.description, allDay }]);
        return { text: ics, files: [{ name: `${(fields.title || "event").replace(/[^\w-]+/g, "-").toLowerCase()}.ics`, bytes: strToU8(ics), mime: "text/calendar" }] };
    }
    const events = files.flatMap((f) => parseIcs(strFromU8(f.bytes)));
    if (!events.length) throw new Error("No events were found in this calendar file.");
    const csv = ["Summary,Start,End,All day,Location,Description", ...events.map((e) => [e.summary, e.start, e.end, e.allDay ? "yes" : "no", e.location, e.description].map(csvCell).join(","))].join("\n");
    return { text: [`${events.length} events:`, "", ...events.map((e) => `${e.start}${e.end ? ` → ${e.end}` : ""}  ${e.summary}${e.location ? ` @ ${e.location}` : ""}`)].join("\n"), files: [{ name: "events.csv", bytes: strToU8(csv), mime: "text/csv" }] };
}

/* ---------- vCard ---------- */

export interface Contact {
    name: string;
    org: string;
    title: string;
    emails: string[];
    phones: string[];
    address: string;
    url: string;
    note: string;
    birthday: string;
}

export function parseVcf(text: string): Contact[] {
    const out: Contact[] = [];
    for (const block of unfold(text).split(/BEGIN:VCARD/i).slice(1)) {
        const body = block.split(/END:VCARD/i)[0];
        const all = (k: string) => [...body.matchAll(new RegExp(`^(?:item\\d+\\.)?${k}(?:;[^:\\n]*)?:(.*)$`, "gim"))].map((m) => icsUnescape(m[1].trim()));
        const n = all("N")[0]?.split(";") ?? [];
        out.push({
            name: all("FN")[0] || [n[1], n[0]].filter(Boolean).join(" ") || "(no name)",
            org: (all("ORG")[0] ?? "").replace(/;/g, " ").trim(),
            title: all("TITLE")[0] ?? "",
            emails: all("EMAIL"),
            phones: all("TEL"),
            address: (all("ADR")[0] ?? "").split(";").filter(Boolean).join(", "),
            url: all("URL")[0] ?? "",
            note: all("NOTE")[0] ?? "",
            birthday: all("BDAY")[0] ?? "",
        });
    }
    return out;
}

export function contactsToVcf(contacts: Contact[]): string {
    return contacts
        .map((c) => {
            const parts = c.name.trim().split(/\s+/);
            const last = parts.length > 1 ? parts.pop()! : "";
            return ["BEGIN:VCARD", "VERSION:3.0", `FN:${icsEscape(c.name)}`, `N:${icsEscape(last)};${icsEscape(parts.join(" "))};;;`, c.org && `ORG:${icsEscape(c.org)}`, c.title && `TITLE:${icsEscape(c.title)}`, ...c.emails.map((e) => `EMAIL;TYPE=INTERNET:${e}`), ...c.phones.map((p) => `TEL:${p}`), c.address && `ADR:;;${icsEscape(c.address)};;;;`, c.url && `URL:${c.url}`, c.birthday && `BDAY:${c.birthday}`, c.note && `NOTE:${icsEscape(c.note)}`, "END:VCARD"].filter(Boolean).join("\r\n");
        })
        .join("\r\n");
}

function parseCsvRows(text: string): string[][] {
    const rows: string[][] = [];
    let row: string[] = [], cell = "", q = false;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (q) {
            if (c === '"' && text[i + 1] === '"') (cell += '"'), i++;
            else if (c === '"') q = false;
            else cell += c;
        } else if (c === '"') q = true;
        else if (c === ",") row.push(cell), (cell = "");
        else if (c === "\n" || c === "\r") {
            if (c === "\r" && text[i + 1] === "\n") i++;
            row.push(cell);
            rows.push(row);
            (row = []), (cell = "");
        } else cell += c;
    }
    if (cell || row.length) row.push(cell), rows.push(row);
    return rows.filter((r) => r.some((x) => x.trim()));
}

export async function vcfConvert(files: FIn[]): Promise<FOut> {
    const f = one(files, "a .vcf or .csv contacts file");
    const text = strFromU8(f.bytes);
    if (/BEGIN:VCARD/i.test(text)) {
        const contacts = parseVcf(text);
        const csv = ["Name,Organization,Title,Email,Phone,Address,Website,Birthday,Note", ...contacts.map((c) => [c.name, c.org, c.title, c.emails.join("; "), c.phones.join("; "), c.address, c.url, c.birthday, c.note].map(csvCell).join(","))].join("\n");
        return { text: `${contacts.length} contacts converted to CSV.\n\n${contacts.slice(0, 30).map((c) => `${c.name}${c.emails[0] ? ` <${c.emails[0]}>` : ""}${c.phones[0] ? `  ${c.phones[0]}` : ""}`).join("\n")}`, files: [{ name: `${stem(f.name)}.csv`, bytes: strToU8("\ufeff" + csv), mime: "text/csv" }] };
    }
    const rows = parseCsvRows(text.replace(/^\ufeff/, ""));
    if (rows.length < 2) throw new Error("The CSV needs a header row and at least one contact.");
    const head = rows[0].map((h) => h.toLowerCase());
    const col = (...keys: string[]) => head.findIndex((h) => keys.some((k) => h.includes(k)));
    const ci = { name: col("name", "full"), first: col("first", "given"), last: col("last", "family", "surname"), org: col("org", "company"), title: col("title", "job"), email: col("mail"), phone: col("phone", "mobile", "tel"), address: col("address", "street"), url: col("web", "url", "site"), note: col("note"), bday: col("birth") };
    const contacts: Contact[] = rows.slice(1).map((r) => ({
        name: (ci.name >= 0 && !head[ci.name].includes("first") && !head[ci.name].includes("last") ? r[ci.name] : [r[ci.first], r[ci.last]].filter(Boolean).join(" ")) || "(no name)",
        org: r[ci.org] ?? "",
        title: r[ci.title] ?? "",
        emails: (r[ci.email] ?? "").split(/[;,]\s*/).filter(Boolean),
        phones: (r[ci.phone] ?? "").split(/;\s*/).filter(Boolean),
        address: r[ci.address] ?? "",
        url: r[ci.url] ?? "",
        note: r[ci.note] ?? "",
        birthday: r[ci.bday] ?? "",
    }));
    return { text: `${contacts.length} contacts converted to vCard 3.0.`, files: [{ name: `${stem(f.name)}.vcf`, bytes: strToU8(contactsToVcf(contacts)), mime: "text/vcard" }] };
}

/* ---------- EML ---------- */

function decodeWords(s: string): string {
    return s.replace(/=\?([^?]+)\?([bq])\?([^?]*)\?=/gi, (_, cs, enc, data) => {
        const bytes = enc.toLowerCase() === "b" ? Uint8Array.from(atob(data), (c) => c.charCodeAt(0)) : qpBytes(data.replace(/_/g, " "));
        try {
            return new TextDecoder(cs).decode(bytes);
        } catch {
            return new TextDecoder().decode(bytes);
        }
    }).replace(/\?=\s+=\?/g, "");
}

function qpBytes(s: string): Uint8Array {
    const clean = s.replace(/=\r?\n/g, "");
    const out: number[] = [];
    for (let i = 0; i < clean.length; i++) {
        if (clean[i] === "=" && /^[0-9a-f]{2}$/i.test(clean.slice(i + 1, i + 3))) {
            out.push(parseInt(clean.slice(i + 1, i + 3), 16));
            i += 2;
        } else out.push(clean.charCodeAt(i) & 255);
    }
    return new Uint8Array(out);
}

interface MimePart {
    headers: Record<string, string>;
    body: Uint8Array;
}

function splitHeaders(raw: string): { headers: Record<string, string>; body: string } {
    const idx = raw.search(/\r?\n\r?\n/);
    const head = (idx < 0 ? raw : raw.slice(0, idx)).replace(/\r?\n[ \t]+/g, " ");
    const headers: Record<string, string> = {};
    for (const line of head.split(/\r?\n/)) {
        const m = /^([\w-]+):\s*(.*)$/.exec(line);
        if (m && !(m[1].toLowerCase() in headers)) headers[m[1].toLowerCase()] = m[2];
    }
    return { headers, body: idx < 0 ? "" : raw.slice(idx).replace(/^\r?\n\r?\n/, "") };
}

function partsOf(raw: string, depth = 0): MimePart[] {
    const { headers, body } = splitHeaders(raw);
    const ct = headers["content-type"] ?? "text/plain";
    const boundary = /boundary="?([^";]+)"?/i.exec(ct)?.[1];
    if (/^multipart\//i.test(ct) && boundary && depth < 10) {
        return body
            .split(`--${boundary}`)
            .slice(1)
            .filter((p) => !p.startsWith("--"))
            .flatMap((p) => partsOf(p.replace(/^\r?\n/, ""), depth + 1));
    }
    const te = (headers["content-transfer-encoding"] ?? "").toLowerCase();
    const bytes = te === "base64" ? Uint8Array.from(atob(body.replace(/[^A-Za-z0-9+/=]/g, "")), (c) => c.charCodeAt(0)) : te === "quoted-printable" ? qpBytes(body) : Uint8Array.from(body, (c) => c.charCodeAt(0) & 255);
    return [{ headers, body: bytes }];
}

const charsetOf = (ct: string) => /charset="?([^";]+)"?/i.exec(ct)?.[1] ?? "utf-8";
const textOf = (p: MimePart) => {
    try {
        return new TextDecoder(charsetOf(p.headers["content-type"] ?? "")).decode(p.body);
    } catch {
        return new TextDecoder().decode(p.body);
    }
};
const htmlToText = (h: string) => h.replace(/<(script|style|head)[\s\S]*?<\/\1>/gi, "").replace(/<br\s*\/?>|<\/p>|<\/div>|<\/tr>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\n{3,}/g, "\n\n").trim();

export async function viewEml(files: FIn[]): Promise<FOut> {
    const f = one(files, "an .eml email file");
    const raw = new TextDecoder("latin1").decode(f.bytes);
    const { headers } = splitHeaders(raw);
    if (!headers.from && !headers.subject) throw new Error("This does not look like an email (.eml) file.");
    const parts = partsOf(raw);
    const plain = parts.find((p) => /^text\/plain/i.test(p.headers["content-type"] ?? "text/plain") && !/attachment/i.test(p.headers["content-disposition"] ?? ""));
    const html = parts.find((p) => /^text\/html/i.test(p.headers["content-type"] ?? ""));
    const attachments = parts.filter((p) => /attachment|inline/i.test(p.headers["content-disposition"] ?? "") || /name=/i.test(p.headers["content-type"] ?? "")).filter((p) => p !== plain && p !== html);
    const fname = (p: MimePart, i: number) => decodeWords(/filename\*?="?([^";]+)"?/i.exec(p.headers["content-disposition"] ?? "")?.[1] ?? /name="?([^";]+)"?/i.exec(p.headers["content-type"] ?? "")?.[1] ?? `attachment-${i + 1}`).replace(/^utf-8''/i, "");
    const body = plain ? textOf(plain) : html ? htmlToText(textOf(html)) : "(no text body)";
    const route = [...raw.matchAll(/^Received:\s*from\s+([^\s]+)/gim)].map((m) => m[1]).slice(0, 10);
    const auth = headers["authentication-results"] ?? "";
    return {
        text: [
            `From: ${decodeWords(headers.from ?? "")}`,
            `To: ${decodeWords(headers.to ?? "")}`,
            headers.cc ? `Cc: ${decodeWords(headers.cc)}` : "",
            `Subject: ${decodeWords(headers.subject ?? "")}`,
            `Date: ${headers.date ?? ""}`,
            auth ? `Authentication: ${["spf", "dkim", "dmarc"].map((k) => `${k.toUpperCase()} ${new RegExp(`${k}=(\\w+)`, "i").exec(auth)?.[1] ?? "?"}`).join(", ")}` : "",
            route.length ? `Relayed via: ${route.join(" ← ")}` : "",
            attachments.length ? `Attachments: ${attachments.map((p, i) => `${fname(p, i)} (${size(p.body.length)})`).join(", ")}` : "",
            "",
            body.slice(0, 50000),
        ]
            .filter((l, i, a) => l || (a[i - 1] && i > 0))
            .join("\n"),
        files: [...(html ? [{ name: `${stem(f.name)}.html`, bytes: strToU8(textOf(html).replace(/<script[\s\S]*?<\/script>/gi, "")), mime: "text/html" }] : []), ...attachments.slice(0, 11).map((p, i) => ({ name: fname(p, i), bytes: p.body, mime: (p.headers["content-type"] ?? "application/octet-stream").split(";")[0] }))],
    };
}

/* ---------- Outlook MSG (OLE compound file) ---------- */

export function readCfb(b: Uint8Array): Map<string, Uint8Array> {
    const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
    if (v.getUint32(0, true) !== 0xe011cfd0) throw new Error("This is not an OLE compound file (Outlook .msg).");
    const secShift = v.getUint16(30, true), miniShift = v.getUint16(32, true);
    const sec = 1 << secShift, mini = 1 << miniShift;
    const dirStart = v.getUint32(48, true), miniCutoff = v.getUint32(56, true), miniFatStart = v.getUint32(60, true), difatStart = v.getUint32(68, true), difatCount = v.getUint32(72, true);
    const off = (s: number) => (s + 1) * sec;
    const difat: number[] = [];
    for (let i = 0; i < 109; i++) difat.push(v.getUint32(76 + i * 4, true));
    let d = difatStart;
    for (let k = 0; k < difatCount && d < 0xfffffffa; k++) {
        for (let i = 0; i < sec / 4 - 1; i++) difat.push(v.getUint32(off(d) + i * 4, true));
        d = v.getUint32(off(d) + sec - 4, true);
    }
    const fat: number[] = [];
    for (const s of difat) if (s < 0xfffffffa) for (let i = 0; i < sec / 4; i++) fat.push(v.getUint32(off(s) + i * 4, true));
    const chain = (start: number, table: number[]) => {
        const out: number[] = [];
        for (let s = start; s < 0xfffffffa && out.length < table.length + 1; s = table[s]) out.push(s);
        return out;
    };
    const readChain = (start: number) => {
        const c = chain(start, fat);
        const out = new Uint8Array(c.length * sec);
        c.forEach((s, i) => out.set(b.subarray(off(s), off(s) + sec), i * sec));
        return out;
    };
    const dir = readChain(dirStart);
    const dv = new DataView(dir.buffer);
    const entries = Array.from({ length: dir.length / 128 }, (_, i) => {
        const o = i * 128, nameLen = dv.getUint16(o + 64, true);
        let name = "";
        for (let k = 0; k < Math.max(0, nameLen / 2 - 1); k++) name += String.fromCharCode(dv.getUint16(o + k * 2, true));
        return { name, type: dir[o + 66], left: dv.getUint32(o + 68, true), right: dv.getUint32(o + 72, true), child: dv.getUint32(o + 76, true), start: dv.getUint32(o + 116, true), size: dv.getUint32(o + 120, true) };
    });
    const root = entries[0];
    const miniStream = readChain(root.start);
    const miniFat: number[] = [];
    if (miniFatStart < 0xfffffffa) {
        const m = readChain(miniFatStart);
        const mv = new DataView(m.buffer);
        for (let i = 0; i < m.length / 4; i++) miniFat.push(mv.getUint32(i * 4, true));
    }
    const data = (e: (typeof entries)[number]) => {
        if (e.size < miniCutoff) {
            const c = chain(e.start, miniFat);
            const out = new Uint8Array(c.length * mini);
            c.forEach((s, i) => out.set(miniStream.subarray(s * mini, s * mini + mini), i * mini));
            return out.subarray(0, e.size);
        }
        return readChain(e.start).subarray(0, e.size);
    };
    const out = new Map<string, Uint8Array>();
    const walk = (id: number, path: string, depth: number) => {
        if (id >= entries.length || id === 0xffffffff || depth > 32) return;
        const e = entries[id];
        walk(e.left, path, depth + 1);
        walk(e.right, path, depth + 1);
        const p = path ? `${path}/${e.name}` : e.name;
        if (e.type === 2) out.set(p, data(e));
        else if (e.type === 1) walk(e.child, p, depth + 1);
    };
    walk(root.child, "", 0);
    return out;
}

export async function viewMsg(files: FIn[]): Promise<FOut> {
    const f = one(files, "an Outlook .msg file");
    const streams = readCfb(f.bytes);
    const prop = (id: string, prefix = "") => {
        const uni = streams.get(`${prefix}__substg1.0_${id}001F`);
        if (uni) return new TextDecoder("utf-16le").decode(uni).replace(/\0+$/, "");
        const ansi = streams.get(`${prefix}__substg1.0_${id}001E`);
        return ansi ? new TextDecoder("windows-1252").decode(ansi).replace(/\0+$/, "") : "";
    };
    const subject = prop("0037"), from = prop("0C1A") || prop("0042"), fromAddr = prop("5D01") || prop("0C1F"), to = prop("0E04"), cc = prop("0E03"), body = prop("1000");
    const htmlBin = streams.get("__substg1.0_10130102");
    const headers = prop("007D");
    const date = /^Date:\s*(.*)$/im.exec(headers)?.[1] ?? "";
    const attachDirs = [...new Set([...streams.keys()].filter((k) => k.startsWith("__attach_version1.0_")).map((k) => k.split("/")[0]))];
    const attachments = attachDirs.map((dir, i) => ({ name: prop("3707", `${dir}/`) || prop("3704", `${dir}/`) || `attachment-${i + 1}`, bytes: streams.get(`${dir}/__substg1.0_37010102`) ?? new Uint8Array() })).filter((a) => a.bytes.length);
    if (!subject && !body && !from) throw new Error("No message properties were found in this .msg file.");
    return {
        text: [`From: ${from}${fromAddr ? ` <${fromAddr}>` : ""}`, `To: ${to}`, cc ? `Cc: ${cc}` : "", `Subject: ${subject}`, date ? `Date: ${date}` : "", attachments.length ? `Attachments: ${attachments.map((a) => `${a.name} (${size(a.bytes.length)})`).join(", ")}` : "", "", body || (htmlBin ? htmlToText(new TextDecoder().decode(htmlBin)) : "(no text body)")].filter((l, i, a) => l || a[i - 1]).join("\n"),
        files: [...(htmlBin ? [{ name: `${stem(f.name)}.html`, bytes: htmlBin, mime: "text/html" }] : []), ...attachments.slice(0, 11).map((a) => ({ name: a.name, bytes: a.bytes, mime: "application/octet-stream" }))],
    };
}

/* ---------- ODT and DOCX viewers ---------- */

export function odtToHtml(bytes: Uint8Array): { html: string; text: string; title: string } {
    let zip: Record<string, Uint8Array>;
    try {
        zip = unzipSync(bytes);
    } catch {
        throw new Error("This is not an ODT (OpenDocument) file.");
    }
    const xml = zip["content.xml"] ? strFromU8(zip["content.xml"]) : "";
    if (!xml) throw new Error("This OpenDocument file has no content.xml.");
    const meta = zip["meta.xml"] ? strFromU8(zip["meta.xml"]) : "";
    const title = /<dc:title>([\s\S]*?)<\/dc:title>/.exec(meta)?.[1] ?? "";
    const body = /<office:text[^>]*>([\s\S]*)<\/office:text>/.exec(xml)?.[1] ?? xml;
    const html = body
        .replace(/<text:h[^>]*text:outline-level="(\d)"[^>]*>([\s\S]*?)<\/text:h>/g, (_, l, t) => `<h${Math.min(6, Number(l))}>${t}</h${Math.min(6, Number(l))}>`)
        .replace(/<text:p[^>]*\/>/g, "<p></p>")
        .replace(/<text:p[^>]*>/g, "<p>")
        .replace(/<\/text:p>/g, "</p>")
        .replace(/<text:list[^>]*>/g, "<ul>")
        .replace(/<\/text:list>/g, "</ul>")
        .replace(/<text:list-item[^>]*>/g, "<li>")
        .replace(/<\/text:list-item>/g, "</li>")
        .replace(/<table:table-row[^>]*>/g, "<tr>")
        .replace(/<\/table:table-row>/g, "</tr>")
        .replace(/<table:table-cell[^>]*>/g, "<td>")
        .replace(/<\/table:table-cell>/g, "</td>")
        .replace(/<table:table [^>]*>/g, "<table>")
        .replace(/<\/table:table>/g, "</table>")
        .replace(/<text:line-break\/>/g, "<br>")
        .replace(/<text:tab\/>/g, "\t")
        .replace(/<text:s(?: text:c="(\d+)")?\/>/g, (_, n) => " ".repeat(Number(n) || 1))
        .replace(/<text:a [^>]*xlink:href="([^"]*)"[^>]*>/g, '<a href="$1">')
        .replace(/<\/text:a>/g, "</a>")
        .replace(/<(?!\/?(h\d|p|ul|li|tr|td|table|br|a)\b)[^>]+>/g, "");
    return { html, text: htmlToText(html), title };
}

const viewerPage = (title: string, body: string) => `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><style>body{max-width:48rem;margin:2rem auto;padding:0 1rem;font:16px/1.6 system-ui,sans-serif}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px 8px}img{max-width:100%}</style></head><body>\n${body}\n</body></html>\n`;

export async function viewOdt(files: FIn[]): Promise<FOut> {
    const f = one(files, "an .odt file");
    const r = odtToHtml(f.bytes);
    return { text: `${r.title ? `${r.title}\n\n` : ""}${r.text.slice(0, 100000)}`, files: [{ name: `${stem(f.name)}.html`, bytes: strToU8(viewerPage(r.title || stem(f.name), r.html)), mime: "text/html" }] };
}

export async function viewDocx(files: FIn[]): Promise<FOut> {
    const f = one(files, "a .docx file");
    const { docxBytesToMarkdown } = await import("@/lib/docx-markdown");
    const { markdownToHtml } = await import("@/lib/pdf/edit");
    const md = docxBytesToMarkdown(f.bytes);
    const words = md.split(/\s+/).filter((w) => /\w/.test(w)).length;
    return { text: `${words.toLocaleString("en-US")} words.\n\n${md.slice(0, 100000)}`, files: [{ name: `${stem(f.name)}.html`, bytes: strToU8(viewerPage(stem(f.name), markdownToHtml(md))), mime: "text/html" }, { name: `${stem(f.name)}.md`, bytes: strToU8(md), mime: "text/markdown" }] };
}

/* ---------- Jupyter notebooks ---------- */

interface NbCell {
    cell_type: string;
    source: string | string[];
    outputs?: { output_type: string; text?: string | string[]; data?: Record<string, string | string[]>; ename?: string; evalue?: string }[];
    execution_count?: number | null;
}

const joinSrc = (s: string | string[] | undefined) => (Array.isArray(s) ? s.join("") : (s ?? ""));

export function notebookToHtml(nb: { cells?: NbCell[]; metadata?: { kernelspec?: { display_name?: string }; language_info?: { name?: string } } }, title: string): { html: string; summary: string } {
    const cells = nb.cells ?? [];
    if (!Array.isArray(cells)) throw new Error("This notebook has no cells (nbformat 4 is required).");
    const { markdownToHtmlSync } = { markdownToHtmlSync: (md: string) => md.split(/\n{2,}/).map((p) => (/^#{1,6}\s/.test(p) ? `<h${p.match(/^#+/)![0].length}>${esc(p.replace(/^#+\s*/, ""))}</h${p.match(/^#+/)![0].length}>` : `<p>${esc(p).replace(/\n/g, "<br>")}</p>`)).join("") };
    const parts = cells.map((c) => {
        if (c.cell_type === "markdown") return `<section class="md">${markdownToHtmlSync(joinSrc(c.source))}</section>`;
        if (c.cell_type !== "code") return `<pre>${esc(joinSrc(c.source))}</pre>`;
        const outs = (c.outputs ?? []).map((o) => {
            if (o.output_type === "stream") return `<pre class="out">${esc(joinSrc(o.text))}</pre>`;
            if (o.output_type === "error") return `<pre class="err">${esc(`${o.ename}: ${o.evalue}`)}</pre>`;
            const d = o.data ?? {};
            if (d["image/png"]) return `<img alt="output" src="data:image/png;base64,${joinSrc(d["image/png"]).replace(/\s/g, "")}">`;
            if (d["image/jpeg"]) return `<img alt="output" src="data:image/jpeg;base64,${joinSrc(d["image/jpeg"]).replace(/\s/g, "")}">`;
            if (d["image/svg+xml"]) return `<div>${joinSrc(d["image/svg+xml"]).replace(/<script[\s\S]*?<\/script>/gi, "")}</div>`;
            if (d["text/html"]) return `<div class="html">${joinSrc(d["text/html"]).replace(/<script[\s\S]*?<\/script>/gi, "").replace(/\son\w+="[^"]*"/gi, "")}</div>`;
            if (d["text/plain"]) return `<pre class="out">${esc(joinSrc(d["text/plain"]))}</pre>`;
            return "";
        });
        return `<section class="code"><div class="in">In [${c.execution_count ?? " "}]:</div><pre>${esc(joinSrc(c.source))}</pre>${outs.join("")}</section>`;
    });
    const lang = nb.metadata?.kernelspec?.display_name ?? nb.metadata?.language_info?.name ?? "unknown kernel";
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{max-width:60rem;margin:2rem auto;padding:0 1rem;font:15px/1.55 system-ui,sans-serif}pre{background:#f6f8fa;padding:.75rem;border-radius:6px;overflow:auto}.out{background:#fff;border-left:3px solid #ddd}.err{background:#fff0f0;color:#a00}.in{color:#888;font:12px monospace}section{margin:1rem 0}img{max-width:100%}</style></head><body><h1>${esc(title)}</h1><p>${esc(lang)}</p>${parts.join("\n")}</body></html>`;
    const code = cells.filter((c) => c.cell_type === "code").length;
    return { html, summary: `${cells.length} cells (${code} code, ${cells.length - code} text), kernel: ${lang}.` };
}

export async function viewNotebook(files: FIn[]): Promise<FOut> {
    const f = one(files, "an .ipynb notebook");
    let nb: Parameters<typeof notebookToHtml>[0];
    try {
        nb = JSON.parse(strFromU8(f.bytes));
    } catch {
        throw new Error("This notebook is not valid JSON.");
    }
    const { html, summary } = notebookToHtml(nb, stem(f.name));
    const code = (nb.cells ?? []).filter((c) => c.cell_type === "code").map((c) => joinSrc(c.source)).join("\n\n# %%\n\n");
    return { text: `${summary}\n\nThe HTML file shows the notebook with its saved outputs; nothing is executed.`, files: [{ name: `${stem(f.name)}.html`, bytes: strToU8(html), mime: "text/html" }, { name: `${stem(f.name)}.py`, bytes: strToU8(code), mime: "text/x-python" }] };
}

/* ---------- MIME types ---------- */

export const MIME_TYPES: Record<string, string> = {
    html: "text/html", htm: "text/html", css: "text/css", js: "text/javascript", mjs: "text/javascript", json: "application/json", xml: "application/xml", txt: "text/plain", csv: "text/csv", tsv: "text/tab-separated-values", md: "text/markdown", ics: "text/calendar", vcf: "text/vcard", yaml: "application/yaml", yml: "application/yaml",
    png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", avif: "image/avif", svg: "image/svg+xml", ico: "image/x-icon", bmp: "image/bmp", tif: "image/tiff", tiff: "image/tiff", heic: "image/heic", heif: "image/heif",
    mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg", oga: "audio/ogg", opus: "audio/opus", m4a: "audio/mp4", aac: "audio/aac", flac: "audio/flac", mid: "audio/midi", midi: "audio/midi", weba: "audio/webm",
    mp4: "video/mp4", m4v: "video/mp4", webm: "video/webm", mov: "video/quicktime", mkv: "video/x-matroska", avi: "video/x-msvideo", ogv: "video/ogg", ts: "video/mp2t", "3gp": "video/3gpp",
    pdf: "application/pdf", zip: "application/zip", gz: "application/gzip", tar: "application/x-tar", "7z": "application/x-7z-compressed", rar: "application/vnd.rar", bz2: "application/x-bzip2", xz: "application/x-xz",
    doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xls: "application/vnd.ms-excel", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", ppt: "application/vnd.ms-powerpoint", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation", odt: "application/vnd.oasis.opendocument.text", ods: "application/vnd.oasis.opendocument.spreadsheet", odp: "application/vnd.oasis.opendocument.presentation", rtf: "application/rtf", epub: "application/epub+zip",
    woff: "font/woff", woff2: "font/woff2", ttf: "font/ttf", otf: "font/otf", wasm: "application/wasm", apk: "application/vnd.android.package-archive", exe: "application/vnd.microsoft.portable-executable", msi: "application/x-msi", dmg: "application/x-apple-diskimage", deb: "application/vnd.debian.binary-package", jar: "application/java-archive", sqlite: "application/vnd.sqlite3",
    eml: "message/rfc822", msg: "application/vnd.ms-outlook", torrent: "application/x-bittorrent", ipynb: "application/x-ipynb+json", webmanifest: "application/manifest+json", pem: "application/x-pem-file", crt: "application/x-x509-ca-cert", gpx: "application/gpx+xml", kml: "application/vnd.google-earth.kml+xml", geojson: "application/geo+json", parquet: "application/vnd.apache.parquet",
};

export function lookupMime(query: string): string {
    const q = query.trim().toLowerCase().replace(/^\*?\./, "");
    if (!q) throw new Error("Type a file extension (like .webp) or a MIME type (like image/png).");
    if (q.includes("/")) {
        const exts = Object.entries(MIME_TYPES).filter(([, m]) => m === q || m.startsWith(q)).map(([e]) => `.${e}`);
        return exts.length ? `${q}\nExtensions: ${exts.join(", ")}` : `No common extension is registered for ${q}.`;
    }
    const lines = q.split(/[\s,]+/).filter(Boolean).map((e) => `.${e}  →  ${MIME_TYPES[e] ?? "unknown (use application/octet-stream)"}`);
    return lines.join("\n");
}

export function mimeLookupTool(fields: Fields): string {
    return lookupMime(fields.query ?? "");
}
