import { describe, expect, it } from "vitest";
import { generateQrMatrix, qrByteCapacity } from "@/lib/qr-code";
import { MAX_VCARD_BYTES, buildVcard, buildVcardQr, escapeVcardText } from "@/lib/vcard";

describe("buildVcard", () => {
    it("builds a vCard 3.0 with CRLF line endings", () => {
        const card = buildVcard({ firstName: "Jane", lastName: "Doe", email: "jane@example.com", mobilePhone: "+1 555 123 4567" });
        const lines = card.split("\r\n");
        expect(lines[0]).toBe("BEGIN:VCARD");
        expect(lines).toContain("VERSION:3.0");
        expect(lines).toContain("N:Doe;Jane;;;");
        expect(lines).toContain("FN:Jane Doe");
        expect(lines).toContain("TEL;TYPE=CELL:+1 555 123 4567");
        expect(lines).toContain("EMAIL;TYPE=INTERNET:jane@example.com");
        expect(lines.at(-1)).toBe("END:VCARD");
    });
    it("escapes special characters and adds the address and website", () => {
        const card = buildVcard({ organization: "Smith, Jones; Co", website: "example.com", city: "Paris", note: "a\nb" });
        expect(card).toContain("FN:Smith\\, Jones\\; Co");
        expect(card).toContain("URL:https://example.com");
        expect(card).toContain("ADR;TYPE=WORK:;;;Paris;;;");
        expect(card).toContain("NOTE:a\\nb");
        expect(escapeVcardText("a\\b")).toBe("a\\\\b");
    });
    it("rejects missing names and invalid email, phone and website", () => {
        expect(() => buildVcard({ email: "x@y.com" })).toThrow(/first name/);
        expect(() => buildVcard({ firstName: "A", email: "nope" })).toThrow(/valid email/);
        expect(() => buildVcard({ firstName: "A", mobilePhone: "call me" })).toThrow(/Mobile phone/);
        expect(() => buildVcard({ firstName: "A", website: "localhost" })).toThrow(/valid website/);
    });
});

describe("buildVcardQr", () => {
    it("encodes a typical card into a QR code", () => {
        const result = buildVcardQr({ firstName: "Jane", lastName: "Doe", organization: "Acme Ltd", email: "jane@example.com", mobilePhone: "+1 555 123 4567", website: "https://example.com", city: "London", country: "UK" });
        if (!result.ok) throw new Error(result.error);
        expect(result.data.svg).toMatch(/^<svg/);
        expect(result.data.modules).toBeGreaterThan(37);
        expect((result.data.modules - 17) % 4).toBe(0);
    });
    it("rejects cards larger than the QR capacity", () => {
        const result = buildVcardQr({ firstName: "A", note: "x".repeat(MAX_VCARD_BYTES) });
        expect(result.ok).toBe(false);
        if (!result.ok) expect(result.error).toMatch(/bytes/);
    });
});

describe("larger QR versions", () => {
    it("keeps the default cap and grows when allowed", () => {
        expect(() => generateQrMatrix("A".repeat(110))).toThrow(/106 UTF-8 bytes/);
        expect(generateQrMatrix("A".repeat(110), { maxVersion: 10 }).length).toBe(41);
        expect(generateQrMatrix("A".repeat(qrByteCapacity(10)), { maxVersion: 10 }).length).toBe(57);
        expect(() => generateQrMatrix("A".repeat(qrByteCapacity(10) + 1), { maxVersion: 10 })).toThrow(/271 UTF-8 bytes/);
    });
    it("writes version information for version 7 and above", () => {
        const m = generateQrMatrix("A".repeat(150), { maxVersion: 10 });
        expect(m.length).toBe(45);
        // Version 7 info 0x07C94: bit 2 lies at x = size-11+2, y = 0.
        const bits = [0, 1, 2].map((i) => (m[0][m.length - 11 + i] ? 1 : 0));
        expect(bits).toEqual([0, 0, 1]);
    });
});
