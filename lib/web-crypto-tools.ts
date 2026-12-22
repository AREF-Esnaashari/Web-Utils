/**
 * Async WebCrypto helpers for FormTool: passphrase encryption (AES-GCM with
 * PBKDF2-SHA-256), JWT signing, key-pair generation, PEM/DER and JWK/PEM
 * conversion, SSH key fingerprints, encrypted share links and a CSP builder.
 * Keys and plaintext never leave the browser.
 */

type Fields = Record<string, string>;

const enc = new TextEncoder();
const dec = new TextDecoder();
const ITERATIONS = 600_000;

export function toBase64(bytes: Uint8Array): string {
    let s = "";
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(s);
}

export function fromBase64(text: string): Uint8Array {
    const clean = text.replace(/\s/g, "").replace(/-/g, "+").replace(/_/g, "/");
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(clean)) throw new Error("That is not valid Base64.");
    const bin = atob(clean.padEnd(Math.ceil(clean.length / 4) * 4, "="));
    return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

const b64url = (bytes: Uint8Array) => toBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const buf = (u: Uint8Array) => u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength) as ArrayBuffer;

async function deriveKey(passphrase: string, salt: Uint8Array, iterations: number): Promise<CryptoKey> {
    const base = await crypto.subtle.importKey("raw", enc.encode(passphrase), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt: buf(salt), iterations, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

function requirePassphrase(fields: Fields): string {
    const p = fields.passphrase ?? "";
    if (p.length < 8) throw new Error("Use a passphrase of at least 8 characters.");
    return p;
}

/** Output format: WU1.<iterations>.<salt>.<iv>.<ciphertext>, all Base64URL. */
export async function encryptText(fields: Fields): Promise<string> {
    const text = fields.text ?? "";
    if (!text) throw new Error("Enter the text to encrypt.");
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(requirePassphrase(fields), salt, ITERATIONS);
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: buf(iv) }, key, enc.encode(text)));
    return `WU1.${ITERATIONS}.${b64url(salt)}.${b64url(iv)}.${b64url(ct)}`;
}

export async function decryptText(fields: Fields): Promise<string> {
    const token = (fields.text ?? "").trim();
    const parts = token.split(".");
    if (parts.length !== 5 || parts[0] !== "WU1") throw new Error("Paste text produced by the Encrypt Text tool (it starts with WU1.).");
    const iterations = Number(parts[1]);
    if (!Number.isInteger(iterations) || iterations < 1000 || iterations > 10_000_000) throw new Error("The encrypted text has an invalid header.");
    const key = await deriveKey(requirePassphrase(fields), fromBase64(parts[2]), iterations);
    try {
        const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: buf(fromBase64(parts[3])) }, key, buf(fromBase64(parts[4])));
        return dec.decode(pt);
    } catch {
        throw new Error("Wrong passphrase, or the encrypted text was changed.");
    }
}

export async function encryptedShareLink(fields: Fields): Promise<string> {
    const base = (fields.base ?? "").trim() || "https://webutils.site/encrypted-share-link";
    if (fields.mode === "open") {
        const link = (fields.text ?? "").trim();
        const hash = link.includes("#") ? link.slice(link.indexOf("#") + 1) : link;
        const params = new URLSearchParams(hash);
        const data = params.get("d");
        if (!data) throw new Error("Paste the full link, including the part after #.");
        return decryptText({ text: data, passphrase: fields.passphrase ?? "" });
    }
    const token = await encryptText(fields);
    return `${base}#d=${encodeURIComponent(token)}\n\nThe message is in the part after #, which browsers never send to a server. Share the passphrase separately.`;
}

// ---------------------------------------------------------------- PEM helpers

export function toPem(der: Uint8Array, label: string): string {
    return `-----BEGIN ${label}-----\n${toBase64(der).replace(/(.{64})/g, "$1\n").replace(/\n$/, "")}\n-----END ${label}-----`;
}

export function fromPem(pem: string): { label: string; der: Uint8Array } {
    const m = /-----BEGIN ([A-Z0-9 ]+)-----([\s\S]*?)-----END \1-----/.exec(pem);
    if (!m) throw new Error("Paste a PEM block that starts with -----BEGIN … ----- and ends with -----END … -----.");
    return { label: m[1], der: fromBase64(m[2]) };
}

