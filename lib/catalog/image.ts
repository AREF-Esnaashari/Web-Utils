import { combineOptionsFromFields, combinedFileName, planCombine } from "@/lib/image-combine";
import { catalogEntry } from "@/lib/catalog";
import { pickHex, pickOptionsFromFields } from "@/lib/image-color-picker";
import { renderFacebookCoverExport } from "@/lib/facebook-cover-canvas";
import { parseFacebookCoverOptionsFromFields } from "@/lib/facebook-cover-image";
import { pngNameForTiff, tiffToPngBytes } from "@/lib/tiff-to-png";
import { computeSpriteSheetLayout, spriteSheetOptionsFromFields } from "@/lib/sprite-sheet";
import { halftonePixels } from "@/lib/image/ops";
import { CatalogRunFile, CatalogRunInput, CatalogRunResult, bytesOf, canvasBytes, canvasPng, has } from "@/lib/catalog/shared";
export async function runImage(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    if (slug === "facebook-cover-image") {
        const options = parseFacebookCoverOptionsFromFields(input.fields, input.text);
        const file = input.files[0];
        const hasTextOrTheme =
            Boolean(options.title.trim()) ||
            Boolean(options.subtitle.trim()) ||
            Boolean(input.fields.backgroundColor) ||
            Boolean(input.fields.preset);
        if (!file && !hasTextOrTheme) {
            throw new Error("Add an image or enter cover text first.");
        }
        const exported = await renderFacebookCoverExport(options, file);
        return { files: [{ name: exported.name, bytes: exported.bytes, mime: exported.mime }] };
    }

    // Before the placeholder-generator shortcut below: this slug also
    // contains "generator", but it needs real files instead of a placeholder.
    if (slug === "sprite-sheet-generator") {
        if (!input.files.length) throw new Error("Add an image first.");
        return await runSpriteSheet(slug, input);
    }
    if (has(slug, "placeholder", "text-favicon") || (!input.files.length && has(slug, "generator"))) {
        const width = Math.max(16, Number(input.fields.width || input.fields.a || 1200));
        const height = Math.max(16, Number(input.fields.height || input.fields.b || 630));
        const bytes = await drawPlaceholder(width, height, input.fields.text || input.text || catalogEntry(slug)?.name || "Web Utils");
        return { files: [{ name: `${slug}.png`, bytes, mime: "image/png" }] };
    }
    if (has(slug, "image-combiner")) {
        if (input.files.length < 2) throw new Error("Add two images.");
        if (input.files.length > 2) throw new Error("Image Combiner joins exactly two images. Remove the extra ones.");
        const options = combineOptionsFromFields(input.fields);
        const [first, second] = input.files;
        const bitmaps: ImageBitmap[] = [];
        try {
            for (const file of [first, second]) {
                try {
                    bitmaps.push(await createImageBitmap(file));
                } catch {
                    throw new Error(`Could not read "${file.name}". Try a PNG, JPEG or WebP file.`);
                }
            }
            const layout = planCombine(bitmaps[0], bitmaps[1], options);
            const canvas = document.createElement("canvas");
            canvas.width = layout.width;
            canvas.height = layout.height;
            const ctx = canvas.getContext("2d");
            if (!ctx) throw new Error("Canvas is not available in this browser.");
            layout.placements.forEach((placement, index) => {
                ctx.globalAlpha = placement.alpha;
                ctx.drawImage(bitmaps[index], placement.x, placement.y, placement.width, placement.height);
            });
            ctx.globalAlpha = 1;
            const bytes = await canvasBytes(canvas, "image/png");
            return { files: [{ name: combinedFileName(first.name, second.name), bytes, mime: "image/png" }] };
        } finally {
            for (const bitmap of bitmaps) bitmap.close?.();
        }
    }
    if (!input.files.length) throw new Error("Add an image first.");
    const file = input.files[0];
    if (has(slug, "image-to-base64", "to-base64")) {
        const bytes = await bytesOf(file);
        let binary = "";
        bytes.forEach((byte) => {
            binary += String.fromCharCode(byte);
        });
        return { text: `data:${file.type || "image/png"};base64,${btoa(binary)}` };
    }
    if (has(slug, "image-color-picker")) {
        if (typeof createImageBitmap !== "function" || typeof document === "undefined") {
            throw new Error("Could not read this image. Try a PNG, JPEG or WebP file.");
        }
        let bitmap: ImageBitmap | undefined;
        try {
            bitmap = await createImageBitmap(file);
            const canvas = document.createElement("canvas");
            canvas.width = bitmap.width;
            canvas.height = bitmap.height;
            const ctx = canvas.getContext("2d");
            if (!ctx) throw new Error("Could not read this image. Try a PNG, JPEG or WebP file.");
            ctx.drawImage(bitmap, 0, 0, bitmap.width, bitmap.height);
            const imageData = ctx.getImageData(0, 0, bitmap.width, bitmap.height);
            const hex = pickHex(imageData.data, bitmap.width, bitmap.height, pickOptionsFromFields(input.fields));
            return { text: hex };
        } catch {
            throw new Error("Could not read this image. Try a PNG, JPEG or WebP file.");
        } finally {
            bitmap?.close();
        }
    }
    if (has(slug, "tiff-to-png")) {
        const { png } = tiffToPngBytes(await bytesOf(file));
        return {
            text: "",
            files: [{ name: pngNameForTiff(file.name), bytes: png, mime: "image/png" }],
        };
    }
    const processed = await processImage(file, slug, input.fields);
    return { files: [processed] };
}

