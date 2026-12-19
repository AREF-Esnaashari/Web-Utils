export interface CatalogRunInput {
    files: File[];
    text: string;
    fields: Record<string, string>;
}

export interface CatalogRunFile {
    name: string;
    bytes: Uint8Array;
    mime: string;
}

export interface CatalogRunResult {
    text?: string;
    files?: CatalogRunFile[];
}

const has = (slug: string, ...parts: string[]) => parts.some((part) => slug.includes(part));

async function bytesOf(file: File): Promise<Uint8Array> {
    return new Uint8Array(await file.arrayBuffer());
}

export { has, bytesOf };

export function canvasPng(canvas: HTMLCanvasElement): Promise<Uint8Array> {
    return canvasBytes(canvas, "image/png");
}

export function canvasBytes(canvas: HTMLCanvasElement, mime: string): Promise<Uint8Array> {
    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
            if (!blob) {
                reject(new Error("Could not encode the image."));
                return;
            }
            blob.arrayBuffer().then((buffer) => resolve(new Uint8Array(buffer)), reject);
        }, mime, 0.86);
    });
}

