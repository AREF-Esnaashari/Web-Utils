export const SECRET_KEY_FORMATS = [
    "hex",
    "hex-upper",
    "base64",
    "base64url",
    "base32",
    "base62",
    "unambiguous",
    "uuid-v4",
] as const;

export type SecretKeyFormat = (typeof SECRET_KEY_FORMATS)[number];

export const SECRET_KEY_PRESET_IDS = [
    "custom",
    "jwt-hs256",
    "jwt-hs512",
    "aes-256",
    "hmac-sha256",
    "session-secret",
    "webhook-secret",
    "api-key",
    "app-secret-512",
    "recovery-key",
    "uuid-v4",
] as const;

export type SecretKeyPresetId = (typeof SECRET_KEY_PRESET_IDS)[number];

export const SECRET_KEY_SEPARATORS = ["none", "dash", "space"] as const;

export type SecretKeySeparator = (typeof SECRET_KEY_SEPARATORS)[number];

export const MIN_BYTE_LENGTH = 8;
export const MAX_BYTE_LENGTH = 512;
export const DEFAULT_BYTE_LENGTH = 32;

export const MIN_KEY_COUNT = 1;
export const MAX_KEY_COUNT = 50;
export const DEFAULT_KEY_COUNT = 1;

export const MAX_PREFIX_LENGTH = 32;
export const MIN_GROUP_SIZE = 4;
export const MAX_GROUP_SIZE = 16;
export const DEFAULT_GROUP_SIZE = 4;
export const DEFAULT_ENV_KEY_NAME = "SECRET_KEY";

export const QUICK_BIT_STRENGTHS = [128, 192, 256, 384, 512] as const;

const PREFIX_PATTERN = /^[A-Za-z0-9_.-]*$/;
const ENV_KEY_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;

const BASE64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const BASE62_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const UNAMBIGUOUS_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

export interface SecretKeyPreset {
    id: SecretKeyPresetId;
    label: string;
    description: string;
    format: SecretKeyFormat;
    byteLength: number;
    prefix: string;
    separator: SecretKeySeparator;
    groupSize: number;
    envKeyName: string;
}

export const SECRET_KEY_PRESETS: readonly SecretKeyPreset[] = [
    {
        id: "custom",
        label: "Custom Key",
        description: "Configure custom format, bit strength, prefix, and grouping.",
        format: "hex",
        byteLength: 32,
        prefix: "",
        separator: "none",
        groupSize: 4,
        envKeyName: "SECRET_KEY",
    },
    {
        id: "jwt-hs256",
        label: "JWT HS256 Secret (256-bit)",
        description: "URL-safe Base64 signing key sized for HMAC-SHA256 JWTs.",
        format: "base64url",
        byteLength: 32,
        prefix: "",
        separator: "none",
        groupSize: 4,
        envKeyName: "JWT_SECRET",
    },
    {
        id: "jwt-hs512",
        label: "JWT HS512 Secret (512-bit)",
        description: "512-bit URL-safe Base64 key sized for HMAC-SHA512 JWTs.",
        format: "base64url",
        byteLength: 64,
        prefix: "",
        separator: "none",
        groupSize: 4,
        envKeyName: "JWT_SECRET",
    },
    {
        id: "aes-256",
        label: "AES-256 Key (Hex)",
        description: "256-bit raw symmetric key encoded as 64 lowercase hex characters.",
        format: "hex",
        byteLength: 32,
        prefix: "",
        separator: "none",
        groupSize: 4,
        envKeyName: "ENCRYPTION_KEY",
    },
    {
        id: "hmac-sha256",
        label: "HMAC-SHA256 Key (Hex)",
        description: "256-bit signing key for request signatures and MACs.",
        format: "hex",
        byteLength: 32,
        prefix: "",
        separator: "none",
        groupSize: 4,
        envKeyName: "HMAC_SECRET",
    },
    {
        id: "session-secret",
        label: "Session / Cookie Secret",
        description: "256-bit Base64URL secret for framework session and auth cookies.",
        format: "base64url",
        byteLength: 32,
        prefix: "",
        separator: "none",
        groupSize: 4,
        envKeyName: "SESSION_SECRET",
    },
    {
        id: "webhook-secret",
        label: "Webhook Secret (whsec_)",
        description: "Prefixed 256-bit Base64URL secret for webhook payload verification.",
        format: "base64url",
        byteLength: 32,
        prefix: "whsec_",
        separator: "none",
        groupSize: 4,
        envKeyName: "WEBHOOK_SECRET",
    },
    {
        id: "api-key",
        label: "API Key Token (sk_live_)",
        description: "Unbiased Base62 alphanumeric API token with at least 256 bits of entropy.",
        format: "base62",
        byteLength: 32,
        prefix: "sk_live_",
        separator: "none",
        groupSize: 4,
        envKeyName: "API_SECRET_KEY",
    },
    {
        id: "app-secret-512",
        label: "App Secret Key Base (512-bit)",
        description: "64-byte (512-bit) lowercase hex application key base.",
        format: "hex",
        byteLength: 64,
        prefix: "",
        separator: "none",
        groupSize: 4,
        envKeyName: "SECRET_KEY_BASE",
    },
    {
        id: "recovery-key",
        label: "Recovery Key (Grouped)",
        description: "Grouped unambiguous characters excluding 0/O and 1/I/l for human entry.",
        format: "unambiguous",
        byteLength: 20,
        prefix: "",
        separator: "dash",
        groupSize: 5,
        envKeyName: "RECOVERY_KEY",
    },
    {
        id: "uuid-v4",
        label: "UUID v4 Token (128-bit)",
        description: "RFC 4122 random version 4 UUID generated with Web Crypto.",
        format: "uuid-v4",
        byteLength: 16,
        prefix: "",
        separator: "none",
        groupSize: 4,
        envKeyName: "CLIENT_SECRET_ID",
    },
];