async function runSpriteSheet(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    const files = input.files;
    if (!files.length) throw new Error("Add an image first.");
    if (typeof document === "undefined") {
        throw new Error("Could not read an image. Try PNG, JPEG or WebP files.");
    }

    const options = spriteSheetOptionsFromFields(input.fields);
    const urls: string[] = [];
    try {
        const images: HTMLImageElement[] = [];
        for (const file of files) {
            const img = document.createElement("img");
            const url = URL.createObjectURL(file);
            urls.push(url);
            const loaded = new Promise<void>((resolve, reject) => {
                img.onload = () => resolve();
                img.onerror = () => reject(new Error("Could not read an image. Try PNG, JPEG or WebP files."));
            });
            img.src = url;
            await loaded;
            images.push(img);
        }
        if (!images.length) throw new Error("Could not read an image. Try PNG, JPEG or WebP files.");

        const layout = computeSpriteSheetLayout(
            images.map((img) => ({ width: img.width, height: img.height })),
            options,
        );

        const canvas = document.createElement("canvas");
        canvas.width = layout.width;
        canvas.height = layout.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas is not available.");
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(0, 0, layout.width, layout.height);

        images.forEach((img, index) => {
            const placement = layout.placements[index];
            ctx.drawImage(img, placement.x, placement.y, placement.width, placement.height);
        });

        const mime = "image/png";
        const bytes = await canvasBytes(canvas, mime);
        return { files: [{ name: `${slug}.png`, bytes, mime }] };
    } finally {
        for (const url of urls) URL.revokeObjectURL(url);
    }
}

