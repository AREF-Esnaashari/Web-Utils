import { decryptText } from "@/lib/web-crypto-tools";

export const FILE_ENVELOPE_MAGIC = "WUEF";
export const FILE_ENVELOPE_VERSION = 1;
export const FIXED_HEADER_SIZE = 39; // 4 (magic) + 1 (ver) + 4 (iter) + 16 (salt) + 12 (iv) + 2 (metaLen)
export const MAX_METADATA_BYTES = 4096;
export const GCM_TAG_BYTES = 16;

export const MIN_PASSPHRASE_LENGTH = 8;
export const MAX_PASSPHRASE_LENGTH = 1024;

export const DEFAULT_PBKDF2_ITERATIONS = 600_000;
export const FAST_PBKDF2_ITERATIONS = 300_000;
export const MIN_PBKDF2_ITERATIONS = 100_000;
export const MAX_PBKDF2_ITERATIONS = 2_000_000;

export const MAX_ENCRYPT_FILE_BYTES = 100 * 1024 * 1024; // 100 MB

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder("utf-8", { fatal: true });

export interface EncryptFileOptions {
    fileName: string;
    mimeType?: string;
    passphrase: string;
    iterations?: number;
    preserveFilename?: boolean;
}

export interface EncryptedFileMetadata {
    name: string;
    mime: string;
    originalSize: number;
}

export interface ParsedEncryptedHeader {
    version: number;
    iterations: number;
    salt: Uint8Array;
    iv: Uint8Array;
    metadata: EncryptedFileMetadata;
    headerBytes: Uint8Array;
    ciphertextOffset: number;
}

export interface EncryptFileResult {
    encryptedBytes: Uint8Array;
    outputFileName: string;
    iterations: number;
    originalSize: number;
    encryptedSize: number;
    plaintextSha256: string;
    metadata: EncryptedFileMetadata;
}

export interface DecryptFileResult {
    plaintextBytes: Uint8Array;
    fileName: string;
    mimeType: string;
    originalSize: number;
    iterations: number;
    plaintextSha256: string;
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
    const copy = new Uint8Array(bytes.byteLength);
    copy.set(bytes);
    return copy.buffer;
}

function assertWebCrypto(): SubtleCrypto {
    if (
        typeof globalThis.crypto?.subtle?.importKey !== "function" ||
        typeof globalThis.crypto?.getRandomValues !== "function"
    ) {
        throw new Error("File encryption requires browser Web Crypto support.");
    }
    return globalThis.crypto.subtle;
}

export function sanitizeStoredFileName(rawName: string): string {
    const leaf = rawName.split(/[/\\]/).pop() ?? "";
    const cleaned = leaf.replace(/[\0\r\n]/g, "").trim();
    return cleaned || "encrypted-file";
}

export function buildEncryptedOutputName(fileName: string, preserveFilename: boolean): string {
    if (!preserveFilename) {
        return "encrypted-file.enc";
    }
    const clean = sanitizeStoredFileName(fileName);
    return clean.toLowerCase().endsWith(".enc") ? clean : `${clean}.enc`;
}

export function isEncryptedEnvelope(bytes: Uint8Array): boolean {
    if (bytes.byteLength < FIXED_HEADER_SIZE + GCM_TAG_BYTES) return false;
    return (
        bytes[0] === 0x57 && // W
        bytes[1] === 0x55 && // U
        bytes[2] === 0x45 && // E
        bytes[3] === 0x46 && // F
        bytes[4] === FILE_ENVELOPE_VERSION
    );
}

