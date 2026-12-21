import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { runCatalogTool } from "@/lib/catalog/ops";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import {
    MAX_BYTE_LENGTH,
    MAX_KEY_COUNT,
    MIN_BYTE_LENGTH,
    SECRET_KEY_PRESETS,
    computeAlphabetTokenLength,
    describeSecretKeyStrength,
    encodeBase32,
    encodeBase64,
    encodeHex,
    formatEnvSnippet,
    formatGroupedBody,
    formatSecretKeysJson,
    formatUuidV4FromBytes,
    generateSecretKeys,
    getPresetById,
    parseSecretKeyOptionsFromFields,
    validateSecretKeyOptions,
} from "@/lib/secret-key-generator";

function deterministicBytes(seed = 0): (length: number) => Uint8Array {
    let counter = seed;
    return (length: number) => {
        const out = new Uint8Array(length);
        for (let i = 0; i < length; i++) {
            counter = (counter + 37) & 0xff;
            out[i] = counter;
        }
        return out;
    };
}

describe("secret key generator", () => {
    it("encodes hex, base64, base64url, base32, and RFC 4122 UUID v4 accurately", () => {
        const sample = new Uint8Array([0x00, 0x10, 0x83, 0x10, 0x51, 0x87, 0x20, 0x92]);
        expect(encodeHex(sample)).toBe("0010831051872092");
        expect(encodeHex(sample, true)).toBe("0010831051872092");
        expect(encodeHex(new Uint8Array([0xab, 0xcd]), true)).toBe("ABCD");
        expect(encodeBase64(new Uint8Array([102, 111, 111]))).toBe("Zm9v");
        expect(encodeBase64(new Uint8Array([0xfb, 0xff, 0xbf]), false)).toBe("+/+/");
        expect(encodeBase64(new Uint8Array([0xfb, 0xff, 0xbf]), true)).toBe("-_-_");
        expect(encodeBase32(new TextEncoder().encode("foobar"))).toBe("MZXW6YTBOI");

        const uuidBytes = new Uint8Array(16).fill(0xff);
        const uuid = formatUuidV4FromBytes(uuidBytes);
        expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
        expect(uuid).toBe("ffffffff-ffff-4fff-bfff-ffffffffffff");
    });

    it("generates real CSPRNG keys across all supported formats and presets", () => {
        const hexResult = generateSecretKeys();
        expect(hexResult.options.format).toBe("hex");
        expect(hexResult.options.byteLength).toBe(32);
        expect(hexResult.bitLength).toBe(256);
        expect(hexResult.entropyBits).toBe(256);
        expect(hexResult.keys).toHaveLength(1);
        expect(hexResult.keys[0].value).toMatch(/^[0-9a-f]{64}$/);
        expect(hexResult.keys[0].alternates?.base64url).toMatch(/^[A-Za-z0-9_-]{43}$/);
        expect(hexResult.keys[0].alternates?.base64).toMatch(/^[A-Za-z0-9+/]{43}=$/);

        const secondHex = generateSecretKeys();
        expect(secondHex.keys[0].value).not.toBe(hexResult.keys[0].value);

        const upperResult = generateSecretKeys({ format: "hex-upper", byteLength: 16 });
        expect(upperResult.keys[0].value).toMatch(/^[0-9A-F]{32}$/);

        const b32Result = generateSecretKeys({ format: "base32", byteLength: 20 });
        expect(b32Result.keys[0].value).toMatch(/^[A-Z2-7]{32}$/);

        const base62Result = generateSecretKeys({ format: "base62", byteLength: 32, prefix: "sk_live_" });
        const expectedLen = computeAlphabetTokenLength(32, 62);
        expect(base62Result.keys[0].value.startsWith("sk_live_")).toBe(true);
        expect(base62Result.keys[0].value.slice("sk_live_".length)).toMatch(
            new RegExp(`^[0-9A-Za-z]{${expectedLen}}$`),
        );
        expect(base62Result.entropyBits).toBeGreaterThanOrEqual(256);
        expect(base62Result.keys[0].alternates).toBeNull();

        const readableResult = generateSecretKeys({
            format: "unambiguous",
            byteLength: 16,
            separator: "dash",
            groupSize: 4,
        });
        expect(readableResult.keys[0].value).not.toMatch(/[0O1Il]/);
        expect(readableResult.keys[0].value).toContain("-");

        const uuidResult = generateSecretKeys({ format: "uuid-v4" });
        expect(uuidResult.bitLength).toBe(128);
        expect(uuidResult.entropyBits).toBe(122);
        expect(uuidResult.keys[0].value).toMatch(
            /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        );

        for (const preset of SECRET_KEY_PRESETS) {
            const generated = generateSecretKeys(preset);
            expect(generated.keys[0].value.length).toBeGreaterThan(10);
        }
    });

    it("supports unbiased rejection sampling and deterministic formatting helpers", () => {
        // Every byte >= 248 (since 62 * 4 = 248) is rejected in base62.
        let calls = 0;
        const result = generateSecretKeys(
            { format: "base62", byteLength: 8, count: 1 },
            (len) => {
                calls += 1;
                const buf = new Uint8Array(len);
                if (calls === 1) {
                    buf.fill(255); // all biased bytes must be skipped
                } else {
                    buf.fill(1); // all map to '1'
                }
                return buf;
            },
        );
        expect(calls).toBeGreaterThan(1);
        expect(result.keys[0].value).toBe("1".repeat(computeAlphabetTokenLength(8, 62)));

        expect(formatGroupedBody("ABCDEFGH", "dash", 4)).toBe("ABCD-EFGH");
        expect(formatGroupedBody("ABCDEFGH", "space", 4)).toBe("ABCD EFGH");
        expect(formatGroupedBody("ABCDEFGH", "none", 4)).toBe("ABCDEFGH");
        expect(describeSecretKeyStrength(64).level).toBe("minimum");
        expect(describeSecretKeyStrength(128).level).toBe("legacy");
        expect(describeSecretKeyStrength(192).level).toBe("standard");
        expect(describeSecretKeyStrength(256).level).toBe("strong");
        expect(describeSecretKeyStrength(512).level).toBe("high");
    });

    it("handles boundary lengths, batch counts, env snippets, and JSON formatting", () => {
        const minRes = generateSecretKeys({ format: "hex", byteLength: MIN_BYTE_LENGTH, count: 1 }, deterministicBytes());
        expect(minRes.keys[0].value).toHaveLength(MIN_BYTE_LENGTH * 2);
        expect(minRes.bitLength).toBe(64);
        expect(formatEnvSnippet(minRes.keys, "MY_SECRET")).toBe(`MY_SECRET=${minRes.keys[0].value}`);

        const maxRes = generateSecretKeys(
            { format: "hex", byteLength: MAX_BYTE_LENGTH, count: MAX_KEY_COUNT },
            deterministicBytes(3),
        );
        expect(maxRes.keys).toHaveLength(MAX_KEY_COUNT);
        expect(maxRes.keys[0].value).toHaveLength(MAX_BYTE_LENGTH * 2);
        expect(maxRes.envSnippet).toContain("SECRET_KEY_1=");
        expect(maxRes.envSnippet).toContain("SECRET_KEY_50=");

        const json = JSON.parse(formatSecretKeysJson(minRes));
        expect(json.byteLength).toBe(MIN_BYTE_LENGTH);
        expect(json.keys).toHaveLength(1);
        expect(json.keys[0].encodings.hex).toBe(minRes.keys[0].value);
    });

    it("rejects invalid formats, bounds, prefixes, env names, and malformed catalog fields", () => {
        expect(() => validateSecretKeyOptions({ format: "rot13" as never })).toThrow(/Unsupported key format/);
        expect(() => validateSecretKeyOptions({ byteLength: 7 })).toThrow(/between 8 and 512/);
        expect(() => validateSecretKeyOptions({ byteLength: 513 })).toThrow(/between 8 and 512/);
        expect(() => validateSecretKeyOptions({ byteLength: 16.5 })).toThrow(/between 8 and 512/);
        expect(() => validateSecretKeyOptions({ format: "uuid-v4", byteLength: 32 })).toThrow(/fixed length of 16 bytes/);
        expect(() => validateSecretKeyOptions({ count: 0 })).toThrow(/between 1 and 50/);
        expect(() => validateSecretKeyOptions({ count: 51 })).toThrow(/between 1 and 50/);
        expect(() => validateSecretKeyOptions({ prefix: "a".repeat(33) })).toThrow(/exceed 32/);
        expect(() => validateSecretKeyOptions({ prefix: "bad prefix=" })).toThrow(/Prefix may only contain/);
        expect(() => validateSecretKeyOptions({ separator: "slash" as never })).toThrow(/Invalid separator/);
        expect(() => validateSecretKeyOptions({ groupSize: 3 })).toThrow(/between 4 and 16/);
        expect(() => validateSecretKeyOptions({ envKeyName: "123BAD" })).toThrow(/Environment variable name/);
        expect(() => getPresetById("unknown" as never)).toThrow(/Unknown preset/);

        expect(() => parseSecretKeyOptionsFromFields({ byteLength: "abc" })).toThrow(/Invalid byte length/);
        expect(() => parseSecretKeyOptionsFromFields({ bits: "130" })).toThrow(/multiple of 8/);
        expect(() => parseSecretKeyOptionsFromFields({ count: "1.5" })).toThrow(/Invalid count/);
        expect(() => parseSecretKeyOptionsFromFields({ groupSize: "bad" })).toThrow(/Invalid group size/);
    });

    it("runs through runCatalogTool with options and registers secret-key-generator", async () => {
        const defaultRun = await runCatalogTool("secret-key-generator", { files: [], text: "", fields: {} });
        expect(defaultRun.text).toMatch(/^[0-9a-f]{64}$/);

        const presetRun = await runCatalogTool("secret-key-generator", {
            files: [],
            text: "",
            fields: { preset: "webhook-secret", count: "3" },
        });
        const lines = (presetRun.text ?? "").split("\n");
        expect(lines).toHaveLength(3);
        for (const line of lines) {
            expect(line).toMatch(/^whsec_[A-Za-z0-9_-]{43}$/);
        }

        await expect(
            runCatalogTool("secret-key-generator", {
                files: [],
                text: "",
                fields: { byteLength: "4" },
            }),
        ).rejects.toThrow(/between 8 and 512/);

        expect(IMPLEMENTED_CATALOG_SLUGS.has("secret-key-generator")).toBe(true);
        expect(isThinCatalogPath("/secret-key-generator")).toBe(false);
    });
});
