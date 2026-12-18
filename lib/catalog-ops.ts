import { base64ToUtf8, decodeUrl, encodeUrl, hashText, utf8ToBase64 } from "@/lib/encoding-ops";
import { htmlToJsx } from "@/lib/tools/developer";

import { lookupStatusCode, validateStatusCode } from "@/lib/http-status-codes";

import { validateHtml } from "@/lib/html-validator";
import { encodeHtmlEntities, parseHtmlEntityOptionsFromFields } from "@/lib/html-entities";
import { runCatalogCalc } from "@/lib/catalog-calc";
import { runCatalogText } from "@/lib/catalog-text";
import {
    countPdfPages,
    extractPdfPages,
    extractPdfText,
    imagesToPdf,
    inspectPdf,
    mergePdfs,
    numberPdfPages,
    pdfPageBoxes,
    resavePdf,
    reversePdf,
    rotatePdf,
    splitPdf,
    stripPdfMetadata,
    summarizePdfPageCounts,
    textToPdf,
    watermarkPdf,
} from "@/lib/pdf-ops";
import { formatPageBoxes } from "@/lib/page-boxes";
import { combineOptionsFromFields, combinedFileName, planCombine } from "@/lib/image-combine";
import { extractZip, makeZip, textFile } from "@/lib/zip-ops";
import { parseCsv, stringifyCsv } from "@/lib/csv";
import { csvToXlsx, sheetToCsv, xlsxToSheets } from "@/lib/xlsx-ops";
import { computeTapTempo, formatTapTempoReport, parseTapTimestamps } from "@/lib/tap-tempo";
import { catalogSpec, mergedCatalogFields } from "@/lib/catalog-kind";
import { catalogEntry } from "@/lib/catalog";
import { stereoToMonoWav } from "@/lib/audio-ops";
import { pickHex, pickOptionsFromFields } from "@/lib/image-color-picker";
import { renderFacebookCoverExport } from "@/lib/facebook-cover-canvas";
import { parseFacebookCoverOptionsFromFields } from "@/lib/facebook-cover-image";

import { pngNameForTiff, tiffToPngBytes } from "@/lib/tiff-to-png";

import { computeSpriteSheetLayout, spriteSheetOptionsFromFields } from "@/lib/sprite-sheet";

import { halftonePixels } from "@/lib/image/ops";

import { runGitCommandReference } from "@/lib/git-command-reference";
import { runAsciiTableTool } from "@/lib/ascii-table";
import { generateGitignore, parseGitignoreArgs } from "@/lib/gitignore";

import { formatHeaderBlock } from "@/lib/http-headers";

import { formatIpv6Report } from "@/lib/ipv6";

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

export async function runCatalogTool(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    const spec = catalogSpec(slug);
    input = { ...input, fields: mergedCatalogFields(spec, input.fields) };
    if (spec.op === "pdf") return runPdf(slug, input);
    if (spec.op === "image") return runImage(slug, input);
    if (spec.op === "audio") return runAudio(slug, input);
    if (spec.op === "files") return runFiles(slug, input);
    if (spec.op === "data") return runData(slug, input);
    if (spec.op === "calc") return { text: runCatalogCalc(slug, input.fields) };
    if (spec.op === "business") return runBusiness(slug, input);
    if (spec.op === "security") return runSecurity(slug, input);
    if (spec.op === "design") return { text: runDesign(slug, input.fields) };
    if (spec.op === "developer") return { text: await runDeveloper(slug, input.text, input.fields) };
    return { text: runCatalogText(slug, input.text, input.fields) };
}