export function pemDerConvert(fields: Fields): string {
    const input = (fields.text ?? "").trim();
    if (!input) throw new Error("Paste a PEM block or Base64/hex DER.");
    if (fields.mode === "to-pem") {
        const bytes = /^[0-9a-f\s:]+$/i.test(input) && input.replace(/[\s:]/g, "").length % 2 === 0 ? Uint8Array.from(input.replace(/[\s:]/g, "").match(/../g)!.map((h) => parseInt(h, 16))) : fromBase64(input);
        if (bytes[0] !== 0x30) throw new Error("That does not look like DER (it should start with an ASN.1 SEQUENCE, byte 0x30).");
        return toPem(bytes, (fields.label ?? "").trim().toUpperCase() || "CERTIFICATE");
    }
    const { label, der } = fromPem(input);
    const hex = Array.from(der, (b) => b.toString(16).padStart(2, "0")).join("");
    return `Type: ${label}\nSize: ${der.length} bytes\n\nDER as Base64:\n${toBase64(der)}\n\nDER as hex:\n${hex.replace(/(.{64})/g, "$1\n")}`;
}

// ---------------------------------------------------------------- Key pairs

const ALGS: Record<string, { gen: RsaHashedKeyGenParams | EcKeyGenParams | { name: string }; label: string }> = {
    "rsa-2048": { gen: { name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, label: "RSA 2048-bit" },
    "rsa-3072": { gen: { name: "RSASSA-PKCS1-v1_5", modulusLength: 3072, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, label: "RSA 3072-bit" },
    "rsa-4096": { gen: { name: "RSASSA-PKCS1-v1_5", modulusLength: 4096, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, label: "RSA 4096-bit" },
    "rsa-oaep-2048": { gen: { name: "RSA-OAEP", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, label: "RSA-OAEP 2048-bit (encryption)" },
    "ec-p256": { gen: { name: "ECDSA", namedCurve: "P-256" }, label: "ECDSA P-256" },
    "ec-p384": { gen: { name: "ECDSA", namedCurve: "P-384" }, label: "ECDSA P-384" },
    "ec-p521": { gen: { name: "ECDSA", namedCurve: "P-521" }, label: "ECDSA P-521" },
    ed25519: { gen: { name: "Ed25519" }, label: "Ed25519" },
};

export async function generateKeyPair(fields: Fields): Promise<string> {
    const choice = ALGS[fields.algorithm || "ec-p256"];
    if (!choice) throw new Error("Choose an algorithm.");
    const usages: KeyUsage[] = choice.gen.name === "RSA-OAEP" ? ["encrypt", "decrypt"] : ["sign", "verify"];
    let pair: CryptoKeyPair;
    try {
        pair = (await crypto.subtle.generateKey(choice.gen as AlgorithmIdentifier, true, usages)) as CryptoKeyPair;
    } catch {
        throw new Error(`${choice.label} keys are not supported by this browser. Try ECDSA P-256 or RSA.`);
    }
    if (fields.format === "jwk") {
        const [pub, priv] = await Promise.all([crypto.subtle.exportKey("jwk", pair.publicKey), crypto.subtle.exportKey("jwk", pair.privateKey)]);
        return `Public key (JWK):\n${JSON.stringify(pub, null, 2)}\n\nPrivate key (JWK) — keep secret:\n${JSON.stringify(priv, null, 2)}`;
    }
    const [spki, pkcs8] = await Promise.all([crypto.subtle.exportKey("spki", pair.publicKey), crypto.subtle.exportKey("pkcs8", pair.privateKey)]);
    return `${toPem(new Uint8Array(spki), "PUBLIC KEY")}\n\n${toPem(new Uint8Array(pkcs8), "PRIVATE KEY")}\n\n# ${choice.label}. The private key is shown only here; store it securely.`;
}

// ---------------------------------------------------------------- JWT signing

const HMAC: Record<string, string> = { HS256: "SHA-256", HS384: "SHA-384", HS512: "SHA-512" };

export async function signJwt(fields: Fields): Promise<string> {
    const alg = fields.algorithm || "HS256";
    if (!HMAC[alg]) throw new Error("Choose HS256, HS384 or HS512.");
    const secret = fields.secret ?? "";
    if (secret.length < 16) throw new Error("Use a secret of at least 16 characters.");
    let payload: Record<string, unknown>;
    try {
        payload = JSON.parse((fields.payload ?? "").trim() || "{}");
    } catch (e) {
        throw new Error(`The payload is not valid JSON: ${(e as Error).message}`);
    }
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) throw new Error("The payload must be a JSON object.");
    const now = Math.floor(Date.now() / 1000);
    if (fields.iat !== "no" && payload.iat === undefined) payload.iat = now;
    const exp = Number((fields.expiresIn ?? "").trim() || 0);
    if (exp > 0 && payload.exp === undefined) payload.exp = now + Math.round(exp * 60);
    const header = { alg, typ: "JWT" };
    const input = `${b64url(enc.encode(JSON.stringify(header)))}.${b64url(enc.encode(JSON.stringify(payload)))}`;
    const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: HMAC[alg] }, false, ["sign"]);
    const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(input)));
    return `${input}.${b64url(sig)}\n\nPayload:\n${JSON.stringify(payload, null, 2)}`;
}