export const SECRET_KEY_FORMAT_META: Record<
    SecretKeyFormat,
    { label: string; shortLabel: string; description: string }
> = {
    hex: {
        label: "Hexadecimal (lowercase)",
        shortLabel: "Hex",
        description: "Lowercase base-16 (0–9, a–f); 2 characters per byte.",
    },
    "hex-upper": {
        label: "Hexadecimal (uppercase)",
        shortLabel: "HEX",
        description: "Uppercase base-16 (0–9, A–F); 2 characters per byte.",
    },
    base64: {
        label: "Base64 (standard)",
        shortLabel: "Base64",
        description: "RFC 4648 standard Base64 with = padding.",
    },
    base64url: {
        label: "Base64URL (URL-safe)",
        shortLabel: "Base64URL",
        description: "URL-safe Base64 using - and _ without padding; ideal for .env and JWTs.",
    },
    base32: {
        label: "Base32 (RFC 4648)",
        shortLabel: "Base32",
        description: "Uppercase A–Z and 2–7 without padding; compatible with TOTP and 2FA secrets.",
    },
    base62: {
        label: "Base62 (Alphanumeric)",
        shortLabel: "Base62",
        description: "Alphanumeric 0–9, A–Z, a–z via rejection sampling; no symbols.",
    },
    unambiguous: {
        label: "Unambiguous Alphanumeric",
        shortLabel: "Readable",
        description: "Omits confusing 0/O and 1/I/l characters for printed or typed keys.",
    },
    "uuid-v4": {
        label: "UUID v4 (RFC 4122)",
        shortLabel: "UUID v4",
        description: "Standard 128-bit random UUID (122 bits of entropy).",
    },
};

export interface SecretKeyGeneratorOptions {
    format?: SecretKeyFormat;
    byteLength?: number;
    count?: number;
    prefix?: string;
    separator?: SecretKeySeparator;
    groupSize?: number;
    envKeyName?: string;
}

export interface ResolvedSecretKeyOptions {
    format: SecretKeyFormat;
    byteLength: number;
    count: number;
    prefix: string;
    separator: SecretKeySeparator;
    groupSize: number;
    envKeyName: string;
}

