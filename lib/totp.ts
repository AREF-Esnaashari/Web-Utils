/**
 * RFC 6238 / RFC 4226 TOTP generator and RFC 4648 Base32 codec using Web Crypto.
 * Runs entirely client-side with zero network requests.
 */

export type TotpAlgorithm = "SHA-1" | "SHA-256" | "SHA-512";

export const TOTP_ALGORITHMS: readonly TotpAlgorithm[] = ["SHA-1", "SHA-256", "SHA-512"];

export interface TotpOptions {
    secret: string;
    algorithm?: TotpAlgorithm;
    digits?: number;
    period?: number;
    timestampMs?: number;
}

export interface TotpResult {
    code: string;
    previousCode: string;
    nextCode: string;
    counter: number;
    remainingSeconds: number;
    period: number;
    digits: number;
    algorithm: TotpAlgorithm;
}

export interface OtpAuthParams {
    secret: string;
    issuer?: string;
    account?: string;
    algorithm?: TotpAlgorithm;
    digits?: number;
    period?: number;
}

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const BASE32_LOOKUP = new Map<string, number>(
    Array.from(BASE32_ALPHABET, (ch, idx) => [ch, idx]),
);

/**
 * Decodes an RFC 4648 Base32 secret (ignoring spaces/hyphens and optional `=` padding).
 */
export function decodeBase32(input: string): Uint8Array {
    const normalized = input.replace(/[\s-]+/g, "").toUpperCase();
    if (!normalized) {
        throw new Error("Enter a Base32 secret key.");
    }
    const stripped = normalized.replace(/=+$/, "");
    if (!stripped || normalized.indexOf("=") !== -1 && !/^[A-Z2-7]+=*$/.test(normalized)) {
        throw new Error("Invalid Base32 secret: use characters A–Z and 2–7.");
    }

    let bits = 0;
    let value = 0;
    const out: number[] = [];

    for (let i = 0; i < stripped.length; i += 1) {
        const idx = BASE32_LOOKUP.get(stripped[i]);
        if (idx === undefined) {
            throw new Error(`Invalid Base32 character "${stripped[i]}". Use A–Z and 2–7.`);
        }
        value = (value << 5) | idx;
        bits += 5;
        if (bits >= 8) {
            bits -= 8;
            out.push((value >>> bits) & 0xff);
        }
    }

    if (out.length === 0) {
        throw new Error("Base32 secret is too short to decode.");
    }
    return new Uint8Array(out);
}

/**
 * Generates a cryptographically random Base32 secret (`byteLength` default 20 = 160 bits).
 */
export function generateRandomSecret(byteLength = 20): string {
    const length = Math.floor(byteLength);
    if (!Number.isFinite(length) || length < 10 || length > 64) {
        throw new Error("Secret byte length must be between 10 and 64.");
    }
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);

    let bits = 0;
    let value = 0;
    let out = "";
    for (let i = 0; i < bytes.length; i += 1) {
        value = (value << 8) | bytes[i];
        bits += 8;
        while (bits >= 5) {
            bits -= 5;
            out += BASE32_ALPHABET[(value >>> bits) & 0x1f];
        }
    }
    if (bits > 0) {
        out += BASE32_ALPHABET[(value << (5 - bits)) & 0x1f];
    }
    return out;
}

function validateDigits(digits: number): number {
    const d = Math.floor(digits);
    if (!Number.isFinite(d) || d < 6 || d > 10) {
        throw new Error("Digits must be between 6 and 10.");
    }
    return d;
}

function validatePeriod(period: number): number {
    const p = Math.floor(period);
    if (!Number.isFinite(p) || p < 1 || p > 3600) {
        throw new Error("Period must be between 1 and 3600 seconds.");
    }
    return p;
}

function validateAlgorithm(algo: string): TotpAlgorithm {
    if (algo === "SHA-1" || algo === "SHA-256" || algo === "SHA-512") {
        return algo;
    }
    throw new Error(`Unsupported algorithm "${algo}". Use SHA-1, SHA-256, or SHA-512.`);
}

function counterToBytes(counter: number): ArrayBuffer {
    const buf = new ArrayBuffer(8);
    const view = new DataView(buf);
    const high = Math.floor(counter / 0x1_0000_0000);
    const low = counter >>> 0;
    view.setUint32(0, high, false);
    view.setUint32(4, low, false);
    return buf;
}

/**
 * Computes an RFC 4226 HOTP code from raw secret bytes and a 64-bit counter.
 */
export async function generateHotpFromBytes(
    secretBytes: Uint8Array,
    counter: number,
    algorithm: TotpAlgorithm = "SHA-1",
    digits = 6,
): Promise<string> {
    if (!Number.isFinite(counter) || counter < 0) {
        throw new Error("Counter must be a non-negative number.");
    }
    const algo = validateAlgorithm(algorithm);
    const d = validateDigits(digits);

    const keyBuffer = new Uint8Array(secretBytes).buffer;
    const key = await crypto.subtle.importKey(
        "raw",
        keyBuffer,
        { name: "HMAC", hash: { name: algo } },
        false,
        ["sign"],
    );
    const signature = await crypto.subtle.sign("HMAC", key, counterToBytes(Math.floor(counter)));
    const hmac = new Uint8Array(signature);

    const offset = hmac[hmac.length - 1] & 0x0f;
    const binary =
        ((hmac[offset] & 0x7f) << 24) |
        ((hmac[offset + 1] & 0xff) << 16) |
        ((hmac[offset + 2] & 0xff) << 8) |
        (hmac[offset + 3] & 0xff);

    const mod = 10 ** d;
    return String(binary % mod).padStart(d, "0");
}