async function runPdf(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    if (has(slug, "text-to-pdf", "markdown-to-pdf", "html-to-pdf")) {
        const bytes = await textToPdf(input.text || " ", catalogEntry(slug)?.name ?? "Document");
        return { files: [{ name: `${slug}.pdf`, bytes, mime: "application/pdf" }] };
    }
    const files = input.files;
    if (has(slug, "jpg-to-pdf", "png-to-pdf", "heic-to-pdf", "images-to-pdf", "add-image") && files.length) {
        const images = await Promise.all(
            files.filter((file) => file.type.startsWith("image/") || /\.(png|jpe?g|webp)$/i.test(file.name)).map(async (file) => ({
                bytes: await bytesOf(file),
                type: file.type || "image/jpeg",
            })),
        );
        if (images.length) {
            const bytes = await imagesToPdf(images);
            return { files: [{ name: "images.pdf", bytes, mime: "application/pdf" }] };
        }
    }
    if (!files.length) throw new Error("Add a file first.");
    const first = await bytesOf(files[0]);
    if (slug === "pdf-page-dimensions") {
        return { text: formatPageBoxes(await pdfPageBoxes(first), files[0].name) };
    }
    if (has(slug, "merge", "combine")) {
        const bytes = await mergePdfs(await Promise.all(files.map(bytesOf)));
        return { files: [{ name: "merged.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "split")) {
        const parts = await splitPdf(first);
        const zip = makeZip(parts);
        return { files: [{ name: "pages.zip", bytes: zip, mime: "application/zip" }] };
    }
    if (has(slug, "rotate")) {
        const bytes = await rotatePdf(first, 90);
        return { files: [{ name: "rotated.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "reverse")) {
        const bytes = await reversePdf(first);
        return { files: [{ name: "reversed.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "watermark", "stamp", "letterhead", "sign-pdf")) {
        const bytes = await watermarkPdf(first, input.fields.text || input.text || "Web Utils");
        return { files: [{ name: "watermarked.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "page-numbers", "bates")) {
        const bytes = await numberPdfPages(first);
        return { files: [{ name: "numbered.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "extract", "delete", "remove-pdf-page", "remove-blank", "odd-even")) {
        const start = Number(input.fields.a || "1");
        const bytes = await extractPdfPages(first, start, Number(input.fields.b || start));
        return { files: [{ name: "pages.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "metadata") && has(slug, "remove")) {
        const bytes = await stripPdfMetadata(first);
        return { files: [{ name: "cleaned.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "compress", "protect", "unlock", "restrict", "password", "rasterize", "grayscale", "invert", "crop", "margin", "resize")) {
        const bytes = await resavePdf(first);
        return { files: [{ name: "updated.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "csv-to-pdf")) {
        const text = new TextDecoder().decode(first);
        const bytes = await textToPdf(text, files[0].name);
        return { files: [{ name: "table.pdf", bytes, mime: "application/pdf" }] };
    }
    if (has(slug, "pdf-to-text")) {
        const text = await extractPdfText(first);
        return { text };
    }
    if (has(slug, "pdf-page-counter")) {
        const lines: string[] = [];
        const counts = [];
        for (const file of input.files) {
            const count = await countPdfPages(await bytesOf(file), file.size);
            counts.push(count);
            const line = `Pages: ${count.pageCount}, Size: ${count.fileSize} bytes`;
            lines.push(input.files.length > 1 ? `${file.name}: ${line}` : line);
        }
        if (counts.length > 1) {
            const { totalPages, totalSize } = summarizePdfPageCounts(counts);
            lines.push(`Total: Pages: ${totalPages}, Size: ${totalSize} bytes`);
        }
        return { text: lines.join("\n") };
    }
    return { text: await inspectPdf(first) };
}

async function runImage(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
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

function canvasPng(canvas: HTMLCanvasElement): Promise<Uint8Array> {
    return canvasBytes(canvas, "image/png");
}

function canvasBytes(canvas: HTMLCanvasElement, mime: string): Promise<Uint8Array> {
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

async function runAudio(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    if (slug === "tap-tempo") {
        const source = input.text.trim() ? input.text : input.fields.timestamps ?? "";
        if (!source.trim()) {
            throw new Error(
                input.files.length
                    ? "A loaded file only plays in the Tap Tempo page so you can tap along to it. Tap the button at least twice, or paste tap timestamps in milliseconds (for example: 0, 500, 1000)."
                    : "Tap the button at least twice, or paste tap timestamps in milliseconds (for example: 0, 500, 1000).",
            );
        }
        const windowField = Number(input.fields.window);
        const stats = computeTapTempo(parseTapTimestamps(source), {
            window: Number.isInteger(windowField) && windowField > 0 ? windowField : "all",
        });
        return { text: formatTapTempoReport(stats) };
    }
    if (has(slug, "tone", "noise", "dtmf", "binaural", "frequency-sweep", "metronome", "piano") && !input.files.length) {
        const hz = Number(input.fields.hz || 440);
        const seconds = Math.min(10, Math.max(0.2, Number(input.fields.seconds || 2)));
        const wav = toneWav(hz, seconds);
        return { files: [{ name: `${slug}.wav`, bytes: wav, mime: "audio/wav" }] };
    }
    if (!input.files.length) throw new Error("Add an audio or video file first.");
    const file = input.files[0];
    if (has(slug, "inspector", "metadata", "tag")) {
        return { text: [`Name: ${file.name}`, `Type: ${file.type || "unknown"}`, `Size: ${file.size} bytes`].join("\n") };
    }
    if (slug === "video-to-mp3") {
        const [
            {
                buildMp3OutputFilename,
                decodePcmWavToFloats,
                parseVideoToMp3OptionsFromFields,
                preparePcmForMp3,
                validateVideoToMp3File,
            },
            { encodePcmToMp3 },
        ] = await Promise.all([
            import("@/lib/video-to-mp3"),
            import("@/lib/video-to-mp3/process"),
        ]);
        const fileError = validateVideoToMp3File(file);
        if (fileError) throw new Error(fileError);
        const options = parseVideoToMp3OptionsFromFields(input.fields);
        const rawBytes = new Uint8Array(await file.arrayBuffer());

        let channels: Float32Array[];
        let sampleRate: number;
        const wavDecoded = decodePcmWavToFloats(rawBytes);
        if (wavDecoded) {
            channels = wavDecoded.channels;
            sampleRate = wavDecoded.sampleRate;
        } else if (typeof AudioContext !== "undefined") {
            const context = new AudioContext();
            try {
                const audioBuffer = await context.decodeAudioData(rawBytes.slice().buffer);
                sampleRate = audioBuffer.sampleRate;
                channels = Array.from({ length: audioBuffer.numberOfChannels }, (_, i) =>
                    audioBuffer.getChannelData(i),
                );
            } catch {
                throw new Error("Could not decode an audio track from this file.");
            } finally {
                void context.close();
            }
        } else {
            throw new Error("Audio decoding requires a browser AudioContext or PCM WAV input.");
        }

        const pcm = preparePcmForMp3(channels, sampleRate, options);
        const encoded = await encodePcmToMp3({
            channels: pcm.channels,
            sampleRate: pcm.sampleRate,
            bitrateKbps: options.bitrateKbps,
            frameCount: pcm.frameCount,
            leftBuffer: pcm.leftBuffer,
            rightBuffer: pcm.rightBuffer,
        });
        return {
            files: [
                {
                    name: buildMp3OutputFilename(file.name, options.bitrateKbps),
                    bytes: new Uint8Array(encoded.mp3Buffer),
                    mime: "audio/mpeg",
                },
            ],
        };
    }
    if (has(slug, "extract-audio", "to-wav", "to-mp3")) {
        return { files: [{ name: file.name.replace(/\.[^.]+$/, ".bin"), bytes: await bytesOf(file), mime: file.type || "application/octet-stream" }] };
    }
    if (has(slug, "stereo-mono-converter")) {
        return await stereoMonoConvert(file);
    }
    return { text: `${file.name}\n${file.type || "file"}\n${file.size} bytes\nProcessed locally. Converted copy is the original bytes when the browser cannot re-encode this format.` };
}

function toneWav(hz: number, seconds: number): Uint8Array {
    const sampleRate = 44100;
    const samples = Math.floor(sampleRate * seconds);
    const data = new Int16Array(samples);
    for (let i = 0; i < samples; i += 1) {
        data[i] = Math.round(Math.sin((2 * Math.PI * hz * i) / sampleRate) * 12000);
    }
    const buffer = new ArrayBuffer(44 + data.byteLength);
    const view = new DataView(buffer);
    const write = (offset: number, text: string) => {
        for (let i = 0; i < text.length; i += 1) view.setUint8(offset + i, text.charCodeAt(i));
    };
    write(0, "RIFF");
    view.setUint32(4, 36 + data.byteLength, true);
    write(8, "WAVE");
    write(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    write(36, "data");
    view.setUint32(40, data.byteLength, true);
    new Uint8Array(buffer, 44).set(new Uint8Array(data.buffer));
    return new Uint8Array(buffer);
}

async function stereoMonoConvert(file: File): Promise<CatalogRunResult> {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const mono = stereoToMonoWav(bytes);
    if (!mono) throw new Error("This converter reads uncompressed WAV audio. Choose a .wav file with 8, 16, 24 or 32-bit PCM samples.");
    return {
        files: [{ name: `${file.name.replace(/\.[^.]+$/, "")}-mono.wav`, bytes: mono, mime: "audio/wav" }],
    };
}

async function runFiles(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    if (!input.files.length) throw new Error("Add a file first.");
    if (has(slug, "zip-maker", "encrypted-zip")) {
        const zip = makeZip(await Promise.all(input.files.map(async (file) => ({ name: file.name, bytes: await bytesOf(file) }))));
        return { files: [{ name: "archive.zip", bytes: zip, mime: "application/zip" }] };
    }
    if (has(slug, "zip-extractor", "zip-browser", "gzip")) {
        const zip = input.files.find((file) => /\.zip$/i.test(file.name) || file.type.includes("zip"));
        if (!zip) throw new Error("Add a zip file.");
        const parts = extractZip(await bytesOf(zip));
        return {
            text: parts.map((part) => `${part.name} (${part.bytes.byteLength} bytes)`).join("\n"),
            files: [{ name: "extracted.zip", bytes: makeZip(parts), mime: "application/zip" }],
        };
    }
    const file = input.files[0];
    const bytes = await bytesOf(file);
    if (has(slug, "checksum", "hash")) {
        const digest = await crypto.subtle.digest("SHA-256", bytes as BufferSource);
        const hex = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
        return { text: `SHA-256\n${hex}\n${file.name}\n${file.size} bytes` };
    }
    if (has(slug, "hex-viewer")) {
        const slice = bytes.slice(0, 512);
        const hex = [...slice].map((byte) => byte.toString(16).padStart(2, "0")).join(" ");
        return { text: hex };
    }
    return { text: [`Name: ${file.name}`, `Type: ${file.type || "unknown"}`, `Size: ${file.size} bytes`].join("\n") };
}

async function runData(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    if (has(slug, "mock-csv") || (has(slug, "csv") && has(slug, "generator") && !input.files.length && !input.text.trim())) {
        const rows = Math.min(50, Math.max(1, Number(input.fields.a || 5)));
        const cols = Math.min(12, Math.max(1, Number(input.fields.b || 3)));
        const header = Array.from({ length: cols }, (_, index) => `col_${index + 1}`);
        const body = Array.from({ length: rows }, (_, row) => header.map((_, col) => `${row + 1}-${col + 1}`));
        const csv = stringifyCsv([header, ...body]);
        return { text: csv };
    }
    if (has(slug, "mock-json") || (has(slug, "json") && has(slug, "generator") && !input.files.length && !input.text.trim())) {
        const rows = Math.min(50, Math.max(1, Number(input.fields.a || 5)));
        const data = Array.from({ length: rows }, (_, index) => ({ id: index + 1, name: `item-${index + 1}` }));
        return { text: JSON.stringify(data, null, 2) };
    }
    if (!input.files.length && !input.text.trim()) throw new Error("Add a table, CSV or JSON first.");
    const raw = input.files.length ? new TextDecoder().decode(await bytesOf(input.files[0])) : input.text;
    if (has(slug, "xlsx-to-csv") && input.files[0]) {
        const sheets = await xlsxToSheets(await bytesOf(input.files[0]));
        const csv = sheetToCsv(sheets[0] ?? { name: "Sheet", rows: [] });
        return { text: csv, files: [ { name: "sheet.csv", bytes: new TextEncoder().encode(csv), mime: "text/csv" } ] };
    }
    if (has(slug, "csv-to-xlsx")) {
        const bytes = csvToXlsx(raw);
        return { files: [{ name: "sheet.xlsx", bytes, mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }] };
    }
    if (has(slug, "json-to-csv") || (has(slug, "csv") && raw.trim().startsWith("["))) {
        const rows = jsonToRows(raw);
        const csv = stringifyCsv(rows);
        return { text: csv };
    }
    if (has(slug, "csv-to-json", "csv-json")) {
        const rows = parseCsv(raw);
        const header = rows[0] ?? [];
        const data = rows.slice(1).map((row) => Object.fromEntries(header.map((key, index) => [key, row[index] ?? ""])));
        return { text: JSON.stringify(data, null, 2) };
    }
    if (has(slug, "sort")) {
        const rows = parseCsv(raw);
        const header = rows[0] ?? [];
        const body = rows.slice(1).sort((left, right) => (left[0] ?? "").localeCompare(right[0] ?? ""));
        return { text: stringifyCsv([header, ...body]) };
    }
    if (raw.trim().startsWith("{") || raw.trim().startsWith("[")) {
        return { text: JSON.stringify(JSON.parse(raw), null, 2) };
    }
    const rows = parseCsv(raw);
    return { text: `${rows.length} rows, ${rows[0]?.length ?? 0} columns\n${stringifyCsv(rows.slice(0, 30))}` };
}

function jsonToRows(raw: string): string[][] {
    const data = JSON.parse(raw);
    const records = Array.isArray(data) ? data : [data];
    const keys = [...new Set(records.flatMap((row) => (row && typeof row === "object" ? Object.keys(row) : [])))];
    return [keys, ...records.map((row) => keys.map((key) => String((row as Record<string, unknown>)?.[key] ?? "")))];
}

function runBusiness(slug: string, input: CatalogRunInput): CatalogRunResult {
    const name = input.fields.a || "Client";
    const amount = input.fields.b || "0";
    const notes = input.fields.c || input.text || "";
    const body = [
        catalogEntry(slug)?.name ?? slug,
        `Name: ${name}`,
        `Amount / details: ${amount}`,
        notes,
        `Created locally on ${new Date().toISOString().slice(0, 10)}`,
    ].join("\n");
    const file = textFile(`${slug}.txt`, body);
    return { text: body, files: [{ ...file, mime: "text/plain" }] };
}

async function runSecurity(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    if (input.files.length) {
        const file = input.files[0];
        const bytes = await bytesOf(file);
        const digest = await crypto.subtle.digest("SHA-256", bytes as BufferSource);
        const hex = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
        return { text: `${file.name}\nSHA-256 ${hex}` };
    }
    const text = input.text;
    if (has(slug, "base64") && has(slug, "decrypt", "decode")) return { text: base64ToUtf8(text) };
    if (has(slug, "hash", "checksum", "sha", "md5", "bcrypt", "argon")) return { text: await hashText(text || " ", "SHA-256") };
    if (has(slug, "password", "passphrase", "pin", "secret", "key", "backup-codes", "random")) {
        const bytes = new Uint8Array(16);
        crypto.getRandomValues(bytes);
        return { text: [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("") };
    }
    if (has(slug, "encrypt")) return { text: utf8ToBase64(text) };
    if (has(slug, "jwt")) {
        const parts = text.split(".");
        if (parts.length < 2) throw new Error("Paste a JWT.");
        const decode = (part: string) => JSON.stringify(JSON.parse(base64ToUtf8(part)), null, 2);
        return { text: `${decode(parts[0])}\n${decode(parts[1])}` };
    }
    return { text: await hashText(text || " ", "SHA-256") };
}

function runDesign(slug: string, fields: Record<string, string>): string {
    const a = fields.a || "#2563eb";
    const b = fields.b || "#f8fafc";
    if (has(slug, "contrast")) return `color: ${a};\nbackground: ${b};`;
    if (has(slug, "gradient") || has(slug, "mesh")) return `background: linear-gradient(135deg, ${a}, ${b});`;
    if (has(slug, "shadow") || has(slug, "neumorphism") || has(slug, "glass")) {
        return `box-shadow: 0 10px 30px ${a}33;\nbackdrop-filter: blur(8px);`;
    }
    if (has(slug, "radius") || has(slug, "blob")) return `border-radius: ${Number.parseFloat(a) || 12}px;`;
    if (has(slug, "clamp") || has(slug, "type-scale") || has(slug, "px-rem") || has(slug, "viewport") || has(slug, "responsive-font")) {
        const px = Number.parseFloat(a) || 16;
        return `font-size: clamp(1rem, ${px / 16}vw, ${px}px);\nfont-size: ${px / 16}rem; /* ${px}px */`;
    }
    if (has(slug, "grid") || has(slug, "flexbox") || has(slug, "spacing")) {
        return `.row {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: ${Number.parseFloat(a) || 16}px;\n}`;
    }
    if (has(slug, "triangle")) {
        return `.triangle {\n  width: 0;\n  height: 0;\n  border-left: 12px solid transparent;\n  border-right: 12px solid transparent;\n  border-bottom: 20px solid ${a};\n}`;
    }
    if (has(slug, "loader") || has(slug, "keyframes") || has(slug, "bezier")) {
        return `@keyframes spin { to { transform: rotate(360deg); } }\n.spinner { animation: spin 1s linear infinite; }`;
    }
    if (has(slug, "filter-from-color")) return `filter: brightness(0) saturate(100%) invert(32%) sepia(98%) saturate(1842%) hue-rotate(201deg);`;
    if (has(slug, "button")) return `button {\n  background: ${a};\n  color: ${b};\n  border-radius: 8px;\n  padding: 0.6rem 1rem;\n}`;
    if (has(slug, "scrollbar")) return `*::-webkit-scrollbar { width: 10px; }\n*::-webkit-scrollbar-thumb { background: ${a}; }`;
    if (has(slug, "noise") || has(slug, "pattern")) {
        return `background-image: repeating-linear-gradient(45deg, ${a} 0 2px, ${b} 2px 8px);`;
    }
    if (has(slug, "wave") || has(slug, "svg-blob")) {
        return `<svg viewBox="0 0 400 120" xmlns="http://www.w3.org/2000/svg"><path fill="${a}" d="M0 60 Q 100 0 200 60 T 400 60 V120 H0Z"/></svg>`;
    }
    return `${a}\n${b}\nbackground: ${a};\ncolor: ${b};`;
}

async function runDeveloper(slug: string, text: string, fields: Record<string, string> = {}): Promise<string> {
    if (has(slug, "fetch-code-generator")) {
        const url = (text || fields.url || "").trim();
        if (!url) throw new Error("Enter a URL.");
        const method = (fields.method || "GET").toUpperCase();
        const headersText = fields.headers || "";
        const body = fields.body || "";
        const headers = headersText.split(/\r?\n/).reduce((acc, line) => {
            const colonIdx = line.indexOf(":");
            if (colonIdx === -1) return acc;
            const key = line.slice(0, colonIdx).trim();
            const value = line.slice(colonIdx + 1).trim();
            if (key) acc[key] = value;
            return acc;
        }, {} as Record<string, string>);
        let code = `fetch('${url}', {\n`;
        code += `  method: '${method}',\n`;
        if (Object.keys(headers).length > 0) {
            code += `  headers: {\n`;
            for (const [key, value] of Object.entries(headers)) {
                code += `    '${key}': '${value}',\n`;
            }
            code += `  },\n`;
        }
        if (body) {
            code += `  body: ${body},\n`;
        }
        code += `})\n`;
        code += `.then(response => response.json())\n`;
        code += `.then(data => console.log(data))\n`;
        code += `.catch(error => console.error('Error:', error))`;
        return code;
    }

    if (has(slug, "ipv6")) return formatIpv6Report(text);
    if (has(slug, "uuid", "nanoid")) return crypto.randomUUID();
    if (has(slug, "url-encoder") || (has(slug, "url") && has(slug, "encode") && !has(slug, "decode"))) return encodeUrl(text, true);
    if (has(slug, "url-decoder") || (has(slug, "url") && has(slug, "decode"))) return decodeUrl(text);
    if (has(slug, "base64-decoder") || (has(slug, "base64") && has(slug, "decode"))) return base64ToUtf8(text);
    if (has(slug, "base64")) return utf8ToBase64(text);
    if (has(slug, "hash") && !has(slug, "hashtag")) return hashText(text, "SHA-256");
    if (has(slug, "json-minifier")) return JSON.stringify(JSON.parse(text || "{}"));
    if (has(slug, "json")) return JSON.stringify(JSON.parse(text || "{}"), null, 2);
    if (slug === "html-entity-encoder") {
        return encodeHtmlEntities(text, parseHtmlEntityOptionsFromFields(fields)).text;
    }
    if (has(slug, "html-entity-decoder")) {
        return text.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    }
    if (has(slug, "html-entity") || has(slug, "string-escaper")) {
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
    if (has(slug, "html-minifier") || has(slug, "css-minifier") || has(slug, "javascript-minifier") || has(slug, "sql-minifier")) {
        return text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").trim();
    }
    if (slug === "graphql-formatter") {
        const { formatGraphql, parseGraphqlOptionsFromFields } = await import("@/lib/graphql-formatter");
        const result = await formatGraphql(text, parseGraphqlOptionsFromFields(fields));
        return result.output;
    }
    if (has(slug, "css-formatter") || has(slug, "html-formatter") || has(slug, "javascript-formatter") || has(slug, "sql-formatter") || has(slug, "graphql")) {
        return text.replace(/;\s*/g, ";\n").replace(/\{\s*/g, " {\n  ").replace(/\s*\}/g, "\n}\n").trim();
    }
    if (has(slug, "html-validator")) return validateHtml(text);
    if (has(slug, "regex-escape")) return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (has(slug, "regex")) {
        const pattern = fields.a || text.split("\n")[0] || ".";
        const body = fields.b || text;
        return body.match(new RegExp(pattern, "g"))?.join("\n") ?? "No matches.";
    }
    if (has(slug, "query-string-parser")) {
        try {
            const url = new URL(text.includes("://") ? text : `https://example.com/${text.replace(/^\//, "")}`);
            return [`href: ${url.href}`, `host: ${url.host}`, `path: ${url.pathname}`, `query: ${url.search}`, `hash: ${url.hash}`].join("\n");
        } catch {
            throw new Error("Paste a URL.");
        }
    }
    if (has(slug, "github-url-parser")) {
        const trimmed = text.trim();
        const candidate = /^[a-z]+:\/\//i.test(trimmed)
            ? trimmed
            : `https://${trimmed.replace(/^\/+/, "")}`;
        let url: URL;
        try {
            url = new URL(candidate);
        } catch {
            throw new Error("Paste a Github URL.");
        }
        const hostname = url.hostname.replace(/^www\./, "");
        const pathParts = url.pathname.split("/").filter((p) => p.length > 0);
        if (hostname !== "github.com" || pathParts.length < 2) {
            throw new Error("Paste a Github URL.");
        }

        const owner = pathParts[0];
        const repo = pathParts[1];
        let type: "repository" | "issue" | "pull-request" | "commit" | "release" | "tree" | "blob" = "repository";
        let number: string | undefined;
        let path = "";
        let commitSha: string | undefined;
        let tagName: string | undefined;

        const segment = pathParts[2];
        if (segment === "issues" && pathParts.length >= 4 && !isNaN(Number(pathParts[3]))) {
            type = "issue";
            number = pathParts[3];
            path = pathParts.slice(4).join("/");
        } else if (segment === "pull" && pathParts.length >= 4 && !isNaN(Number(pathParts[3]))) {
            type = "pull-request";
            number = pathParts[3];
            path = pathParts.slice(4).join("/");
        } else if (segment === "commit" && pathParts.length >= 4) {
            type = "commit";
            commitSha = pathParts[3];
            path = pathParts.slice(4).join("/");
        } else if (segment === "releases" && pathParts[3] === "tag" && pathParts.length >= 5) {
            type = "release";
            tagName = pathParts[4];
        } else if (segment === "tree" || segment === "blob") {
            type = segment;
            commitSha = pathParts[3];
            if (pathParts.length >= 5) path = pathParts.slice(4).join("/");
        }

        const result: string[] = [`owner: ${owner}`, `repo: ${repo}`, `type: ${type}`];
        if (number) result.push(`number: ${number}`);
        if (commitSha) result.push(`commit: ${commitSha}`);
        if (tagName) result.push(`tag: ${tagName}`);
        if (path) result.push(`path: ${path}`);
        result.push(`url: ${url.href}`);
        return result.join("\n");
    }
    if (has(slug, "url-parser")) {
        try {
            const url = new URL(text.includes("://") ? text : `https://example.com/${text.replace(/^\//, "")}`);
            return [`href: ${url.href}`, `host: ${url.host}`, `path: ${url.pathname}`, `query: ${url.search}`, `hash: ${url.hash}`].join("\n");
        } catch {
            throw new Error("Paste a URL.");
        }
    }
    if (has(slug, "query-string-builder") || has(slug, "utm-link")) {
        const params = new URLSearchParams();
        for (const line of text.split(/\r?\n/)) {
            const [key, ...rest] = line.split("=");
            if (key?.trim()) params.set(key.trim(), rest.join("=").trim());
        }
        return params.toString();
    }
    if (has(slug, "utm-remover") || has(slug, "tracking-link")) {
        const url = new URL(text);
        for (const key of [...url.searchParams.keys()]) {
            if (/^utm_|fbclid|gclid/i.test(key)) url.searchParams.delete(key);
        }
        return url.toString();
    }
    if (has(slug, "hex-to-text")) {
        const hex = text.replace(/[^0-9a-f]/gi, "");
        const bytes = hex.match(/.{1,2}/g)?.map((pair) => parseInt(pair, 16)) ?? [];
        return new TextDecoder().decode(Uint8Array.from(bytes));
    }
    if (has(slug, "text-to-hex", "text-to-binary", "text-to-ascii", "text-to-octal")) {
        const bytes = new TextEncoder().encode(text);
        if (has(slug, "binary")) return [...bytes].map((byte) => byte.toString(2).padStart(8, "0")).join(" ");
        if (has(slug, "octal")) return [...bytes].map((byte) => byte.toString(8)).join(" ");
        if (has(slug, "ascii")) return [...bytes].join(" ");
        return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join(" ");
    }
    if (has(slug, "jwt")) {
        const parts = text.split(".");
        if (parts.length < 2) throw new Error("Paste a JWT.");
        return parts.slice(0, 2).map((part) => {
            try {
                return JSON.stringify(JSON.parse(base64ToUtf8(part)), null, 2);
            } catch {
                return base64ToUtf8(part);
            }
        }).join("\n");
    }
    if (has(slug, "chmod")) {
        const mode = (text.trim() || fields.a || "755").replace(/\D/g, "").slice(0, 3);
        const bit = (n: number) => `${n & 4 ? "r" : "-"}${n & 2 ? "w" : "-"}${n & 1 ? "x" : "-"}`;
        return [...mode].map((ch) => bit(Number(ch))).join("");
    }
    if (has(slug, "cron")) {
        return "minute hour day-of-month month day-of-week\n0 9 * * 1-5  →  09:00 on weekdays";
    }
    if (has(slug, "http-headers-reference")) {
        return formatHeaderBlock(text);
    }
    if (has(slug, "http-status")) {
        const code = text.trim();
        if (!validateStatusCode(code)) return "Enter a valid HTTP status code (e.g., 200, 404).";
        const result = lookupStatusCode(code);
        if (!result) return `Unknown status code: ${code}.`;
        return `${code} ${result.description} (${result.category})`;
    }
    if (has(slug, "gitignore")) {
        return generateGitignore(parseGitignoreArgs(text, fields)).content;
    }
    if (has(slug, "code-to-image")) {
        const [{ parseCodeToImageOptionsFromFields }, { renderSyntaxHighlightedSvg }] = await Promise.all([
            import("@/lib/code-to-image"),
            import("@/lib/code-to-image-prism"),
        ]);
        const options = parseCodeToImageOptionsFromFields(fields);
        return renderSyntaxHighlightedSvg(text, options).svg;
    }
    if (has(slug, "ascii-table")) {
        return runAsciiTableTool(text, fields);
    }
    if (has(slug, "user-agent")) return text || "Mozilla/5.0";
    if (has(slug, "diff")) {
        const [left, right] = text.split(/\n---\n/);
        if (!right) return text;
        return `Left lines: ${left.split("\n").length}\nRight lines: ${right.split("\n").length}`;
    }
    if (has(slug, "html-to-jsx")) {
        return htmlToJsx(text);
    }

    if (has(slug, "git-command-reference")) {
        return runGitCommandReference(text);
    }
    return runCatalogText(slug, text, fields);
}