export interface SecretKeyAlternates {
    hex: string;
    base64: string;
    base64url: string;
    base32: string;
}

export interface GeneratedSecretKey {
    index: number;
    value: string;
    rawValue: string;
    charLength: number;
    entropyBits: number;
    alternates: SecretKeyAlternates | null;
}

export interface SecretKeyStrengthInfo {
    level: "minimum" | "legacy" | "standard" | "strong" | "high";
    label: string;
    entropyBits: number;
}

export interface SecretKeyGenerationResult {
    options: ResolvedSecretKeyOptions;
    keys: GeneratedSecretKey[];
    bitLength: number;
    entropyBits: number;
    strength: SecretKeyStrengthInfo;
    envSnippet: string;
}

export type RandomBytesProvider = (length: number) => Uint8Array;

export function getPresetById(id: SecretKeyPresetId): SecretKeyPreset {
    const found = SECRET_KEY_PRESETS.find((preset) => preset.id === id);
    if (!found) {
        throw new Error(`Unknown preset "${id}".`);
    }
    return found;
}

export function defaultRandomBytes(length: number): Uint8Array {
    if (typeof globalThis.crypto?.getRandomValues !== "function") {
        throw new Error("Secure random generation requires Web Crypto (crypto.getRandomValues) in this environment.");
    }
    const out = new Uint8Array(length);
    const maxChunk = 65536;
    for (let offset = 0; offset < length; offset += maxChunk) {
        const slice = out.subarray(offset, Math.min(offset + maxChunk, length));
        globalThis.crypto.getRandomValues(slice);
    }
    return out;
}

export function validateSecretKeyOptions(options: SecretKeyGeneratorOptions = {}): ResolvedSecretKeyOptions {
    const format = options.format ?? "hex";
    if (!SECRET_KEY_FORMATS.includes(format)) {
        throw new Error(
            `Unsupported key format "${String(format)}". Expected one of: ${SECRET_KEY_FORMATS.join(", ")}.`,
        );
    }

    const rawByteLength = options.byteLength;
    let byteLength: number;
    if (format === "uuid-v4") {
        if (rawByteLength !== undefined && rawByteLength !== 16) {
            throw new Error("UUID v4 keys use a fixed length of 16 bytes (128 bits).");
        }
        byteLength = 16;
    } else {
        byteLength = rawByteLength ?? DEFAULT_BYTE_LENGTH;
        if (!Number.isInteger(byteLength) || byteLength < MIN_BYTE_LENGTH || byteLength > MAX_BYTE_LENGTH) {
            throw new Error(
                `Byte length must be a whole number between ${MIN_BYTE_LENGTH} and ${MAX_BYTE_LENGTH} bytes (${MIN_BYTE_LENGTH * 8}–${MAX_BYTE_LENGTH * 8} bits).`,
            );
        }
    }

    const count = options.count ?? DEFAULT_KEY_COUNT;
    if (!Number.isInteger(count) || count < MIN_KEY_COUNT || count > MAX_KEY_COUNT) {
        throw new Error(`Count must be a whole number between ${MIN_KEY_COUNT} and ${MAX_KEY_COUNT}.`);
    }

    const prefix = options.prefix ?? "";
    if (prefix.length > MAX_PREFIX_LENGTH) {
        throw new Error(`Prefix cannot exceed ${MAX_PREFIX_LENGTH} characters.`);
    }
    if (!PREFIX_PATTERN.test(prefix)) {
        throw new Error("Prefix may only contain letters, digits, underscores (_), hyphens (-), and dots (.).");
    }

    const separator = options.separator ?? "none";
    if (!SECRET_KEY_SEPARATORS.includes(separator)) {
        throw new Error(`Invalid separator "${String(separator)}". Expected none, dash, or space.`);
    }

    const groupSize = options.groupSize ?? DEFAULT_GROUP_SIZE;
    if (!Number.isInteger(groupSize) || groupSize < MIN_GROUP_SIZE || groupSize > MAX_GROUP_SIZE) {
        throw new Error(`Group size must be a whole number between ${MIN_GROUP_SIZE} and ${MAX_GROUP_SIZE}.`);
    }

    const envKeyName = (options.envKeyName ?? DEFAULT_ENV_KEY_NAME).trim() || DEFAULT_ENV_KEY_NAME;
    if (envKeyName.length > 64 || !ENV_KEY_PATTERN.test(envKeyName)) {
        throw new Error(
            "Environment variable name must start with a letter or underscore and use only letters, digits, and underscores (max 64 chars).",
        );
    }

    return {
        format,
        byteLength,
        count,
        prefix,
        separator,
        groupSize,
        envKeyName,
    };
}