export async function computeSha256Hex(bytes: Uint8Array): Promise<string> {
    const subtle = assertWebCrypto();
    const digest = await subtle.digest("SHA-256", toArrayBuffer(bytes));
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function validatePassphrase(passphrase: string): string {
    if (typeof passphrase !== "string" || passphrase.length < MIN_PASSPHRASE_LENGTH) {
        throw new Error(`Use a passphrase of at least ${MIN_PASSPHRASE_LENGTH} characters.`);
    }
    if (passphrase.length > MAX_PASSPHRASE_LENGTH) {
        throw new Error(`Passphrase cannot exceed ${MAX_PASSPHRASE_LENGTH} characters.`);
    }
    return passphrase;
}

export function validateEncryptionInputs(
    bytes: Uint8Array,
    options: EncryptFileOptions,
): { iterations: number; metadata: EncryptedFileMetadata; outputFileName: string } {
    if (!(bytes instanceof Uint8Array)) {
        throw new Error("File input must be a byte array.");
    }
    if (bytes.byteLength === 0) {
        throw new Error("The selected file is empty (0 bytes). Choose a non-empty file to encrypt.");
    }
    if (bytes.byteLength > MAX_ENCRYPT_FILE_BYTES) {
        const sizeMb = (bytes.byteLength / (1024 * 1024)).toFixed(1);
        throw new Error(`File is too large (${sizeMb} MB). Maximum size is 100 MB.`);
    }

    validatePassphrase(options.passphrase);

    const iterations = options.iterations ?? DEFAULT_PBKDF2_ITERATIONS;
    if (
        !Number.isInteger(iterations) ||
        iterations < MIN_PBKDF2_ITERATIONS ||
        iterations > MAX_PBKDF2_ITERATIONS
    ) {
        throw new Error(
            `PBKDF2 iterations must be a whole number between ${MIN_PBKDF2_ITERATIONS.toLocaleString("en-US")} and ${MAX_PBKDF2_ITERATIONS.toLocaleString("en-US")}.`,
        );
    }

    const preserveFilename = options.preserveFilename ?? true;
    const storedName = preserveFilename
        ? sanitizeStoredFileName(options.fileName)
        : "encrypted-file";
    const storedMime = preserveFilename
        ? (options.mimeType?.trim() || "application/octet-stream")
        : "application/octet-stream";

    const metadata: EncryptedFileMetadata = {
        name: storedName,
        mime: storedMime,
        originalSize: bytes.byteLength,
    };

    const outputFileName = buildEncryptedOutputName(options.fileName, preserveFilename);
    return { iterations, metadata, outputFileName };
}

async function deriveAesGcmKey(
    passphrase: string,
    salt: Uint8Array,
    iterations: number,
    usages: KeyUsage[],
): Promise<CryptoKey> {
    const subtle = assertWebCrypto();
    const baseKey = await subtle.importKey(
        "raw",
        toArrayBuffer(textEncoder.encode(passphrase)),
        "PBKDF2",
        false,
        ["deriveKey"],
    );
    return subtle.deriveKey(
        {
            name: "PBKDF2",
            salt: toArrayBuffer(salt),
            iterations,
            hash: "SHA-256",
        },
        baseKey,
        { name: "AES-GCM", length: 256 },
        false,
        usages,
    );
}

export async function encryptFileBytes(
    plaintextBytes: Uint8Array,
    options: EncryptFileOptions,
): Promise<EncryptFileResult> {
    const subtle = assertWebCrypto();
    const { iterations, metadata, outputFileName } = validateEncryptionInputs(plaintextBytes, options);

    let metaBytes = textEncoder.encode(JSON.stringify(metadata));
    if (metaBytes.byteLength > MAX_METADATA_BYTES) {
        metadata.name = metadata.name.slice(0, 120);
        metadata.mime = metadata.mime.slice(0, 120);
        metaBytes = textEncoder.encode(JSON.stringify(metadata));
    }

    const salt = new Uint8Array(16);
    const iv = new Uint8Array(12);
    globalThis.crypto.getRandomValues(salt);
    globalThis.crypto.getRandomValues(iv);

    const totalHeaderSize = FIXED_HEADER_SIZE + metaBytes.byteLength;
    const headerBytes = new Uint8Array(totalHeaderSize);
    const view = new DataView(headerBytes.buffer);

    headerBytes[0] = 0x57; // W
    headerBytes[1] = 0x55; // U
    headerBytes[2] = 0x45; // E
    headerBytes[3] = 0x46; // F
    headerBytes[4] = FILE_ENVELOPE_VERSION;
    view.setUint32(5, iterations, false);
    headerBytes.set(salt, 9);
    headerBytes.set(iv, 25);
    view.setUint16(37, metaBytes.byteLength, false);
    headerBytes.set(metaBytes, FIXED_HEADER_SIZE);

    const key = await deriveAesGcmKey(options.passphrase, salt, iterations, ["encrypt"]);
    const ciphertextBuffer = await subtle.encrypt(
        {
            name: "AES-GCM",
            iv: toArrayBuffer(iv),
            additionalData: toArrayBuffer(headerBytes),
            tagLength: 128,
        },
        key,
        toArrayBuffer(plaintextBytes),
    );
    const ciphertextBytes = new Uint8Array(ciphertextBuffer);

    const encryptedBytes = new Uint8Array(headerBytes.byteLength + ciphertextBytes.byteLength);
    encryptedBytes.set(headerBytes, 0);
    encryptedBytes.set(ciphertextBytes, headerBytes.byteLength);

    const plaintextSha256 = await computeSha256Hex(plaintextBytes);

    return {
        encryptedBytes,
        outputFileName,
        iterations,
        originalSize: plaintextBytes.byteLength,
        encryptedSize: encryptedBytes.byteLength,
        plaintextSha256,
        metadata,
    };
}

export function parseEncryptedFileHeader(envelopeBytes: Uint8Array): ParsedEncryptedHeader {
    if (!(envelopeBytes instanceof Uint8Array) || envelopeBytes.byteLength < FIXED_HEADER_SIZE + GCM_TAG_BYTES) {
        throw new Error("File is too small or not a valid Web Utils encrypted file (.enc).");
    }

    if (
        envelopeBytes[0] !== 0x57 ||
        envelopeBytes[1] !== 0x55 ||
        envelopeBytes[2] !== 0x45 ||
        envelopeBytes[3] !== 0x46
    ) {
        throw new Error("Unrecognized file header. Only files encrypted with Web Utils (WUEF format) can be decrypted here.");
    }

    const version = envelopeBytes[4];
    if (version !== FILE_ENVELOPE_VERSION) {
        throw new Error(`Unsupported encrypted file version (${version}).`);
    }

    const view = new DataView(envelopeBytes.buffer, envelopeBytes.byteOffset, envelopeBytes.byteLength);
    const iterations = view.getUint32(5, false);
    if (iterations < MIN_PBKDF2_ITERATIONS || iterations > MAX_PBKDF2_ITERATIONS) {
        throw new Error("Encrypted file header specifies an invalid PBKDF2 iteration count.");
    }

    const metaLen = view.getUint16(37, false);
    const ciphertextOffset = FIXED_HEADER_SIZE + metaLen;
    if (metaLen > MAX_METADATA_BYTES || ciphertextOffset + GCM_TAG_BYTES > envelopeBytes.byteLength) {
        throw new Error("Encrypted file header metadata length is invalid or truncated.");
    }

    let parsedMeta: unknown;
    try {
        const metaJson = textDecoder.decode(envelopeBytes.subarray(FIXED_HEADER_SIZE, ciphertextOffset));
        parsedMeta = JSON.parse(metaJson);
    } catch {
        throw new Error("Encrypted file header metadata is corrupted.");
    }

    if (!parsedMeta || typeof parsedMeta !== "object") {
        throw new Error("Encrypted file header metadata is invalid.");
    }

    const rawMeta = parsedMeta as Record<string, unknown>;
    const metadata: EncryptedFileMetadata = {
        name: sanitizeStoredFileName(typeof rawMeta.name === "string" ? rawMeta.name : "decrypted-file"),
        mime: typeof rawMeta.mime === "string" && rawMeta.mime.trim() ? rawMeta.mime : "application/octet-stream",
        originalSize: typeof rawMeta.originalSize === "number" ? rawMeta.originalSize : 0,
    };

    return {
        version,
        iterations,
        salt: envelopeBytes.slice(9, 25),
        iv: envelopeBytes.slice(25, 37),
        metadata,
        headerBytes: envelopeBytes.slice(0, ciphertextOffset),
        ciphertextOffset,
    };
}

export async function decryptFileBytes(
    envelopeBytes: Uint8Array,
    passphrase: string,
): Promise<DecryptFileResult> {
    const subtle = assertWebCrypto();
    validatePassphrase(passphrase);
    const header = parseEncryptedFileHeader(envelopeBytes);

    const key = await deriveAesGcmKey(passphrase, header.salt, header.iterations, ["decrypt"]);
    const ciphertext = envelopeBytes.subarray(header.ciphertextOffset);

    let plaintextBuffer: ArrayBuffer;
    try {
        plaintextBuffer = await subtle.decrypt(
            {
                name: "AES-GCM",
                iv: toArrayBuffer(header.iv),
                additionalData: toArrayBuffer(header.headerBytes),
                tagLength: 128,
            },
            key,
            toArrayBuffer(ciphertext),
        );
    } catch {
        throw new Error("Wrong passphrase, or the encrypted file was modified or corrupted.");
    }

    const plaintextBytes = new Uint8Array(plaintextBuffer);
    const plaintextSha256 = await computeSha256Hex(plaintextBytes);

    return {
        plaintextBytes,
        fileName: header.metadata.name,
        mimeType: header.metadata.mime,
        originalSize: plaintextBytes.byteLength,
        iterations: header.iterations,
        plaintextSha256,
    };
}

export function formatEncryptFileSummary(result: EncryptFileResult): string {
    return [
        `Encrypted file: ${result.outputFileName}`,
        `Cipher: AES-256-GCM (PBKDF2-HMAC-SHA-256, ${result.iterations.toLocaleString("en-US")} iterations)`,
        `Original size: ${result.originalSize} bytes`,
        `Encrypted size: ${result.encryptedSize} bytes`,
        `Plaintext SHA-256: ${result.plaintextSha256}`,
    ].join("\n");
}

export function formatDecryptFileSummary(result: DecryptFileResult): string {
    return [
        `Restored file: ${result.fileName}`,
        `MIME type: ${result.mimeType}`,
        `Cipher: AES-256-GCM (PBKDF2-HMAC-SHA-256, ${result.iterations.toLocaleString("en-US")} iterations)`,
        `Recovered size: ${result.originalSize} bytes`,
        `Verified SHA-256: ${result.plaintextSha256}`,
    ].join("\n");
}

export function stripEncryptedExtension(fileName?: string): string {
    const clean = sanitizeStoredFileName(fileName ?? "");
    const stripped = clean.replace(/\.(enc|wuef)$/i, "");
    return stripped && stripped !== clean ? stripped : "decrypted-file.txt";
}

export function resolveRecoveredFileName(defaultName: string, overrideName?: string): string {
    const custom = overrideName?.trim();
    if (custom) {
        return sanitizeStoredFileName(custom);
    }
    return sanitizeStoredFileName(defaultName);
}

export type EncryptedFormatKind = "wuef-v1" | "wu1-text";

export interface EncryptedEnvelopeInspection {
    kind: EncryptedFormatKind;
    formatLabel: string;
    iterations: number;
    storedFileName: string;
    storedMime: string;
    storedOriginalSize: number | null;
}

function tryParseWu1TokenText(bytes: Uint8Array): { token: string; iterations: number } | null {
    if (bytes.byteLength < 10) return null;
    if (bytes[0] !== 0x57 || bytes[1] !== 0x55 || bytes[2] !== 0x31 || bytes[3] !== 0x2e) {
        return null; // Fast check for leading "WU1."
    }
    let decoded: string;
    try {
        decoded = textDecoder.decode(bytes).trim();
    } catch {
        return null;
    }
    const parts = decoded.split(".");
    if (parts.length !== 5 || parts[0] !== "WU1") return null;
    const iterations = Number(parts[1]);
    if (!Number.isInteger(iterations) || iterations < 1000 || iterations > 10_000_000) {
        return null;
    }
    return { token: decoded, iterations };
}

export function inspectEncryptedEnvelope(
    envelopeBytes: Uint8Array,
    sourceFileName?: string,
): EncryptedEnvelopeInspection {
    if (!(envelopeBytes instanceof Uint8Array) || envelopeBytes.byteLength === 0) {
        throw new Error("The selected file is empty (0 bytes). Choose an encrypted file to decrypt.");
    }
    if (envelopeBytes.byteLength > MAX_ENCRYPT_FILE_BYTES) {
        const sizeMb = (envelopeBytes.byteLength / (1024 * 1024)).toFixed(1);
        throw new Error(`File is too large (${sizeMb} MB). Maximum supported size is 100 MB.`);
    }

    if (
        envelopeBytes.byteLength >= 4 &&
        envelopeBytes[0] === 0x57 &&
        envelopeBytes[1] === 0x55 &&
        envelopeBytes[2] === 0x45 &&
        envelopeBytes[3] === 0x46
    ) {
        const header = parseEncryptedFileHeader(envelopeBytes);
        return {
            kind: "wuef-v1",
            formatLabel: "WUEF v1 Authenticated Binary",
            iterations: header.iterations,
            storedFileName: header.metadata.name,
            storedMime: header.metadata.mime,
            storedOriginalSize: header.metadata.originalSize,
        };
    }

    const wu1 = tryParseWu1TokenText(envelopeBytes);
    if (wu1) {
        return {
            kind: "wu1-text",
            formatLabel: "WU1 Encrypted Text Token",
            iterations: wu1.iterations,
            storedFileName: stripEncryptedExtension(sourceFileName),
            storedMime: "text/plain;charset=utf-8",
            storedOriginalSize: null,
        };
    }

    throw new Error(
        "Unrecognized encrypted file. Choose a .enc file from Encrypt File (WUEF) or a text file from Encrypt Text (WU1).",
    );
}

export async function decryptAnyFileBytes(
    envelopeBytes: Uint8Array,
    passphrase: string,
    sourceFileName?: string,
): Promise<DecryptFileResult & { formatKind: EncryptedFormatKind }> {
    const info = inspectEncryptedEnvelope(envelopeBytes, sourceFileName);
    validatePassphrase(passphrase);

    if (info.kind === "wuef-v1") {
        const res = await decryptFileBytes(envelopeBytes, passphrase);
        return { ...res, formatKind: "wuef-v1" };
    }

    const wu1 = tryParseWu1TokenText(envelopeBytes);
    if (!wu1) {
        throw new Error("Encrypted text token is invalid.");
    }
    const plaintextText = await decryptText({ text: wu1.token, passphrase });
    const plaintextBytes = textEncoder.encode(plaintextText);
    const plaintextSha256 = await computeSha256Hex(plaintextBytes);

    return {
        plaintextBytes,
        fileName: info.storedFileName,
        mimeType: info.storedMime,
        originalSize: plaintextBytes.byteLength,
        iterations: info.iterations,
        plaintextSha256,
        formatKind: "wu1-text",
    };
}

export function extractUtf8TextPreview(
    bytes: Uint8Array,
    maxBytes = 16_384,
): { text: string; truncated: boolean } | null {
    if (bytes.byteLength === 0) {
        return { text: "", truncated: false };
    }
    const truncated = bytes.byteLength > maxBytes;
    const sample = truncated ? bytes.subarray(0, maxBytes) : bytes;

    for (let i = 0; i < sample.length; i++) {
        if (sample[i] === 0) return null; // Binary file
    }

    try {
        // When truncated mid-multibyte UTF-8 sequence, trim up to 3 trailing bytes safely.
        let sliceEnd = sample.length;
        for (let attempt = 0; attempt < 4; attempt++) {
            try {
                const text = new TextDecoder("utf-8", { fatal: true }).decode(
                    sample.subarray(0, sliceEnd),
                );
                return { text, truncated };
            } catch {
                if (!truncated || sliceEnd <= 1) return null;
                sliceEnd -= 1;
            }
        }
        return null;
    } catch {
        return null;
    }
}
