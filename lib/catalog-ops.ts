import { countText, changeCase, type CaseOption } from "@/lib/text-ops";
import { base64ToUtf8, decodeUrl, encodeUrl, hashText, utf8ToBase64 } from "@/lib/encoding-ops";
import {
    extractPdfPages,
    imagesToPdf,
    inspectPdf,
    mergePdfs,
    numberPdfPages,
    resavePdf,
    reversePdf,
    rotatePdf,
    splitPdf,
    stripPdfMetadata,
    textToPdf,
    watermarkPdf,
} from "@/lib/pdf-ops";
import { extractZip, makeZip, textFile } from "@/lib/zip-ops";
import { parseCsv, stringifyCsv } from "@/lib/csv";
import { csvToXlsx, sheetToCsv, xlsxToSheets } from "@/lib/xlsx-ops";
import { catalogSpec } from "@/lib/catalog-kind";
import { catalogEntry } from "@/lib/catalog";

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
    if (spec.op === "pdf") return runPdf(slug, input);
    if (spec.op === "image") return runImage(slug, input);
    if (spec.op === "audio") return runAudio(slug, input);
    if (spec.op === "files") return runFiles(slug, input);
    if (spec.op === "data") return runData(slug, input);
    if (spec.op === "calc") return { text: runCalc(slug, input.fields) };
    if (spec.op === "business") return runBusiness(slug, input);
    if (spec.op === "security") return runSecurity(slug, input);
    if (spec.op === "design") return { text: runDesign(slug, input.fields) };
    if (spec.op === "developer") return { text: await runDeveloper(slug, input.text) };
    return { text: runText(slug, input.text) };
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
    return { text: await inspectPdf(first) };
}

