import { describe, expect, it } from "vitest";
import {
    buildOtpAuthUri,
    decodeBase32,
    generateHotpFromBytes,
    generateRandomSecret,
    generateTotp,
    parseOtpAuthUri,
} from "@/lib/totp";

// Official RFC 6238 Appendix B test secrets:
// SHA-1:   "12345678901234567890" (20 bytes) -> Base32: GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ
// SHA-256: "12345678901234567890123456789012" (32 bytes)
// SHA-512: "1234567890123456789012345678901234567890123456789012345678901234" (64 bytes)
const RFC_SHA1_SECRET = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";
const RFC_SHA256_BYTES = new TextEncoder().encode("12345678901234567890123456789012");
const RFC_SHA512_BYTES = new TextEncoder().encode(
    "1234567890123456789012345678901234567890123456789012345678901234",
);

describe("totp generator", () => {
    it("decodes RFC 4648 Base32 secrets ignoring case, spaces, hyphens, and padding", () => {
        const bytes = decodeBase32("jbsw y3dp-eblw 64tm mq======");
        expect(new TextDecoder().decode(bytes)).toBe("Hello World");
    });

    it("rejects empty or invalid Base32 secrets", () => {
        expect(() => decodeBase32("   ")).toThrow("Enter a Base32 secret key.");
        expect(() => decodeBase32("INVALID189")).toThrow(/Invalid Base32 character/);
        expect(() => decodeBase32("AB=CD")).toThrow(/Invalid Base32 secret/);
    });

    it("matches RFC 6238 Appendix B SHA-1 8-digit test vectors", async () => {
        const cases: [number, string][] = [
            [59, "94287082"],
            [1111111109, "07081804"],
            [1234567890, "89005924"],
            [2000000000, "69279037"],
        ];
        for (const [sec, expected] of cases) {
            const res = await generateTotp({
                secret: RFC_SHA1_SECRET,
                algorithm: "SHA-1",
                digits: 8,
                period: 30,
                timestampMs: sec * 1000,
            });
            expect(res.code).toBe(expected);
        }
    });

    it("matches RFC 6238 Appendix B SHA-256 and SHA-512 test vectors", async () => {
        const counter59 = Math.floor(59 / 30);
        const counter1234567890 = Math.floor(1234567890 / 30);

        expect(await generateHotpFromBytes(RFC_SHA256_BYTES, counter59, "SHA-256", 8)).toBe("46119246");
        expect(await generateHotpFromBytes(RFC_SHA256_BYTES, counter1234567890, "SHA-256", 8)).toBe("91819424");

        expect(await generateHotpFromBytes(RFC_SHA512_BYTES, counter59, "SHA-512", 8)).toBe("90693936");
        expect(await generateHotpFromBytes(RFC_SHA512_BYTES, counter1234567890, "SHA-512", 8)).toBe("93441116");
    });

    it("computes remainingSeconds, previousCode, and nextCode accurately", async () => {
        const res = await generateTotp({
            secret: "JBSWY3DPEHPK3PXP",
            period: 30,
            digits: 6,
            timestampMs: 65_000, // t = 65s -> counter 2, 25s remaining
        });
        expect(res.counter).toBe(2);
        expect(res.remainingSeconds).toBe(25);
        expect(res.code).toMatch(/^\d{6}$/);
        expect(res.previousCode).toMatch(/^\d{6}$/);
        expect(res.nextCode).toMatch(/^\d{6}$/);
    });

    it("generates valid random Base32 secrets", () => {
        const s = generateRandomSecret(20);
        expect(s).toMatch(/^[A-Z2-7]{32}$/);
        expect(decodeBase32(s).byteLength).toBe(20);
        expect(() => generateRandomSecret(4)).toThrow();
    });

    it("builds and parses otpauth://totp URIs", () => {
        const uri = buildOtpAuthUri({
            secret: "jbsw y3dp ehpk 3pxp",
            issuer: "Web Utils",
            account: "alice@example.com",
            algorithm: "SHA-256",
            digits: 8,
            period: 60,
        });
        expect(uri).toContain("otpauth://totp/Web%20Utils:alice%40example.com?");
        const parsed = parseOtpAuthUri(uri);
        expect(parsed.secret).toBe("JBSWY3DPEHPK3PXP");
        expect(parsed.issuer).toBe("Web Utils");
        expect(parsed.account).toBe("alice@example.com");
        expect(parsed.algorithm).toBe("SHA-256");
        expect(parsed.digits).toBe(8);
        expect(parsed.period).toBe(60);

        expect(() => parseOtpAuthUri("https://example.com")).toThrow("URI must start with otpauth://totp/.");
        expect(() => parseOtpAuthUri("otpauth://totp/Test?secret=JBSWY3DPEHPK3PXP&algorithm=MD5")).toThrow(
            'Unsupported algorithm "MD5". Use SHA-1, SHA-256, or SHA-512.',
        );
    });

    it("rejects out-of-range digits, period, and timestamp", async () => {
        await expect(generateTotp({ secret: "JBSWY3DPEHPK3PXP", digits: 4 })).rejects.toThrow("Digits must be between 6 and 10.");
        await expect(generateTotp({ secret: "JBSWY3DPEHPK3PXP", period: 0 })).rejects.toThrow("Period must be between 1 and 3600 seconds.");
        await expect(generateTotp({ secret: "JBSWY3DPEHPK3PXP", timestampMs: -1 })).rejects.toThrow("Timestamp must be a non-negative number.");
    });
});
