import { PDFDocument, StandardFonts } from "pdf-lib";
import { describe, expect, it } from "vitest";
import { decryptPdf, encryptPdf, isEncrypted, md5, rc4 } from "@/lib/pdf/security";

const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");

async function samplePdf(): Promise<Uint8Array> {
    const doc = await PDFDocument.create();
    doc.setTitle("Secret plans");
    const page = doc.addPage([200, 200]);
    page.drawText("Hello encrypted world", { x: 10, y: 100, size: 12, font: await doc.embedFont(StandardFonts.Helvetica) });
    return doc.save();
}

describe("crypto primitives", () => {
    it("matches MD5 and RC4 test vectors", () => {
        expect(hex(md5(new Uint8Array()))).toBe("d41d8cd98f00b204e9800998ecf8427e");
        expect(hex(md5(new TextEncoder().encode("The quick brown fox jumps over the lazy dog")))).toBe("9e107d9d372bb6826bd81d3542a419d6");
        expect(hex(rc4(new TextEncoder().encode("Key"), new TextEncoder().encode("Plaintext")))).toBe("bbf316e8d940af0ad3");
    });
});

describe("pdf encryption", () => {
    it("encrypts with AES-128 and decrypts with the user or owner password", async () => {
        const plain = await samplePdf();
        const locked = await encryptPdf(plain, "user123", "owner456", { copy: false });
        expect(await isEncrypted(locked)).toBe(true);
        expect(new TextDecoder("latin1").decode(locked)).toContain("/AESV2");
        expect(new TextDecoder("latin1").decode(locked)).not.toContain("Secret plans");
        const viaUser = await decryptPdf(locked, "user123");
        const viaOwner = await decryptPdf(locked, "owner456");
        for (const bytes of [viaUser, viaOwner]) {
            const doc = await PDFDocument.load(bytes);
            expect(doc.getTitle()).toBe("Secret plans");
            expect(doc.getPageCount()).toBe(1);
            expect(await isEncrypted(bytes)).toBe(false);
        }
        await expect(decryptPdf(locked, "wrong")).rejects.toThrow(/not correct/);
        await expect(decryptPdf(plain, "x")).rejects.toThrow(/not password-protected/);
    });
    it("restricts permissions with an empty user password", async () => {
        const locked = await encryptPdf(await samplePdf(), "", "owner", { copy: false, modify: false });
        const p = Number(/\/P (-?\d+)/.exec(new TextDecoder("latin1").decode(locked))![1]);
        expect(p & 16).toBe(0);
        expect(p & 8).toBe(0);
        expect(p & 4).toBe(4);
        expect((await PDFDocument.load(await decryptPdf(locked, ""))).getTitle()).toBe("Secret plans");
    });
});