export function encodeHex(bytes: Uint8Array, uppercase = false): string {
    let out = "";
    for (let i = 0; i < bytes.length; i++) {
        out += bytes[i].toString(16).padStart(2, "0");
    }
    return uppercase ? out.toUpperCase() : out;
}

export function encodeBase64(bytes: Uint8Array, urlSafe = false): string {
    let out = "";
    for (let i = 0; i < bytes.length; i += 3) {
        const b0 = bytes[i];
        const has1 = i + 1 < bytes.length;
        const has2 = i + 2 < bytes.length;
        const b1 = has1 ? bytes[i + 1] : 0;
        const b2 = has2 ? bytes[i + 2] : 0;
        const triple = (b0 << 16) | (b1 << 8) | b2;

        out += BASE64_ALPHABET[(triple >>> 18) & 63];
        out += BASE64_ALPHABET[(triple >>> 12) & 63];
        out += has1 ? BASE64_ALPHABET[(triple >>> 6) & 63] : urlSafe ? "" : "=";
        out += has2 ? BASE64_ALPHABET[triple & 63] : urlSafe ? "" : "=";
    }
    if (urlSafe) {
        return out.replace(/\+/g, "-").replace(/\//g, "_");
    }
    return out;
}

export function encodeBase32(bytes: Uint8Array): string {
    let out = "";
    let buffer = 0;
    let bits = 0;
    for (let i = 0; i < bytes.length; i++) {
        buffer = (buffer << 8) | bytes[i];
        bits += 8;
        while (bits >= 5) {
            bits -= 5;
            out += BASE32_ALPHABET[(buffer >>> bits) & 31];
        }
    }
    if (bits > 0) {
        out += BASE32_ALPHABET[(buffer << (5 - bits)) & 31];
    }
    return out;
}

export function formatUuidV4FromBytes(bytes: Uint8Array): string {
    if (bytes.length < 16) {
        throw new Error("UUID v4 requires at least 16 random bytes.");
    }
    const copy = new Uint8Array(bytes.subarray(0, 16));
    copy[6] = (copy[6] & 0x0f) | 0x40;
    copy[8] = (copy[8] & 0x3f) | 0x80;
    const hex = encodeHex(copy, false);
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

function generateUnbiasedAlphabetString(
    targetLength: number,
    alphabet: string,
    getBytes: RandomBytesProvider,
): string {
    const radix = alphabet.length;
    const limit = 256 - (256 % radix);
    let out = "";
    while (out.length < targetLength) {
        const needed = targetLength - out.length;
        const pool = getBytes(Math.max(needed * 2, 16));
        if (pool.length === 0) {
            throw new Error("Random byte provider returned no bytes.");
        }
        for (let i = 0; i < pool.length && out.length < targetLength; i++) {
            const byte = pool[i];
            if (byte < limit) {
                out += alphabet[byte % radix];
            }
        }
    }
    return out;
}

export function computeAlphabetTokenLength(byteLength: number, alphabetSize: number): number {
    return Math.ceil((byteLength * 8) / Math.log2(alphabetSize));
}

export function formatGroupedBody(rawBody: string, separator: SecretKeySeparator, groupSize: number): string {
    if (separator === "none") return rawBody;
    const sep = separator === "dash" ? "-" : " ";
    const groups: string[] = [];
    for (let i = 0; i < rawBody.length; i += groupSize) {
        groups.push(rawBody.slice(i, i + groupSize));
    }
    return groups.join(sep);
}

export function describeSecretKeyStrength(entropyBits: number): SecretKeyStrengthInfo {
    const rounded = Math.round(entropyBits * 10) / 10;
    if (entropyBits < 112) {
        return { level: "minimum", label: "Minimum (short / ephemeral use)", entropyBits: rounded };
    }
    if (entropyBits < 160) {
        return { level: "legacy", label: "128-bit class (standard tokens)", entropyBits: rounded };
    }
    if (entropyBits < 256) {
        return { level: "standard", label: "192-bit class (strong)", entropyBits: rounded };
    }
    if (entropyBits < 384) {
        return { level: "strong", label: "256-bit class (cryptographically strong)", entropyBits: rounded };
    }
    return { level: "high", label: "384-bit+ (high assurance)", entropyBits: rounded };
}

export function generateSecretKeys(
    options: SecretKeyGeneratorOptions = {},
    getRandomBytes: RandomBytesProvider = defaultRandomBytes,
): SecretKeyGenerationResult {
    const resolved = validateSecretKeyOptions(options);
    const keys: GeneratedSecretKey[] = [];

    let entropyBits = resolved.byteLength * 8;
    if (resolved.format === "uuid-v4") {
        entropyBits = 122;
    } else if (resolved.format === "base62") {
        const tokenLen = computeAlphabetTokenLength(resolved.byteLength, BASE62_ALPHABET.length);
        entropyBits = Math.round(tokenLen * Math.log2(BASE62_ALPHABET.length) * 10) / 10;
    } else if (resolved.format === "unambiguous") {
        const tokenLen = computeAlphabetTokenLength(resolved.byteLength, UNAMBIGUOUS_ALPHABET.length);
        entropyBits = Math.round(tokenLen * Math.log2(UNAMBIGUOUS_ALPHABET.length) * 10) / 10;
    }

    for (let i = 0; i < resolved.count; i++) {
        let rawBody = "";
        let alternates: SecretKeyAlternates | null = null;

        if (resolved.format === "base62") {
            const tokenLen = computeAlphabetTokenLength(resolved.byteLength, BASE62_ALPHABET.length);
            rawBody = generateUnbiasedAlphabetString(tokenLen, BASE62_ALPHABET, getRandomBytes);
        } else if (resolved.format === "unambiguous") {
            const tokenLen = computeAlphabetTokenLength(resolved.byteLength, UNAMBIGUOUS_ALPHABET.length);
            rawBody = generateUnbiasedAlphabetString(tokenLen, UNAMBIGUOUS_ALPHABET, getRandomBytes);
        } else {
            const bytes = getRandomBytes(resolved.byteLength);
            if (bytes.length < resolved.byteLength) {
                throw new Error(
                    `Random byte provider returned ${bytes.length} bytes, expected ${resolved.byteLength}.`,
                );
            }
            const exactBytes = bytes.length === resolved.byteLength ? bytes : bytes.subarray(0, resolved.byteLength);

            if (resolved.format === "uuid-v4") {
                rawBody = formatUuidV4FromBytes(exactBytes);
            } else {
                const hexLower = encodeHex(exactBytes, false);
                alternates = {
                    hex: hexLower,
                    base64: encodeBase64(exactBytes, false),
                    base64url: encodeBase64(exactBytes, true),
                    base32: encodeBase32(exactBytes),
                };

                switch (resolved.format) {
                    case "hex":
                        rawBody = hexLower;
                        break;
                    case "hex-upper":
                        rawBody = hexLower.toUpperCase();
                        break;
                    case "base64":
                        rawBody = alternates.base64;
                        break;
                    case "base64url":
                        rawBody = alternates.base64url;
                        break;
                    case "base32":
                        rawBody = alternates.base32;
                        break;
                }
            }
        }

        const grouped =
            resolved.format === "uuid-v4"
                ? rawBody
                : formatGroupedBody(rawBody, resolved.separator, resolved.groupSize);
        const value = `${resolved.prefix}${grouped}`;

        keys.push({
            index: i + 1,
            value,
            rawValue: `${resolved.prefix}${rawBody}`,
            charLength: value.length,
            entropyBits,
            alternates,
        });
    }

    const strength = describeSecretKeyStrength(entropyBits);
    const envSnippet = formatEnvSnippet(keys, resolved.envKeyName);

    return {
        options: resolved,
        keys,
        bitLength: resolved.byteLength * 8,
        entropyBits,
        strength,
        envSnippet,
    };
}

export function formatEnvSnippet(keys: readonly GeneratedSecretKey[], envKeyName = DEFAULT_ENV_KEY_NAME): string {
    if (keys.length === 0) return "";
    if (keys.length === 1) return `${envKeyName}=${keys[0].value}`;
    return keys.map((key, idx) => `${envKeyName}_${idx + 1}=${key.value}`).join("\n");
}

export function formatSecretKeysReport(result: SecretKeyGenerationResult): string {
    const lines = result.keys.map((key) => key.value);
    return lines.join("\n");
}

export function formatSecretKeysJson(result: SecretKeyGenerationResult): string {
    return JSON.stringify(
        {
            format: result.options.format,
            byteLength: result.options.byteLength,
            bitLength: result.bitLength,
            entropyBits: result.entropyBits,
            strength: result.strength.label,
            prefix: result.options.prefix,
            count: result.keys.length,
            keys: result.keys.map((key) => ({
                index: key.index,
                key: key.value,
                charLength: key.charLength,
                entropyBits: key.entropyBits,
                ...(key.alternates ? { encodings: key.alternates } : {}),
            })),
        },
        null,
        2,
    );
}

export function parseSecretKeyOptionsFromFields(fields: Record<string, string> = {}): SecretKeyGeneratorOptions {
    const presetRaw = fields.preset?.trim();
    const basePreset = presetRaw
        ? getPresetById(presetRaw as SecretKeyPresetId)
        : undefined;

    const format = (fields.format?.trim() || basePreset?.format || "hex") as SecretKeyFormat;
    const prefix = fields.prefix !== undefined ? fields.prefix : (basePreset?.prefix ?? "");
    const separator = (fields.separator?.trim() || basePreset?.separator || "none") as SecretKeySeparator;
    const envKeyName = fields.envKeyName?.trim() || basePreset?.envKeyName || DEFAULT_ENV_KEY_NAME;

    let byteLength: number | undefined = basePreset?.byteLength;
    if (fields.byteLength !== undefined && fields.byteLength.trim() !== "") {
        const n = Number(fields.byteLength.trim());
        if (!Number.isFinite(n) || !Number.isInteger(n)) {
            throw new Error(`Invalid byte length "${fields.byteLength}". Enter a whole number from 8 to 512.`);
        }
        byteLength = n;
    } else if (fields.bits !== undefined && fields.bits.trim() !== "") {
        const bits = Number(fields.bits.trim());
        if (!Number.isFinite(bits) || !Number.isInteger(bits) || bits % 8 !== 0) {
            throw new Error(`Invalid bit strength "${fields.bits}". Use a multiple of 8 between 64 and 4096.`);
        }
        byteLength = bits / 8;
    }

    let count = DEFAULT_KEY_COUNT;
    if (fields.count !== undefined && fields.count.trim() !== "") {
        const n = Number(fields.count.trim());
        if (!Number.isFinite(n) || !Number.isInteger(n)) {
            throw new Error(`Invalid count "${fields.count}". Enter a whole number from 1 to 50.`);
        }
        count = n;
    }

    let groupSize = basePreset?.groupSize ?? DEFAULT_GROUP_SIZE;
    if (fields.groupSize !== undefined && fields.groupSize.trim() !== "") {
        const n = Number(fields.groupSize.trim());
        if (!Number.isFinite(n) || !Number.isInteger(n)) {
            throw new Error(`Invalid group size "${fields.groupSize}". Enter a whole number from 4 to 16.`);
        }
        groupSize = n;
    }

    return {
        format,
        byteLength,
        count,
        prefix,
        separator,
        groupSize,
        envKeyName,
    };
}
