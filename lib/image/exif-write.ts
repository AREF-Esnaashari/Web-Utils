/** Write a fresh EXIF block into a JPEG (without re-encoding the image). */

import { readImageMetadata, type MetadataValue } from "./exif";

export interface ExifFields {
    ImageDescription?: string;
    Artist?: string;
    Copyright?: string;
    Software?: string;
    DateTime?: string;
    DateTimeOriginal?: string;
    Make?: string;
    Model?: string;
    Orientation?: number;
}

const IFD0: [keyof ExifFields, number][] = [["ImageDescription", 0x010e], ["Make", 0x010f], ["Model", 0x0110], ["Orientation", 0x0112], ["Software", 0x0131], ["DateTime", 0x0132], ["Artist", 0x013b], ["Copyright", 0x8298]];

/** Build a little-endian TIFF structure with IFD0 and an Exif sub-IFD for DateTimeOriginal. */
export function buildExif(fields: ExifFields): Uint8Array {
    const enc = new TextEncoder();
    const ascii = (s: string) => {
        const b = enc.encode(s.replace(/[^\x20-\x7e]/g, "?"));
        const out = new Uint8Array(b.length + 1);
        out.set(b);
        return out;
    };
    const entries0 = IFD0.filter(([k]) => fields[k] !== undefined && fields[k] !== "").map(([k, tag]) => ({ tag, value: k === "Orientation" ? Number(fields[k]) : ascii(String(fields[k])) }));
    const exifEntries = fields.DateTimeOriginal ? [{ tag: 0x9003, value: ascii(fields.DateTimeOriginal) }] : [];
    const hasExif = exifEntries.length > 0;
    const count0 = entries0.length + (hasExif ? 1 : 0);
    const ifd0Size = 2 + count0 * 12 + 4;
    const exifSize = hasExif ? 2 + exifEntries.length * 12 + 4 : 0;
    const dataStart = 8 + ifd0Size + exifSize;
    const data: number[] = [];
    const buf = new Uint8Array(dataStart + 4096);
    const v = new DataView(buf.buffer);
    buf.set([0x49, 0x49, 0x2a, 0x00, 8, 0, 0, 0]);
    const writeIfd = (at: number, list: { tag: number; value: number | Uint8Array }[], extra?: { tag: number; offset: number }) => {
        const all = [...list.map((e) => ({ ...e })), ...(extra ? [{ tag: extra.tag, value: extra.offset }] : [])].sort((a, b) => a.tag - b.tag);
        v.setUint16(at, all.length, true);
        all.forEach((e, i) => {
            const o = at + 2 + i * 12;
            v.setUint16(o, e.tag, true);
            if (typeof e.value === "number") {
                const isPointer = e.tag === 0x8769;
                v.setUint16(o + 2, isPointer ? 4 : 3, true);
                v.setUint32(o + 4, 1, true);
                if (isPointer) v.setUint32(o + 8, e.value, true);
                else v.setUint16(o + 8, e.value, true);
            } else {
                v.setUint16(o + 2, 2, true);
                v.setUint32(o + 4, e.value.length, true);
                if (e.value.length <= 4) buf.set(e.value, o + 8);
                else {
                    const off = dataStart + data.length;
                    v.setUint32(o + 8, off, true);
                    data.push(...e.value);
                    if (data.length & 1) data.push(0);
                }
            }
        });
        v.setUint32(at + 2 + all.length * 12, 0, true);
    };
    writeIfd(8, entries0, hasExif ? { tag: 0x8769, offset: 8 + ifd0Size } : undefined);
    if (hasExif) writeIfd(8 + ifd0Size, exifEntries);
    if (dataStart + data.length > buf.length) throw new Error("The EXIF text is too long.");
    buf.set(data, dataStart);
    return buf.subarray(0, dataStart + data.length);
}

