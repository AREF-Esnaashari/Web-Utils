/**
 * DOM-free text reports about an image: dimensions and Base64/data-URL
 * encodings. Pixel-based reports (histogram, ASCII) live in filters.ts.
 */
import type { RgbaImage } from "@/lib/image/filters";

export interface FileMeta {
    name: string;
    size: number;
    type: string;
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

export function dimensionsReport(img: RgbaImage, meta: FileMeta): string {
    const g = gcd(img.width, img.height);
    const mp = (img.width * img.height) / 1e6;
    let transparent = 0;
    for (let i = 3; i < img.pixels.length; i += 4) if (img.pixels[i] < 255) transparent++;
    const kb = meta.size / 1024;
    return [
        `File: ${meta.name}`,
        `Type: ${meta.type || "unknown"}`,
        `Size: ${kb >= 1024 ? `${(kb / 1024).toFixed(2)} MB` : `${kb.toFixed(1)} KB`} (${meta.size.toLocaleString("en-US")} bytes)`,
        "",
        `Width: ${img.width} px`,
        `Height: ${img.height} px`,
        `Aspect ratio: ${img.width / g}:${img.height / g} (${(img.width / img.height).toFixed(4)})`,
        `Megapixels: ${mp.toFixed(2)} MP`,
        `Orientation: ${img.width === img.height ? "square" : img.width > img.height ? "landscape" : "portrait"}`,
        `Transparency: ${transparent ? `${((transparent / (img.width * img.height)) * 100).toFixed(1)}% of pixels are see-through` : "none (fully opaque)"}`,
        "",
        `Print size at 300 DPI: ${(img.width / 300).toFixed(2)} × ${(img.height / 300).toFixed(2)} in`,
        `Print size at 72 DPI: ${(img.width / 72).toFixed(2)} × ${(img.height / 72).toFixed(2)} in`,
    ].join("\n");
}

export function toBase64(bytes: Uint8Array): string {
    let s = "";
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(s);
}

export function base64Report(bytes: Uint8Array, mime: string, format: string): string {
    if (bytes.length > 15 * 1024 * 1024) throw new Error("Use an image under 15 MB; Base64 makes it a third larger again.");
    const b64 = toBase64(bytes);
    const type = mime || "application/octet-stream";
    const dataUrl = `data:${type};base64,${b64}`;
    switch (format) {
        case "raw":
            return b64;
        case "css":
            return `background-image: url("${dataUrl}");`;
        case "html":
            return `<img src="${dataUrl}" alt="">`;
        case "markdown":
            return `![image](${dataUrl})`;
        case "json":
            return JSON.stringify({ mimeType: type, base64: b64 });
        default:
            return dataUrl;
    }
}