async function drawPlaceholder(width: number, height: number, text: string): Promise<Uint8Array> {
    const canvas = document.createElement("canvas");
    canvas.width = Math.min(width, 4096);
    canvas.height = Math.min(height, 4096);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not available.");
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#38bdf8";
    ctx.font = `${Math.max(18, Math.floor(canvas.width / 18))}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text.slice(0, 48), canvas.width / 2, canvas.height / 2);
    return canvasPng(canvas);
}

const COLOR_BLINDNESS_MATRICES: Record<string, readonly number[]> = {
    protanopia: [0.567, 0.433, 0, 0.558, 0.442, 0, 0, 0.242, 0.758],
    deuteranopia: [0.625, 0.375, 0, 0.7, 0.3, 0, 0, 0.3, 0.7],
    tritanopia: [0.95, 0.05, 0, 0, 0.433, 0.567, 0, 0.475, 0.525],
};

/**
 * Fallback for environments without Canvas/`createImageBitmap` (e.g. Vitest on
 * Node). Encoded images are returned untouched; raw RGBA bytes get the colour
 * blindness matrix applied directly, mirroring the browser canvas filter.
 */
async function fallbackProcessImage(file: File, slug: string, fields?: Record<string, string>): Promise<CatalogRunFile> {
    const bytes = await bytesOf(file);
    const matrix = fields?.mode ? COLOR_BLINDNESS_MATRICES[fields.mode.toLowerCase()] : undefined;
    const looksEncoded =
        bytes.length >= 4 &&
        ((bytes[0] === 0x89 && bytes[1] === 0x50) ||
            (bytes[0] === 0xff && bytes[1] === 0xd8) ||
            (bytes[0] === 0x47 && bytes[1] === 0x49) ||
            (bytes[0] === 0x52 && bytes[1] === 0x49));
    if (matrix && !looksEncoded && bytes.byteLength % 4 === 0) {
        for (let i = 0; i < bytes.length; i += 4) {
            const r = bytes[i];
            const g = bytes[i + 1];
            const b = bytes[i + 2];
            bytes[i] = Math.round(matrix[0] * r + matrix[1] * g + matrix[2] * b);
            bytes[i + 1] = Math.round(matrix[3] * r + matrix[4] * g + matrix[5] * b);
            bytes[i + 2] = Math.round(matrix[6] * r + matrix[7] * g + matrix[8] * b);
        }
    }
    const mime = has(slug, "jpg", "jpeg", "webp") && !has(slug, "png") ? "image/jpeg" : "image/png";
    const ext = mime === "image/jpeg" ? "jpg" : "png";
    return { name: `${file.name.replace(/\.[^.]+$/, "")}-${slug}.${ext}`, bytes, mime };
}

async function processImage(file: File, slug: string, fields: Record<string, string> = {}): Promise<CatalogRunFile> {
    if (typeof createImageBitmap !== "function" || typeof document === "undefined") {
        return fallbackProcessImage(file, slug, fields);
    }
    const bitmap = await createImageBitmap(file);
    let width = bitmap.width;
    let height = bitmap.height;
    if (has(slug, "resizer", "resize", "compressor", "optimizer", "to-size", "ico", "favicon")) {
        const max = has(slug, "favicon", "ico") ? 64 : 1600;
        const scale = Math.min(1, max / Math.max(width, height));
        width = Math.max(1, Math.round(width * scale));
        height = Math.max(1, Math.round(height * scale));
    }
    if (has(slug, "square", "passport", "profile")) {
        const size = Math.min(width, height, 1024);
        width = size;
        height = size;
    }
    const rotate = has(slug, "rotator", "rotate") && !has(slug, "flip");
    const flip = has(slug, "flipper") || has(slug, "flip");
    const canvas = document.createElement("canvas");
    canvas.width = rotate ? height : width;
    canvas.height = rotate ? width : height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not available.");
    const filters: string[] = [];
    if (has(slug, "grayscale", "grey")) filters.push("grayscale(1)");
    if (has(slug, "sepia")) filters.push("sepia(1)");
    if (has(slug, "blur")) filters.push("blur(2px)");
    if (has(slug, "invert")) filters.push("invert(1)");
    if (has(slug, "sharpen") || has(slug, "contrast")) filters.push("contrast(1.35)");
    if (has(slug, "solarize")) filters.push("invert(0.45) contrast(1.2)");
    if (has(slug, "hue-shift")) filters.push("hue-rotate(90deg)");
    const mode = fields?.mode?.toLowerCase();
    if (mode === "protanopia") filters.push("matrix(0.5671, 0.4329, 0, 0, 0, 0.5582, 0.4418, 0, 0, 0, 0.2416, 0.7594, 0, 0, 0, 0, 0, 0, 1, 0)");
    if (mode === "deuteranopia") filters.push("matrix(0.625, 0.375, 0, 0, 0.7, 0.3, 0, 0, 0.3, 0.6, 0, 0, 0, 0, 1, 0)");
    if (mode === "tritanopia") filters.push("matrix(0.95, 0, 0.05, 0, 0, 0.933, 0.067, 0, -0.028, 0.183, 0.906, 0, 0, 0, 1, 0)");
    ctx.filter = filters.length ? filters.join(" ") : "none";
    if (rotate) {
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(Math.PI / 2);
        ctx.drawImage(bitmap, -width / 2, -height / 2, width, height);
    } else if (flip) {
        ctx.translate(width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(bitmap, 0, 0, width, height);
    } else {
        ctx.drawImage(bitmap, 0, 0, width, height);
    }
    ctx.filter = "none";
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (has(slug, "threshold") || has(slug, "posterize") || has(slug, "sketch")) {
        const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const levels = has(slug, "posterize") ? 4 : 2;
        const step = 255 / (levels - 1);
        for (let i = 0; i < image.data.length; i += 4) {
            const gray = image.data[i] * 0.299 + image.data[i + 1] * 0.587 + image.data[i + 2] * 0.114;
            const value = Math.round(gray / step) * step;
            image.data[i] = image.data[i + 1] = image.data[i + 2] = value;
        }
        ctx.putImageData(image, 0, 0);
    }
    if (has(slug, "halftone")) {
        const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const sizeValue = Number(fields.size);
        const angleValue = Number(fields.angle);
        const size = Number.isFinite(sizeValue) && sizeValue > 0 ? sizeValue : 4;
        const angle = fields.angle && Number.isFinite(angleValue) ? angleValue : 45;
        const source = new Uint8ClampedArray(image.data);
        const output = halftonePixels(canvas.width, canvas.height, source.buffer, size, angle);
        ctx.putImageData(new ImageData(new Uint8ClampedArray(output), canvas.width, canvas.height), 0, 0);
    }
    if (has(slug, "circle-crop")) {
        ctx.globalCompositeOperation = "destination-in";
        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2, Math.min(canvas.width, canvas.height) / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = "source-over";
    }
    const mime = has(slug, "jpg", "jpeg", "webp") && !has(slug, "png") ? "image/jpeg" : "image/png";
    const bytes = await canvasBytes(canvas, mime);
    const ext = mime === "image/jpeg" ? "jpg" : "png";
    return { name: `${file.name.replace(/\.[^.]+$/, "")}-${slug}.${ext}`, bytes, mime };
}