// Sign and verify data with Web Crypto. Keys travel as PEM (SPKI for public
// keys, PKCS#8 for private keys) and signatures as base64, so they interoperate
// with OpenSSL. Everything runs locally; private keys never leave the page.

export const SIGNATURE_ALGORITHMS = {
    "ECDSA-P256": {
        label: "ECDSA P-256 / SHA-256",
        keyGen: { name: "ECDSA", namedCurve: "P-256" } as EcKeyGenParams,
        import: { name: "ECDSA", namedCurve: "P-256" } as EcKeyImportParams,
        sign: { name: "ECDSA", hash: "SHA-256" } as EcdsaParams,
    },
    "ECDSA-P384": {
        label: "ECDSA P-384 / SHA-384",
        keyGen: { name: "ECDSA", namedCurve: "P-384" } as EcKeyGenParams,
        import: { name: "ECDSA", namedCurve: "P-384" } as EcKeyImportParams,
        sign: { name: "ECDSA", hash: "SHA-384" } as EcdsaParams,
    },
    Ed25519: {
        label: "Ed25519",
        keyGen: { name: "Ed25519" } as AlgorithmIdentifier,
        import: { name: "Ed25519" } as AlgorithmIdentifier,
        sign: { name: "Ed25519" } as AlgorithmIdentifier,
    },
    "RSA-PSS-2048": {
        label: "RSA-PSS 2048 / SHA-256",
        keyGen: { name: "RSA-PSS", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" } as RsaHashedKeyGenParams,
        import: { name: "RSA-PSS", hash: "SHA-256" } as RsaHashedImportParams,
        sign: { name: "RSA-PSS", saltLength: 32 } as RsaPssParams,
    },
} as const;

export type SignatureAlgorithm = keyof typeof SIGNATURE_ALGORITHMS;

export function bytesToBase64(bytes: ArrayBuffer | Uint8Array): string {
    const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    let binary = "";
    for (let i = 0; i < view.length; i += 0x8000) binary += String.fromCharCode(...view.subarray(i, i + 0x8000));
    return btoa(binary);
}

export function base64ToBytes(b64: string): Uint8Array<ArrayBuffer> {
    const clean = b64.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(clean)) throw new Error("The signature is not valid base64.");
    const binary = atob(clean);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
}

type PemLabel = "PUBLIC KEY" | "PRIVATE KEY";

export function toPem(der: ArrayBuffer, label: PemLabel): string {
    const lines = bytesToBase64(der).match(/.{1,64}/g) ?? [];
    return `-----BEGIN ${label}-----\n${lines.join("\n")}\n-----END ${label}-----\n`;
}

export function fromPem(pem: string, label: PemLabel): Uint8Array<ArrayBuffer> {
    const match = pem.match(new RegExp(`-----BEGIN ${label}-----([\\s\\S]*?)-----END ${label}-----`));
    if (!match) {
        const other = label === "PUBLIC KEY" ? "private" : "public";
        const hint = pem.includes(`BEGIN ${label === "PUBLIC KEY" ? "PRIVATE" : "PUBLIC"} KEY`) ? ` This looks like a ${other} key.` : "";
        throw new Error(`Paste a PEM block that starts with "-----BEGIN ${label}-----".${hint}`);
    }
    return base64ToBytes(match[1]);
}

export interface PemKeyPair {
    publicPem: string;
    privatePem: string;
}

export async function generateKeyPair(alg: SignatureAlgorithm): Promise<PemKeyPair> {
    const pair = (await crypto.subtle.generateKey(SIGNATURE_ALGORITHMS[alg].keyGen, true, ["sign", "verify"])) as CryptoKeyPair;
    const [spki, pkcs8] = await Promise.all([
        crypto.subtle.exportKey("spki", pair.publicKey),
        crypto.subtle.exportKey("pkcs8", pair.privateKey),
    ]);
    return { publicPem: toPem(spki, "PUBLIC KEY"), privatePem: toPem(pkcs8, "PRIVATE KEY") };
}

async function importKey(alg: SignatureAlgorithm, pem: string, kind: "public" | "private"): Promise<CryptoKey> {
    const der = fromPem(pem, kind === "public" ? "PUBLIC KEY" : "PRIVATE KEY");
    try {
        return await crypto.subtle.importKey(
            kind === "public" ? "spki" : "pkcs8",
            der,
            SIGNATURE_ALGORITHMS[alg].import,
            false,
            [kind === "public" ? "verify" : "sign"],
        );
    } catch {
        throw new Error(`This ${kind} key is not a ${SIGNATURE_ALGORITHMS[alg].label} key. Pick the algorithm the key was made with.`);
    }
}

export async function signData(alg: SignatureAlgorithm, privatePem: string, data: Uint8Array<ArrayBuffer>): Promise<string> {
    const key = await importKey(alg, privatePem, "private");
    return bytesToBase64(await crypto.subtle.sign(SIGNATURE_ALGORITHMS[alg].sign, key, data));
}

export async function verifyData(
    alg: SignatureAlgorithm,
    publicPem: string,
    data: Uint8Array<ArrayBuffer>,
    signatureB64: string,
): Promise<boolean> {
    const key = await importKey(alg, publicPem, "public");
    return crypto.subtle.verify(SIGNATURE_ALGORITHMS[alg].sign, key, base64ToBytes(signatureB64), data);
}

/** SHA-256 of the public key's DER bytes, as colon-separated hex (like `ssh-keygen -l`). */
export async function publicKeyFingerprint(publicPem: string): Promise<string> {
    const digest = await crypto.subtle.digest("SHA-256", fromPem(publicPem, "PUBLIC KEY"));
    return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join(":");
}

/** Ed25519 in Web Crypto is new; older browsers throw on generateKey. */
export async function isAlgorithmSupported(alg: SignatureAlgorithm): Promise<boolean> {
    try {
        await crypto.subtle.generateKey(SIGNATURE_ALGORITHMS[alg].keyGen, false, ["sign", "verify"]);
        return true;
    } catch {
        return false;
    }
}
