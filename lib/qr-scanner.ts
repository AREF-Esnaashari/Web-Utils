export const ACCEPTED_QR_MIME_TYPES = [
    "image/png",
    "image/jpeg",
    "image/webp",
    "image/svg+xml",
] as const;

const ACCEPTED_QR_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp", ".svg"] as const;
export const MAX_QR_IMAGE_BYTES = 20 * 1024 * 1024;

export type QrPayloadKind =
    | "url"
    | "wifi"
    | "otpauth"
    | "vcard"
    | "email"
    | "phone"
    | "sms"
    | "geo"
    | "json"
    | "text";

export interface QrPayloadField {
    label: string;
    value: string;
}

export interface ParsedQrPayload {
    kind: QrPayloadKind;
    kindLabel: string;
    rawValue: string;
    summary: string;
    safeUrl: string | null;
    fields: QrPayloadField[];
}

export interface QrDecodeHit {
    rawValue: string;
    engine: "barcode-detector" | "zxing";
    payload: ParsedQrPayload;
}

export interface QrImageValidationResult {
    valid: boolean;
    error?: string;
}

export interface NativeQrSupport {
    available: boolean;
}

export interface NativeBarcodeDetection {
    rawValue?: string;
    format?: string;
}

export interface NativeBarcodeDetectorLike {
    detect(image: ImageBitmapSource): Promise<NativeBarcodeDetection[]>;
}

export interface NativeBarcodeDetectorConstructor {
    new (options?: { formats?: string[] }): NativeBarcodeDetectorLike;
    getSupportedFormats?: () => Promise<string[]>;
}

export function validateQrImageFile(file: {
    name?: string;
    type?: string;
    size: number;
}): QrImageValidationResult {
    if (!Number.isFinite(file.size) || file.size <= 0) {
        return {
            valid: false,
            error: "The selected file is empty. Choose a valid PNG, JPEG, WebP, or SVG QR code image.",
        };
    }

    if (file.size > MAX_QR_IMAGE_BYTES) {
        const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
        return {
            valid: false,
            error: `Image is too large (${sizeMb} MB). Keep QR code images under 20 MB.`,
        };
    }

    const mime = (file.type ?? "").trim().toLowerCase();
    const name = (file.name ?? "").trim().toLowerCase();
    const hasAllowedMime = (ACCEPTED_QR_MIME_TYPES as readonly string[]).includes(mime);
    const hasAllowedExt = ACCEPTED_QR_EXTENSIONS.some((ext) => name.endsWith(ext));

    if (mime && !hasAllowedMime) {
        return {
            valid: false,
            error: `Unsupported image format "${file.type}". Upload or paste a PNG, JPEG, WebP, or SVG image.`,
        };
    }

    if (!mime && !hasAllowedExt) {
        return {
            valid: false,
            error: "Unsupported file type. Upload or paste a PNG, JPEG, WebP, or SVG image.",
        };
    }

    return { valid: true };
}

