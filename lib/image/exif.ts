/** Minimal metadata reader for JPEG (EXIF/TIFF), PNG text chunks and WebP EXIF chunks. */

const TAGS: Record<number, string> = {
    0x010e: "ImageDescription", 0x010f: "Make", 0x0110: "Model", 0x0112: "Orientation", 0x011a: "XResolution", 0x011b: "YResolution",
    0x0128: "ResolutionUnit", 0x0131: "Software", 0x0132: "DateTime", 0x013b: "Artist", 0x8298: "Copyright",
    0x829a: "ExposureTime", 0x829d: "FNumber", 0x8822: "ExposureProgram", 0x8827: "ISO", 0x9000: "ExifVersion",
    0x9003: "DateTimeOriginal", 0x9004: "DateTimeDigitized", 0x9201: "ShutterSpeedValue", 0x9202: "ApertureValue",
    0x9204: "ExposureBiasValue", 0x9205: "MaxApertureValue", 0x9207: "MeteringMode", 0x9209: "Flash", 0x920a: "FocalLength",
    0xa001: "ColorSpace", 0xa002: "PixelXDimension", 0xa003: "PixelYDimension", 0xa402: "ExposureMode", 0xa403: "WhiteBalance",
    0xa405: "FocalLengthIn35mmFilm", 0xa406: "SceneCaptureType", 0xa430: "CameraOwnerName", 0xa431: "BodySerialNumber",
    0xa433: "LensMake", 0xa434: "LensModel",
};
const GPS_TAGS: Record<number, string> = { 1: "GPSLatitudeRef", 2: "GPSLatitude", 3: "GPSLongitudeRef", 4: "GPSLongitude", 5: "GPSAltitudeRef", 6: "GPSAltitude", 7: "GPSTimeStamp", 29: "GPSDateStamp" };
const SIZES: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };

export type MetadataValue = string | number | number[];

function readTiff(view: DataView, start: number, out: Record<string, MetadataValue>): void {
    const le = view.getUint16(start) === 0x4949;
    const u16 = (o: number) => view.getUint16(start + o, le);
    const u32 = (o: number) => view.getUint32(start + o, le);
    const readIfd = (offset: number, names: Record<number, string>, depth: number) => {
        if (depth > 3 || offset + 2 > view.byteLength - start) return;
        const count = u16(offset);
        for (let i = 0; i < count; i++) {
            const e = offset + 2 + i * 12;
            if (start + e + 12 > view.byteLength) return;
            const tag = u16(e), type = u16(e + 2), n = u32(e + 4);
            if (tag === 0x8769 || tag === 0x8825) {
                readIfd(u32(e + 8), tag === 0x8825 ? GPS_TAGS : TAGS, depth + 1);
                continue;
            }
            const name = names[tag];
            const size = (SIZES[type] ?? 1) * n;
            if (!name || size > 65536) continue;
            const at = size <= 4 ? e + 8 : u32(e + 8);
            if (start + at + size > view.byteLength) continue;
            const vals: number[] = [];
            if (type === 2 || type === 7) {
                let s = "";
                for (let k = 0; k < n; k++) {
                    const c = view.getUint8(start + at + k);
                    if (type === 2 && c === 0) break;
                    s += type === 7 && (c < 32 || c > 126) ? "" : String.fromCharCode(c);
                }
                out[name] = s.trim();
                continue;
            }
            for (let k = 0; k < Math.min(n, 16); k++) {
                const o = at + k * (SIZES[type] ?? 1);
                if (type === 1) vals.push(view.getUint8(start + o));
                else if (type === 3) vals.push(u16(o));
                else if (type === 4) vals.push(u32(o));
                else if (type === 9) vals.push(view.getInt32(start + o, le));
                else if (type === 5 || type === 10) {
                    const num = type === 5 ? u32(o) : view.getInt32(start + o, le);
                    const den = type === 5 ? u32(o + 4) : view.getInt32(start + o + 4, le);
                    vals.push(den ? num / den : 0);
                }
            }
            out[name] = vals.length === 1 ? vals[0] : vals;
        }
    };
    readIfd(u32(4), TAGS, 0);
}