// ---------------------------------------------------------------- JWK <-> PEM

export async function jwkPemConvert(fields: Fields): Promise<string> {
    const input = (fields.text ?? "").trim();
    if (!input) throw new Error("Paste a JWK (JSON) or a PEM key.");
    if (input.startsWith("{")) {
        let jwk: JsonWebKey;
        try {
            jwk = JSON.parse(input);
        } catch {
            throw new Error("The JWK is not valid JSON.");
        }
        const isPrivate = jwk.d !== undefined;
        const algo = jwk.kty === "RSA" ? { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" } : jwk.kty === "EC" ? { name: "ECDSA", namedCurve: jwk.crv } : jwk.kty === "OKP" && jwk.crv === "Ed25519" ? { name: "Ed25519" } : null;
        if (!algo) throw new Error("Supported JWKs are RSA, EC (P-256/384/521) and OKP Ed25519.");
        const key = await crypto.subtle.importKey("jwk", { ...jwk, key_ops: undefined, ext: true }, algo as AlgorithmIdentifier, true, isPrivate ? ["sign"] : ["verify"]).catch(() => {
            throw new Error("This browser could not import that JWK. Check the key values.");
        });
        const der = new Uint8Array(await crypto.subtle.exportKey(isPrivate ? "pkcs8" : "spki", key));
        return toPem(der, isPrivate ? "PRIVATE KEY" : "PUBLIC KEY");
    }
    const { label, der } = fromPem(input);
    const format = label === "PRIVATE KEY" ? "pkcs8" : label === "PUBLIC KEY" ? "spki" : null;
    if (!format) throw new Error("Use a PKCS#8 'PRIVATE KEY' or SPKI 'PUBLIC KEY' PEM (convert RSA PRIVATE KEY files with openssl pkcs8 -topk8).");
    const candidates: AlgorithmIdentifier[] = [{ name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" } as RsaHashedImportParams, { name: "ECDSA", namedCurve: "P-256" } as EcKeyImportParams, { name: "ECDSA", namedCurve: "P-384" } as EcKeyImportParams, { name: "ECDSA", namedCurve: "P-521" } as EcKeyImportParams, { name: "Ed25519" }];
    for (const algo of candidates) {
        try {
            const key = await crypto.subtle.importKey(format, buf(der), algo, true, format === "pkcs8" ? ["sign"] : ["verify"]);
            const jwk = await crypto.subtle.exportKey("jwk", key);
            delete jwk.key_ops;
            delete jwk.ext;
            return JSON.stringify(jwk, null, 2);
        } catch {
            /* try the next algorithm */
        }
    }
    throw new Error("The key could not be read as RSA, EC or Ed25519.");
}

// ---------------------------------------------------------------- SSH fingerprints

export async function sshFingerprint(fields: Fields): Promise<string> {
    const lines = (fields.text ?? "").split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
    if (!lines.length) throw new Error("Paste one or more SSH public keys (ssh-ed25519 AAAA… or ssh-rsa AAAA…).");
    const out: string[] = [];
    for (const line of lines) {
        const m = /^(?:\S+\s+)?((?:ssh|ecdsa|sk)-[\w@.-]+)\s+([A-Za-z0-9+/]+={0,2})(?:\s+(.*))?$/.exec(line);
        if (!m) {
            out.push(`✗ Not an SSH public key line: ${line.slice(0, 40)}…`);
            continue;
        }
        const blob = fromBase64(m[2]);
        const typeLen = (blob[0] << 24) | (blob[1] << 16) | (blob[2] << 8) | blob[3];
        const embedded = dec.decode(blob.subarray(4, 4 + typeLen));
        if (embedded !== m[1]) {
            out.push(`✗ Key type "${m[1]}" does not match the key data ("${embedded}").`);
            continue;
        }
        const sha = new Uint8Array(await crypto.subtle.digest("SHA-256", buf(blob)));
        let bits = "";
        if (m[1] === "ssh-rsa") {
            let o = 4 + typeLen;
            const read = () => {
                const len = (blob[o] << 24) | (blob[o + 1] << 16) | (blob[o + 2] << 8) | blob[o + 3];
                o += 4 + len;
                return blob.subarray(o - len, o);
            };
            read();
            const n = read();
            bits = ` ${(n.length - (n[0] === 0 ? 1 : 0)) * 8}-bit`;
        }
        out.push(`${m[1]}${bits}${m[3] ? ` (${m[3]})` : ""}\n  SHA256:${toBase64(sha).replace(/=+$/, "")}`);
    }
    return out.join("\n\n");
}

// ---------------------------------------------------------------- CSP builder

const SOURCE = /^('self'|'none'|'unsafe-inline'|'unsafe-eval'|'strict-dynamic'|'unsafe-hashes'|'wasm-unsafe-eval'|'report-sample'|'nonce-[A-Za-z0-9+/=_-]+'|'sha(256|384|512)-[A-Za-z0-9+/=]+'|\*|(https?|wss?|data|blob|mediastream|filesystem):|(https?:\/\/|wss?:\/\/)?(\*\.)?[a-z0-9.-]+(:\d+|:\*)?(\/[^\s;,]*)?)$/i;

export function buildCsp(fields: Fields): string {
    const directives: [string, string][] = [
        ["default-src", fields.default ?? "'self'"],
        ["script-src", fields.script ?? ""],
        ["style-src", fields.style ?? ""],
        ["img-src", fields.img ?? ""],
        ["font-src", fields.font ?? ""],
        ["connect-src", fields.connect ?? ""],
        ["frame-src", fields.frame ?? ""],
        ["media-src", fields.media ?? ""],
        ["object-src", fields.object ?? "'none'"],
        ["frame-ancestors", fields.ancestors ?? ""],
        ["base-uri", fields.base ?? "'self'"],
        ["form-action", fields.form ?? ""],
    ];
    const parts: string[] = [];
    const warnings: string[] = [];
    for (const [name, raw] of directives) {
        const sources = raw.split(/[\s,]+/).filter(Boolean).map((s) => (/^(self|none|unsafe-inline|unsafe-eval|strict-dynamic)$/i.test(s) ? `'${s.toLowerCase()}'` : s));
        if (!sources.length) continue;
        const bad = sources.find((s) => !SOURCE.test(s));
        if (bad) throw new Error(`"${bad}" is not a valid source for ${name}.`);
        if (sources.includes("'unsafe-inline'") && name === "script-src") warnings.push("script-src allows 'unsafe-inline', which weakens XSS protection; prefer nonces or hashes.");
        if (sources.includes("'unsafe-eval'")) warnings.push(`${name} allows 'unsafe-eval'.`);
        if (sources.includes("*")) warnings.push(`${name} allows any origin (*).`);
        parts.push(`${name} ${sources.join(" ")}`);
    }
    if (fields.upgrade === "yes") parts.push("upgrade-insecure-requests");
    if ((fields.report ?? "").trim()) parts.push(`report-uri ${fields.report.trim()}`);
    if (!parts.length) throw new Error("Fill in at least one directive.");
    const policy = parts.join("; ");
    const header = fields.reportOnly === "yes" ? "Content-Security-Policy-Report-Only" : "Content-Security-Policy";
    return [`${header}: ${policy}`, "", "HTML meta tag:", `<meta http-equiv="Content-Security-Policy" content="${policy.replace(/"/g, "&quot;")}">`, "", "Nginx:", `add_header ${header} "${policy}" always;`, ...(warnings.length ? ["", "Warnings:", ...warnings.map((w) => `• ${w}`)] : [])].join("\n");
}
