import { describe, expect, it } from "vitest";
import {
    type SignatureAlgorithm,
    SIGNATURE_ALGORITHMS,
    base64ToBytes,
    bytesToBase64,
    fromPem,
    generateKeyPair,
    isAlgorithmSupported,
    publicKeyFingerprint,
    signData,
    verifyData,
} from "@/lib/digital-signature";

const enc = (s: string) => new TextEncoder().encode(s);

describe("base64 helpers", () => {
    it("round-trips bytes, including url-safe input", () => {
        const bytes = new Uint8Array([0, 255, 62, 63, 128]);
        const b64 = bytesToBase64(bytes);
        expect(base64ToBytes(b64)).toEqual(bytes);
        expect(base64ToBytes(b64.replace(/\+/g, "-").replace(/\//g, "_"))).toEqual(bytes);
    });

    it("rejects text that isn't base64", () => {
        expect(() => base64ToBytes("not base64!")).toThrow(/not valid base64/);
    });
});

describe("PEM parsing", () => {
    it("explains when a private key is pasted where a public key belongs", () => {
        expect(() => fromPem("-----BEGIN PRIVATE KEY-----\nAAAA\n-----END PRIVATE KEY-----", "PUBLIC KEY")).toThrow(/looks like a private key/);
    });
});

describe.each(Object.keys(SIGNATURE_ALGORITHMS) as SignatureAlgorithm[])("%s", (alg) => {
    it("signs and verifies, and rejects tampered data or signatures", async () => {
        if (!(await isAlgorithmSupported(alg))) return;
        const { publicPem, privatePem } = await generateKeyPair(alg);
        expect(publicPem).toMatch(/^-----BEGIN PUBLIC KEY-----\n/);
        expect(privatePem).toMatch(/^-----BEGIN PRIVATE KEY-----\n/);

        const sig = await signData(alg, privatePem, enc("hello"));
        expect(await verifyData(alg, publicPem, enc("hello"), sig)).toBe(true);
        expect(await verifyData(alg, publicPem, enc("hellO"), sig)).toBe(false);

        const other = await generateKeyPair(alg);
        expect(await verifyData(alg, other.publicPem, enc("hello"), sig)).toBe(false);
    }, 20_000);
});

describe("key/algorithm mismatch", () => {
    it("says which algorithm the key doesn't match", async () => {
        const { privatePem } = await generateKeyPair("ECDSA-P256");
        await expect(signData("RSA-PSS-2048", privatePem, enc("x"))).rejects.toThrow(/not a RSA-PSS 2048/);
    }, 20_000);
});

describe("publicKeyFingerprint", () => {
    it("is 32 colon-separated hex bytes and stable for the same key", async () => {
        const { publicPem } = await generateKeyPair("ECDSA-P256");
        const fp = await publicKeyFingerprint(publicPem);
        expect(fp).toMatch(/^([0-9a-f]{2}:){31}[0-9a-f]{2}$/);
        expect(await publicKeyFingerprint(publicPem)).toBe(fp);
    });
});