function unescapeWifiSegment(segment: string): string {
    return segment.replace(/\\([\\;,:"])/g, "$1");
}

function splitEscapedSemicolons(body: string): string[] {
    const parts: string[] = [];
    let current = "";
    let escaped = false;
    for (let i = 0; i < body.length; i++) {
        const ch = body[i];
        if (escaped) {
            current += `\\${ch}`;
            escaped = false;
            continue;
        }
        if (ch === "\\") {
            escaped = true;
            continue;
        }
        if (ch === ";") {
            parts.push(current);
            current = "";
            continue;
        }
        current += ch;
    }
    if (escaped) current += "\\";
    if (current) parts.push(current);
    return parts;
}

function parseWifiPayload(raw: string): ParsedQrPayload {
    const body = raw.slice(5);
    const tokens = splitEscapedSemicolons(body);
    let ssid = "";
    let encryption = "Open";
    let password = "";
    let hidden = "No";

    for (const token of tokens) {
        const colon = token.indexOf(":");
        if (colon === -1) continue;
        const key = token.slice(0, colon).toUpperCase();
        const val = unescapeWifiSegment(token.slice(colon + 1));
        if (key === "S") ssid = val;
        else if (key === "T") encryption = val === "nopass" || !val ? "None (Open)" : val;
        else if (key === "P") password = val;
        else if (key === "H" && val.toLowerCase() === "true") hidden = "Yes";
    }

    const fields: QrPayloadField[] = [
        { label: "Network (SSID)", value: ssid || "(Unnamed network)" },
        { label: "Security", value: encryption },
    ];
    if (password) fields.push({ label: "Password", value: password });
    fields.push({ label: "Hidden SSID", value: hidden });

    return {
        kind: "wifi",
        kindLabel: "Wi-Fi Network",
        rawValue: raw,
        summary: ssid ? `Wi-Fi network "${ssid}" (${encryption})` : "Wi-Fi configuration",
        safeUrl: null,
        fields,
    };
}

function parseVcardPayload(raw: string): ParsedQrPayload {
    const lines = raw.split(/\r?\n/);
    const fields: QrPayloadField[] = [];
    const pickValue = (prefix: string): string | null => {
        const match = lines.find((line) => line.toUpperCase().startsWith(prefix));
        if (!match) return null;
        const idx = match.indexOf(":");
        return idx === -1 ? null : match.slice(idx + 1).trim();
    };

    const fn = pickValue("FN:") ?? pickValue("N:");
    const org = pickValue("ORG:");
    const tel = pickValue("TEL");
    const email = pickValue("EMAIL");

    if (fn) fields.push({ label: "Name", value: fn.replace(/;/g, " ").trim() });
    if (org) fields.push({ label: "Organization", value: org });
    if (tel) fields.push({ label: "Phone", value: tel });
    if (email) fields.push({ label: "Email", value: email });

    return {
        kind: "vcard",
        kindLabel: "Contact (vCard)",
        rawValue: raw,
        summary: fn ? `Contact card for ${fn}` : "vCard contact payload",
        safeUrl: null,
        fields,
    };
}

export function parseQrPayload(rawValue: string): ParsedQrPayload {
    const raw = rawValue;
    const trimmed = raw.trim();
    if (!trimmed) {
        return {
            kind: "text",
            kindLabel: "Empty Payload",
            rawValue: raw,
            summary: "QR code contained whitespace only.",
            safeUrl: null,
            fields: [],
        };
    }

    if (/^WIFI:/i.test(trimmed)) {
        return parseWifiPayload(trimmed);
    }

    if (/^BEGIN:VCARD/i.test(trimmed)) {
        return parseVcardPayload(trimmed);
    }

    if (/^otpauth:\/\//i.test(trimmed)) {
        try {
            const parsed = new URL(trimmed);
            const type = parsed.hostname.toUpperCase() || "TOTP";
            const label = decodeURIComponent(parsed.pathname.replace(/^\/+/, ""));
            const issuer = parsed.searchParams.get("issuer") ?? "";
            const period = parsed.searchParams.get("period") ?? "30";
            const digits = parsed.searchParams.get("digits") ?? "6";
            const fields: QrPayloadField[] = [{ label: "Type", value: type }];
            if (issuer) fields.push({ label: "Issuer", value: issuer });
            if (label) fields.push({ label: "Account", value: label });
            fields.push({ label: "Code length", value: `${digits} digits (${period}s)` });
            return {
                kind: "otpauth",
                kindLabel: "Authenticator (2FA)",
                rawValue: raw,
                summary: issuer ? `2FA setup for ${issuer}` : "OTP Authenticator provisioning URI",
                safeUrl: null,
                fields,
            };
        } catch {
            // Fall through to text if malformed otpauth URI
        }
    }

    if (/^mailto:/i.test(trimmed)) {
        const withoutScheme = trimmed.slice(7);
        const [recipientPart, query = ""] = withoutScheme.split("?");
        const params = new URLSearchParams(query);
        const fields: QrPayloadField[] = [];
        if (recipientPart) fields.push({ label: "To", value: decodeURIComponent(recipientPart) });
        const subject = params.get("subject");
        if (subject) fields.push({ label: "Subject", value: subject });
        const body = params.get("body");
        if (body) fields.push({ label: "Body", value: body });
        return {
            kind: "email",
            kindLabel: "Email Address",
            rawValue: raw,
            summary: recipientPart ? `Email to ${decodeURIComponent(recipientPart)}` : "Email link",
            safeUrl: null,
            fields,
        };
    }

    if (/^tel:/i.test(trimmed)) {
        const number = trimmed.slice(4).trim();
        return {
            kind: "phone",
            kindLabel: "Phone Number",
            rawValue: raw,
            summary: `Phone number ${number}`,
            safeUrl: null,
            fields: number ? [{ label: "Number", value: number }] : [],
        };
    }

    if (/^(?:smsto|sms):/i.test(trimmed)) {
        const body = trimmed.replace(/^(?:smsto|sms):/i, "");
        const [recipient, message] = body.split(":");
        const fields: QrPayloadField[] = [];
        if (recipient) fields.push({ label: "Recipient", value: recipient });
        if (message) fields.push({ label: "Message", value: message });
        return {
            kind: "sms",
            kindLabel: "SMS Message",
            rawValue: raw,
            summary: recipient ? `SMS to ${recipient}` : "SMS payload",
            safeUrl: null,
            fields,
        };
    }

    if (/^geo:/i.test(trimmed)) {
        const coords = trimmed.slice(4).split("?")[0];
        const [lat, lng] = coords.split(",");
        const fields: QrPayloadField[] = [];
        if (lat) fields.push({ label: "Latitude", value: lat.trim() });
        if (lng) fields.push({ label: "Longitude", value: lng.trim() });
        return {
            kind: "geo",
            kindLabel: "Geographic Location",
            rawValue: raw,
            summary: coords ? `Coordinates ${coords}` : "Location coordinates",
            safeUrl: null,
            fields,
        };
    }

    if (/^https?:\/\//i.test(trimmed)) {
        try {
            const parsed = new URL(trimmed);
            if (parsed.protocol === "http:" || parsed.protocol === "https:") {
                return {
                    kind: "url",
                    kindLabel: "Web URL",
                    rawValue: raw,
                    summary: parsed.hostname,
                    safeUrl: parsed.href,
                    fields: [
                        { label: "Origin", value: parsed.origin },
                        { label: "Path", value: `${parsed.pathname}${parsed.search}${parsed.hash}` },
                    ],
                };
            }
        } catch {
            // Treat malformed URL text safely as plain text
        }
    }

    if (
        (trimmed.startsWith("{") && trimmed.endsWith("}")) ||
        (trimmed.startsWith("[") && trimmed.endsWith("]"))
    ) {
        try {
            const parsed = JSON.parse(trimmed) as unknown;
            if (typeof parsed === "object" && parsed !== null) {
                return {
                    kind: "json",
                    kindLabel: "JSON Data",
                    rawValue: raw,
                    summary: Array.isArray(parsed)
                        ? `JSON array (${parsed.length} items)`
                        : `JSON object (${Object.keys(parsed).length} keys)`,
                    safeUrl: null,
                    fields: [],
                };
            }
        } catch {
            // Treat invalid JSON as plain text
        }
    }

    return {
        kind: "text",
        kindLabel: "Plain Text",
        rawValue: raw,
        summary: `${trimmed.length} characters`,
        safeUrl: null,
        fields: [],
    };
}

export function formatQrPayloadReport(parsed: ParsedQrPayload): string {
    const lines = [`Type: ${parsed.kindLabel}`, `Raw: ${parsed.rawValue}`];
    for (const field of parsed.fields) {
        lines.push(`${field.label}: ${field.value}`);
    }
    return lines.join("\n");
}

export function buildQrHit(
    rawValue: string,
    engine: "barcode-detector" | "zxing",
): QrDecodeHit {
    return {
        rawValue,
        engine,
        payload: parseQrPayload(rawValue),
    };
}

/**
 * Converts RGBA image pixels to grayscale luminance (0..255), alpha-blending
 * transparent pixels onto white so transparent QR exports decode cleanly.
 */
export function rgbaToLuminance(
    rgba: Uint8ClampedArray,
    width: number,
    height: number,
): Uint8ClampedArray {
    if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0) {
        throw new Error("Image dimensions must be positive integers.");
    }
    const pixelCount = width * height;
    if (rgba.length < pixelCount * 4) {
        throw new Error("RGBA buffer is shorter than expected for image dimensions.");
    }

    const luminance = new Uint8ClampedArray(pixelCount);
    for (let p = 0, i = 0; p < pixelCount; p++, i += 4) {
        const r = rgba[i];
        const g = rgba[i + 1];
        const b = rgba[i + 2];
        const a = rgba[i + 3];
        if (a === 255) {
            luminance[p] = (r + (g << 1) + b) >> 2;
        } else if (a === 0) {
            luminance[p] = 255;
        } else {
            const invAlpha = 255 - a;
            const br = (r * a + 255 * invAlpha) / 255;
            const bg = (g * a + 255 * invAlpha) / 255;
            const bb = (b * a + 255 * invAlpha) / 255;
            luminance[p] = (br + bg * 2 + bb) >> 2;
        }
    }
    return luminance;
}

export async function detectNativeQrSupport(): Promise<NativeQrSupport> {
    const ctor = (
        globalThis as unknown as { BarcodeDetector?: NativeBarcodeDetectorConstructor }
    ).BarcodeDetector;
    if (typeof ctor !== "function") {
        return { available: false };
    }
    if (typeof ctor.getSupportedFormats !== "function") {
        return { available: true };
    }
    try {
        const formats = await ctor.getSupportedFormats();
        return {
            available: formats.some(
                (fmt) => fmt.trim().toLowerCase().replace(/[\s-]+/g, "_") === "qr_code",
            ),
        };
    } catch {
        return { available: false };
    }
}

export interface ZxingQrSessionDecoder {
    decodeRgba(
        rgba: Uint8ClampedArray,
        width: number,
        height: number,
        options?: { tryInverted?: boolean },
    ): QrDecodeHit | null;
}

export async function createZxingQrDecoder(): Promise<ZxingQrSessionDecoder> {
    const zxing = await import("@zxing/library");
    const {
        BinaryBitmap,
        DecodeHintType,
        HybridBinarizer,
        NotFoundException,
        QRCodeReader,
        RGBLuminanceSource,
    } = zxing;

    const hints = new Map<number, unknown>();
    hints.set(DecodeHintType.TRY_HARDER, true);

    const reader = new QRCodeReader();

    const tryDecodeSource = (source: InstanceType<typeof RGBLuminanceSource>): QrDecodeHit | null => {
        try {
            const bitmap = new BinaryBitmap(new HybridBinarizer(source));
            const result = reader.decode(bitmap, hints);
            return buildQrHit(result.getText(), "zxing");
        } catch (err) {
            if (err instanceof NotFoundException || (err instanceof Error && err.name === "NotFoundException")) {
                return null;
            }
            return null;
        } finally {
            reader.reset();
        }
    };

    return {
        decodeRgba(rgba, width, height, options = {}) {
            const luminance = rgbaToLuminance(rgba, width, height);
            const source = new RGBLuminanceSource(luminance, width, height);
            const normal = tryDecodeSource(source);
            if (normal) return normal;

            if (options.tryInverted) {
                try {
                    const invertedBitmap = new BinaryBitmap(new HybridBinarizer(source.invert()));
                    const result = reader.decode(invertedBitmap, hints);
                    return buildQrHit(result.getText(), "zxing");
                } catch {
                    return null;
                } finally {
                    reader.reset();
                }
            }
            return null;
        },
    };
}

export async function decodeQrRgbaWithZxing(
    rgba: Uint8ClampedArray,
    width: number,
    height: number,
    options: { tryInverted?: boolean } = { tryInverted: true },
): Promise<QrDecodeHit | null> {
    const decoder = await createZxingQrDecoder();
    return decoder.decodeRgba(rgba, width, height, options);
}