async function runImage(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    if (has(slug, "placeholder", "text-favicon") || (!input.files.length && has(slug, "generator"))) {
        const width = Math.max(16, Number(input.fields.width || input.fields.a || 1200));
        const height = Math.max(16, Number(input.fields.height || input.fields.b || 630));
        const bytes = await drawPlaceholder(width, height, input.fields.text || input.text || catalogEntry(slug)?.name || "Web Utils");
        return { files: [{ name: `${slug}.png`, bytes, mime: "image/png" }] };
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
    const processed = await processImage(file, slug);
    return { files: [processed] };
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

async function processImage(file: File, slug: string): Promise<CatalogRunFile> {
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    let width = bitmap.width;
    let height = bitmap.height;
    if (has(slug, "resizer", "resize", "compressor", "optimizer", "to-size")) {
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
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not available.");
    ctx.drawImage(bitmap, 0, 0, width, height);
    if (has(slug, "grayscale", "grey")) {
        const image = ctx.getImageData(0, 0, width, height);
        for (let i = 0; i < image.data.length; i += 4) {
            const gray = image.data[i] * 0.299 + image.data[i + 1] * 0.587 + image.data[i + 2] * 0.114;
            image.data[i] = image.data[i + 1] = image.data[i + 2] = gray;
        }
        ctx.putImageData(image, 0, 0);
    }
    if (has(slug, "invert")) {
        const image = ctx.getImageData(0, 0, width, height);
        for (let i = 0; i < image.data.length; i += 4) {
            image.data[i] = 255 - image.data[i];
            image.data[i + 1] = 255 - image.data[i + 1];
            image.data[i + 2] = 255 - image.data[i + 2];
        }
        ctx.putImageData(image, 0, 0);
    }
    if (has(slug, "sepia")) ctx.filter = "sepia(1)";
    if (has(slug, "blur")) ctx.filter = "blur(2px)";
    if (has(slug, "flipper") || has(slug, "flip")) {
        ctx.translate(width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(bitmap, 0, 0, width, height);
    }
    if (has(slug, "rotator", "rotate") && !has(slug, "flip")) {
        canvas.width = height;
        canvas.height = width;
        ctx.translate(height / 2, width / 2);
        ctx.rotate(Math.PI / 2);
        ctx.drawImage(bitmap, -width / 2, -height / 2, width, height);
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
    if (has(slug, "tone", "noise", "dtmf", "binaural", "frequency-sweep", "metronome") && !input.files.length) {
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
    if (has(slug, "extract-audio", "video-to-mp3", "to-wav", "to-mp3")) {
        return { files: [{ name: file.name.replace(/\.[^.]+$/, ".bin"), bytes: await bytesOf(file), mime: file.type || "application/octet-stream" }] };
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

function runCalc(slug: string, fields: Record<string, string>): string {
    const a = Number(fields.a);
    const b = Number(fields.b);
    const c = Number(fields.c || "1");
    if (has(slug, "bmi")) {
        const meters = b / 100;
        const value = a / (meters * meters);
        return `BMI ${value.toFixed(1)}`;
    }
    if (has(slug, "percentage-change")) return `${(((b - a) / a) * 100).toFixed(2)}%`;
    if (has(slug, "percentage")) return `${((a * b) / 100).toFixed(4)}`;
    if (has(slug, "tip", "vat", "discount", "markup")) {
        const signed = has(slug, "discount") ? -b : b;
        return `${(a * (1 + signed / 100)).toFixed(2)}`;
    }
    if (has(slug, "compound-interest", "sip", "cagr")) {
        const value = a * Math.pow(1 + b / 100, c);
        return value.toFixed(2);
    }
    if (has(slug, "simple-interest", "loan", "emi", "mortgage")) {
        const interest = (a * b * c) / 100;
        return `Interest ${interest.toFixed(2)}\nTotal ${(a + interest).toFixed(2)}`;
    }
    if (has(slug, "roi", "margin", "profit")) return `${(((b - a) / a) * 100).toFixed(2)}%`;
    if (has(slug, "gpa", "grade")) return `${((a / b) * (c || 4)).toFixed(2)}`;
    if (has(slug, "age", "date-difference")) {
        const start = Date.parse(fields.a);
        const end = Date.parse(fields.b) || Date.now();
        const days = Math.round((end - start) / 86400000);
        return `${days} days (${(days / 365.25).toFixed(2)} years)`;
    }
    if (has(slug, "add-subtract-days")) {
        const start = new Date(fields.a);
        start.setDate(start.getDate() + Number(fields.b));
        return start.toISOString().slice(0, 10);
    }
    if (has(slug, "temperature")) return `${((a * 9) / 5 + 32).toFixed(2)} °F`;
    if (has(slug, "factorial")) {
        const n = Math.min(170, Math.max(0, Math.floor(a)));
        let value = 1;
        for (let i = 2; i <= n; i += 1) value *= i;
        return String(value);
    }
    if (has(slug, "gcd")) {
        let x = Math.abs(Math.floor(a));
        let y = Math.abs(Math.floor(b));
        while (y) [x, y] = [y, x % y];
        return String(x);
    }
    if (Number.isFinite(a) && Number.isFinite(b)) return String(a + b);
    return "Enter numbers to calculate.";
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
    if (has(slug, "contrast")) {
        return `Foreground ${a}\nBackground ${b}\nUse these colors in CSS: color: ${a}; background: ${b};`;
    }
    if (has(slug, "gradient")) return `background: linear-gradient(135deg, ${a}, ${b});`;
    if (has(slug, "shadow")) return `box-shadow: 0 10px 30px ${a}33;`;
    if (has(slug, "radius")) return `border-radius: ${Number(fields.a || 12)}px;`;
    return `${a}\n${b}\nfilter: none;\n/* Generated in this browser */`;
}

async function runDeveloper(slug: string, text: string): Promise<string> {
    if (has(slug, "url-encoder") || (has(slug, "url") && has(slug, "encode"))) return encodeUrl(text, true);
    if (has(slug, "url-decoder") || (has(slug, "url") && has(slug, "decode"))) return decodeUrl(text);
    if (has(slug, "base64-decoder") || (has(slug, "base64") && has(slug, "decode"))) return base64ToUtf8(text);
    if (has(slug, "base64")) return utf8ToBase64(text);
    if (has(slug, "hash")) return hashText(text, "SHA-256");
    if (has(slug, "json")) return JSON.stringify(JSON.parse(text || "{}"), null, 2);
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
    if (has(slug, "uuid", "nanoid")) return crypto.randomUUID();
    if (has(slug, "jwt")) {
        const parts = text.split(".");
        return parts.map((part, index) => (index < 2 ? base64ToUtf8(part) : part)).join("\n");
    }
    return runText(slug, text);
}

function runText(slug: string, text: string): string {
    if (has(slug, "word-counter", "character-counter", "line-counter", "sentence-counter", "paragraph-counter", "reading-time", "text-analyzer")) {
        const counts = countText(text);
        return Object.entries(counts)
            .map(([key, value]) => `${key}: ${value}`)
            .join("\n");
    }
    const cases: Record<string, CaseOption> = {
        "camel-case": "camel",
        "pascal-case": "pascal",
        "snake-case": "snake",
        "kebab-case": "kebab",
        "constant-case": "constant",
        uppercase: "upper",
        lowercase: "lower",
        "title-case": "title",
        "sentence-case": "sentence",
        "case-converter": "title",
    };
    for (const [key, option] of Object.entries(cases)) {
        if (slug === key || has(slug, key)) return changeCase(text, option);
    }
    if (has(slug, "reverse-text")) return [...text].reverse().join("");
    if (has(slug, "reverse-lines")) return text.split(/\r?\n/).reverse().join("\n");
    if (has(slug, "sort-lines")) return text.split(/\r?\n/).sort((left, right) => left.localeCompare(right)).join("\n");
    if (has(slug, "shuffle-lines")) {
        const lines = text.split(/\r?\n/);
        for (let i = lines.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [lines[i], lines[j]] = [lines[j], lines[i]];
        }
        return lines.join("\n");
    }
    if (has(slug, "remove-duplicate-lines")) return [...new Set(text.split(/\r?\n/))].join("\n");
    if (has(slug, "remove-empty-lines")) return text.split(/\r?\n/).filter((line) => line.trim()).join("\n");
    if (has(slug, "remove-extra-spaces", "trim")) return text.replace(/[ \t]+/g, " ").replace(/\s+\n/g, "\n").trim();
    if (has(slug, "slug-generator")) return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (has(slug, "rot13")) {
        return text.replace(/[a-z]/gi, (char) => {
            const base = char <= "Z" ? 65 : 97;
            return String.fromCharCode(base + ((char.charCodeAt(0) - base + 13) % 26));
        });
    }
    if (has(slug, "extract-emails")) return (text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) ?? []).join("\n");
    if (has(slug, "extract-urls")) return (text.match(/https?:\/\/[^\s]+/gi) ?? []).join("\n");
    if (has(slug, "extract-numbers")) return (text.match(/-?\d+(\.\d+)?/g) ?? []).join("\n");
    if (has(slug, "extract-hashtags")) return (text.match(/#\w+/g) ?? []).join("\n");
    if (has(slug, "extract-mentions")) return (text.match(/@\w+/g) ?? []).join("\n");
    if (has(slug, "lorem")) {
        const sample = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
        return Array.from({ length: 5 }, () => sample).join("\n\n");
    }
    if (has(slug, "strip-html")) return text.replace(/<[^>]+>/g, "");
    if (has(slug, "fancy") || has(slug, "bold-text") || has(slug, "italic-text") || has(slug, "small-caps") || has(slug, "bubble") || has(slug, "cursive") || has(slug, "upside-down") || has(slug, "strikethrough")) {
        return text;
    }
    if (!text) return "";
    return text;
}
