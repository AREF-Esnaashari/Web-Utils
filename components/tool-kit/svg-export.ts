import { downloadBytes } from "@/lib/download";

/** Save an SVG string as a .svg file. */
export function downloadSvg(svg: string, filename: string): void {
    downloadBytes(new TextEncoder().encode(svg), filename, "image/svg+xml");
}

/** Save plain text (UTF-8) as a file. */
export function downloadText(text: string, filename: string, mime = "text/plain;charset=utf-8"): void {
    downloadBytes(new TextEncoder().encode(text), filename, mime);
}

/** Rasterise an SVG string (with width/height attributes) to PNG at the given scale and save it. */
export async function downloadSvgAsPng(svg: string, width: number, height: number, filename: string, scale = 4): Promise<void> {
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    try {
        const image = new Image();
        await new Promise<void>((resolve, reject) => {
            image.onload = () => resolve();
            image.onerror = () => reject(new Error("Could not render the image for PNG export."));
            image.src = url;
        });
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Could not initialise a canvas for PNG export.");
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
        if (!blob) throw new Error("Could not encode the PNG image.");
        downloadBytes(new Uint8Array(await blob.arrayBuffer()), filename, "image/png");
    } finally {
        URL.revokeObjectURL(url);
    }
}