/** Replace every EXIF APP1 segment in a JPEG with the given TIFF block. */
export function replaceExif(jpeg: Uint8Array, tiff: Uint8Array | null): Uint8Array {
    if (!(jpeg[0] === 0xff && jpeg[1] === 0xd8)) throw new Error("EXIF can only be edited in JPG files.");
    const parts: Uint8Array[] = [jpeg.subarray(0, 2)];
    let o = 2, inserted = false;
    const insert = () => {
        if (inserted || !tiff) return;
        const len = tiff.length + 8;
        if (len > 0xffff) throw new Error("The EXIF block is too large.");
        parts.push(new Uint8Array([0xff, 0xe1, len >> 8, len & 255, 0x45, 0x78, 0x69, 0x66, 0, 0]), tiff);
        inserted = true;
    };
    while (o + 4 <= jpeg.length && jpeg[o] === 0xff) {
        const marker = jpeg[o + 1];
        if (marker === 0xda) break;
        const len = (jpeg[o + 2] << 8) | jpeg[o + 3];
        const seg = jpeg.subarray(o, o + 2 + len);
        const isExif = marker === 0xe1 && String.fromCharCode(...jpeg.subarray(o + 4, o + 8)) === "Exif";
        // The new EXIF goes right after any JFIF (APP0) segment, as readers expect.
        if (marker !== 0xe0) insert();
        if (!isExif) parts.push(seg);
        o += 2 + len;
    }
    insert();
    parts.push(jpeg.subarray(o));
    const out = new Uint8Array(parts.reduce((s, p) => s + p.length, 0));
    let p = 0;
    for (const part of parts) {
        out.set(part, p);
        p += part.length;
    }
    return out;
}

const KEYS: (keyof ExifFields)[] = ["ImageDescription", "Artist", "Copyright", "Software", "DateTime", "DateTimeOriginal", "Make", "Model"];

export async function editExif(files: { name: string; bytes: Uint8Array; type?: string }[], fields: Record<string, string> = {}) {
    const f = files.find((x) => /\.jpe?g$/i.test(x.name) || x.type === "image/jpeg");
    if (!f) throw new Error("Choose a JPG photo.");
    const old = readImageMetadata(f.bytes);
    const str = (k: string) => (typeof old[k] === "string" ? (old[k] as string) : undefined);
    const keepOld = fields.mode !== "replace";
    const next: ExifFields = {};
    for (const k of KEYS) {
        const typed = fields[k]?.trim();
        const v = typed === "-" ? undefined : typed || (keepOld ? str(k) : undefined);
        if (v) (next as Record<string, string>)[k] = v;
    }
    const orientation = old.Orientation as MetadataValue | undefined;
    if (keepOld && typeof orientation === "number") next.Orientation = orientation;
    for (const k of ["DateTime", "DateTimeOriginal"] as const) {
        const v = next[k];
        if (v && !/^\d{4}:\d{2}:\d{2} \d{2}:\d{2}:\d{2}$/.test(v)) {
            // EXIF dates are local wall-clock time, so reformat the typed value instead of converting time zones.
            const m = /^(\d{4})[-/:](\d{2})[-/:](\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(v);
            if (!m) throw new Error(`${k} must look like 2024:05:31 14:20:00 or 2024-05-31 14:20.`);
            next[k] = `${m[1]}:${m[2]}:${m[3]} ${m[4] ?? "00"}:${m[5] ?? "00"}:${m[6] ?? "00"}`;
        }
    }
    const dropped = Object.keys(old).filter((k) => !(k in next));
    const bytes = replaceExif(f.bytes, Object.keys(next).length ? buildExif(next) : null);
    return {
        text: [`New EXIF:`, ...Object.entries(next).map(([k, v]) => `  ${k}: ${v}`), dropped.length ? `\nRemoved: ${dropped.join(", ")} (including any GPS location)` : ""].join("\n"),
        files: [{ name: f.name.replace(/(\.[^.]+)?$/, "-exif$1"), bytes, mime: "image/jpeg" }],
    };
}