/**
 * Generates an RFC 6238 TOTP code (plus previous and next window codes) and remaining time.
 */
export async function generateTotp(options: TotpOptions): Promise<TotpResult> {
    const algorithm = validateAlgorithm(options.algorithm ?? "SHA-1");
    const digits = validateDigits(options.digits ?? 6);
    const period = validatePeriod(options.period ?? 30);
    const timestampMs = options.timestampMs ?? Date.now();
    if (!Number.isFinite(timestampMs) || timestampMs < 0) {
        throw new Error("Timestamp must be a non-negative number.");
    }

    const secretBytes = decodeBase32(options.secret);
    const timestampSec = Math.floor(timestampMs / 1000);
    const counter = Math.floor(timestampSec / period);
    const remainingSeconds = period - (timestampSec % period);

    const [previousCode, code, nextCode] = await Promise.all([
        counter > 0
            ? generateHotpFromBytes(secretBytes, counter - 1, algorithm, digits)
            : Promise.resolve("—".repeat(digits)),
        generateHotpFromBytes(secretBytes, counter, algorithm, digits),
        generateHotpFromBytes(secretBytes, counter + 1, algorithm, digits),
    ]);

    return {
        code,
        previousCode,
        nextCode,
        counter,
        remainingSeconds,
        period,
        digits,
        algorithm,
    };
}

export function buildOtpAuthUri(params: OtpAuthParams): string {
    const cleanSecret = params.secret.replace(/[\s-]+/g, "").toUpperCase();
    decodeBase32(cleanSecret);
    const algorithm = validateAlgorithm(params.algorithm ?? "SHA-1");
    const digits = validateDigits(params.digits ?? 6);
    const period = validatePeriod(params.period ?? 30);

    const issuer = (params.issuer ?? "").trim();
    const account = (params.account ?? "user@example.com").trim() || "user@example.com";
    const label = issuer ? `${encodeURIComponent(issuer)}:${encodeURIComponent(account)}` : encodeURIComponent(account);

    const search = new URLSearchParams();
    search.set("secret", cleanSecret);
    if (issuer) search.set("issuer", issuer);
    if (algorithm !== "SHA-1") search.set("algorithm", algorithm.replace("-", ""));
    if (digits !== 6) search.set("digits", String(digits));
    if (period !== 30) search.set("period", String(period));

    return `otpauth://totp/${label}?${search.toString()}`;
}

export function parseOtpAuthUri(uri: string): OtpAuthParams {
    let parsed: URL;
    try {
        parsed = new URL(uri.trim());
    } catch {
        throw new Error("Invalid otpauth:// URI.");
    }
    if (parsed.protocol !== "otpauth:" || parsed.hostname.toLowerCase() !== "totp") {
        throw new Error("URI must start with otpauth://totp/.");
    }
    const secret = parsed.searchParams.get("secret") ?? "";
    decodeBase32(secret);

    const rawLabel = decodeURIComponent(parsed.pathname.replace(/^\/+/, ""));
    const colon = rawLabel.indexOf(":");
    const labelIssuer = colon >= 0 ? rawLabel.slice(0, colon) : "";
    const account = colon >= 0 ? rawLabel.slice(colon + 1) : rawLabel;
    const issuer = parsed.searchParams.get("issuer") ?? (labelIssuer || undefined);

    const rawAlgoParam = parsed.searchParams.get("algorithm");
    const rawAlgo = rawAlgoParam ? rawAlgoParam.trim().toUpperCase() : "SHA1";
    let algorithm: TotpAlgorithm;
    if (rawAlgo === "SHA1" || rawAlgo === "SHA-1") {
        algorithm = "SHA-1";
    } else if (rawAlgo === "SHA256" || rawAlgo === "SHA-256") {
        algorithm = "SHA-256";
    } else if (rawAlgo === "SHA512" || rawAlgo === "SHA-512") {
        algorithm = "SHA-512";
    } else {
        throw new Error(`Unsupported algorithm "${rawAlgoParam}". Use SHA-1, SHA-256, or SHA-512.`);
    }

    const digits = parsed.searchParams.has("digits")
        ? validateDigits(Number(parsed.searchParams.get("digits")))
        : 6;
    const period = parsed.searchParams.has("period")
        ? validatePeriod(Number(parsed.searchParams.get("period")))
        : 30;

    return {
        secret: secret.replace(/[\s-]+/g, "").toUpperCase(),
        issuer,
        account: account || undefined,
        algorithm,
        digits,
        period,
    };
}