/** Read the metadata fields a file carries. Returns an empty object when it has none. */
export function readImageMetadata(bytes: Uint8Array): Record<string, MetadataValue> {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const out: Record<string, MetadataValue> = {};
    if (bytes[0] === 0xff && bytes[1] === 0xd8) {
        let o = 2;
        while (o + 4 <= bytes.length && bytes[o] === 0xff) {
            const marker = bytes[o + 1];
            const len = view.getUint16(o + 2);
            if (marker === 0xda || marker === 0xd9) break;
            if (marker === 0xe1 && String.fromCharCode(...bytes.subarray(o + 4, o + 8)) === "Exif") readTiff(view, o + 10, out);
            if (marker === 0xfe) out.Comment = new TextDecoder().decode(bytes.subarray(o + 4, o + 2 + len));
            o += 2 + len;
        }
    } else if (bytes[0] === 0x89 && bytes[1] === 0x50) {
        let o = 8;
        while (o + 12 <= bytes.length) {
            const len = view.getUint32(o);
            const type = String.fromCharCode(...bytes.subarray(o + 4, o + 8));
            const data = bytes.subarray(o + 8, o + 8 + len);
            if (type === "tEXt" || type === "iTXt") {
                const nul = data.indexOf(0);
                const key = new TextDecoder().decode(data.subarray(0, nul));
                let text = data.subarray(nul + 1);
                if (type === "iTXt") {
                    // Skip compression flag, method, language tag and translated keyword.
                    let p = 2;
                    for (let z = 0; z < 2; z++) p = text.indexOf(0, p) + 1;
                    text = text[0] === 0 ? text.subarray(p) : new Uint8Array();
                }
                out[key] = new TextDecoder().decode(text).slice(0, 2000);
            } else if (type === "eXIf") readTiff(view, o + 8, out);
            else if (type === "IEND") break;
            o += 12 + len;
        }
    } else if (String.fromCharCode(...bytes.subarray(0, 4)) === "RIFF" && String.fromCharCode(...bytes.subarray(8, 12)) === "WEBP") {
        let o = 12;
        while (o + 8 <= bytes.length) {
            const type = String.fromCharCode(...bytes.subarray(o, o + 4));
            const len = view.getUint32(o + 4, true);
            if (type === "EXIF") readTiff(view, o + 8 + (String.fromCharCode(...bytes.subarray(o + 8, o + 12)) === "Exif" ? 6 : 0), out);
            o += 8 + len + (len & 1);
        }
    }
    return out;
}

function dms(v: MetadataValue | undefined, ref: MetadataValue | undefined): number | null {
    if (!Array.isArray(v) || v.length < 3) return null;
    const d = v[0] + v[1] / 60 + v[2] / 3600;
    return ref === "S" || ref === "W" ? -d : d;
}

export function metadataReport(bytes: Uint8Array, info: { name: string; size: number; type: string; width: number; height: number }): string {
    const meta = readImageMetadata(bytes);
    const lines = [`File: ${info.name}`, `Type: ${info.type || "unknown"}`, `Size: ${info.size.toLocaleString("en-US")} bytes`, `Dimensions: ${info.width} × ${info.height}`, ""];
    const keys = Object.keys(meta);
    if (!keys.length) return [...lines, "No EXIF or text metadata found."].join("\n");
    const lat = dms(meta.GPSLatitude, meta.GPSLatitudeRef), lon = dms(meta.GPSLongitude, meta.GPSLongitudeRef);
    lines.push(`${keys.length} metadata fields:`);
    for (const k of keys) {
        const v = meta[k];
        lines.push(`${k}: ${Array.isArray(v) ? v.map((x) => +x.toFixed(4)).join(", ") : typeof v === "number" ? +v.toFixed(4) : v}`);
    }
    if (lat !== null && lon !== null) lines.push("", `Location: ${lat.toFixed(6)}, ${lon.toFixed(6)} (this photo contains GPS coordinates)`);
    return lines.join("\n");
}
