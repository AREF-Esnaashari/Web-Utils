/** HEIC/HEIF conversion using the browser's own decoder (Safari and recent Chromium on Apple and Windows with HEVC support). */

export interface HeicInput {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface HeicResult {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

type Fmt = "jpeg" | "png" | "webp";
const stem = (n: string) => n.replace(/\.[^.]+$/, "") || "photo";

/** True when the bytes carry an ISO-BMFF ftyp box with a HEIF brand. */
export function isHeic(bytes: Uint8Array): boolean {
    if (String.fromCharCode(...bytes.subarray(4, 8)) !== "ftyp") return false;
    const brands = String.fromCharCode(...bytes.subarray(8, 32));
    return /heic|heix|hevc|heim|heis|mif1|msf1|avif/.test(brands);
}

export async function decodeHeic(f: HeicInput, fmt: Fmt, quality = 0.9): Promise<{ bytes: Uint8Array; width: number; height: number }> {
    if (!isHeic(f.bytes)) throw new Error(`${f.name} is not a HEIC/HEIF photo.`);
    let bmp: ImageBitmap;
    try {
        bmp = await createImageBitmap(new Blob([f.bytes as BlobPart], { type: "image/heic" }), { imageOrientation: "from-image" });
    } catch {
        throw new Error("This browser cannot decode HEIC. Open the tool in Safari (Mac or iPhone), or in Chrome or Edge on a device with HEVC support.");
    }
    try {
        const c = document.createElement("canvas");
        c.width = bmp.width;
        c.height = bmp.height;
        const ctx = c.getContext("2d")!;
        if (fmt === "jpeg") {
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, c.width, c.height);
        }
        ctx.drawImage(bmp, 0, 0);
        const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, `image/${fmt}`, fmt === "png" ? undefined : quality));
        if (!blob || blob.type !== `image/${fmt}`) throw new Error(`This browser cannot export ${fmt.toUpperCase()}.`);
        return { bytes: new Uint8Array(await blob.arrayBuffer()), width: c.width, height: c.height };
    } finally {
        bmp.close();
    }
}

async function convert(files: HeicInput[], fields: Record<string, string>, fmt: Fmt): Promise<HeicResult> {
    if (!files.length) throw new Error("Choose one or more HEIC photos.");
    const out: NonNullable<HeicResult["files"]> = [];
    const lines: string[] = [];
    for (const f of files) {
        const r = await decodeHeic(f, fmt, Number(fields.quality ?? 90) / 100);
        out.push({ name: `${stem(f.name)}.${fmt === "jpeg" ? "jpg" : fmt}`, bytes: r.bytes, mime: `image/${fmt}` });
        lines.push(`${f.name}: ${r.width} × ${r.height}, ${(f.bytes.length / 1024).toFixed(0)} → ${(r.bytes.length / 1024).toFixed(0)} KB`);
    }
    return { text: lines.join("\n"), files: out };
}

export const heicToJpg = (f: HeicInput[], x: Record<string, string> = {}) => convert(f, x, "jpeg");
export const heicToPng = (f: HeicInput[], x: Record<string, string> = {}) => convert(f, x, "png");
export const heicToWebp = (f: HeicInput[], x: Record<string, string> = {}) => convert(f, x, "webp");
