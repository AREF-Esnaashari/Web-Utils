import { describe, expect, it } from "vitest";
import { runCatalogTool } from "@/lib/catalog/ops";
import {
    FILE_ENVELOPE_VERSION,
    FAST_PBKDF2_ITERATIONS,
    MAX_ENCRYPT_FILE_BYTES,
    MIN_PBKDF2_ITERATIONS,
    buildEncryptedOutputName,
    computeSha256Hex,
    decryptFileBytes,
    encryptFileBytes,
    isEncryptedEnvelope,
    parseEncryptedFileHeader,
    sanitizeStoredFileName,
} from "@/lib/file-encryption";

describe("encrypt file helpers and Web Crypto engine", () => {
    it("round-trips binary and UTF-8 files with AES-256-GCM + PBKDF2 and preserves SHA-256", async () => {
        const sampleBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3, 255]);
        const passphrase = "correct-horse-battery-staple";

        const encrypted = await encryptFileBytes(sampleBytes, {
            fileName: "secret-report.png",
            mimeType: "image/png",
            passphrase,
            iterations: MIN_PBKDF2_ITERATIONS,
        });

        expect(encrypted.outputFileName).toBe("secret-report.png.enc");
        expect(isEncryptedEnvelope(encrypted.encryptedBytes)).toBe(true);
        expect(encrypted.originalSize).toBe(sampleBytes.byteLength);
        expect(encrypted.encryptedSize).toBeGreaterThan(sampleBytes.byteLength + 39);
        expect(encrypted.plaintextSha256).toBe(await computeSha256Hex(sampleBytes));

        const header = parseEncryptedFileHeader(encrypted.encryptedBytes);
        expect(header.version).toBe(FILE_ENVELOPE_VERSION);
        expect(header.iterations).toBe(MIN_PBKDF2_ITERATIONS);
        expect(header.metadata).toEqual({
            name: "secret-report.png",
            mime: "image/png",
            originalSize: sampleBytes.byteLength,
        });

        const decrypted = await decryptFileBytes(encrypted.encryptedBytes, passphrase);
        expect(decrypted.fileName).toBe("secret-report.png");
        expect(decrypted.mimeType).toBe("image/png");
        expect(decrypted.plaintextBytes).toEqual(sampleBytes);
        expect(decrypted.plaintextSha256).toBe(encrypted.plaintextSha256);
    }, 15000);

    it("supports minimum 1-byte files, distinct random salt/IV per run, and filename scrubbing", async () => {
        const tiny = new Uint8Array([42]);
        const first = await encryptFileBytes(tiny, {
            fileName: "notes.txt",
            mimeType: "text/plain",
            passphrase: "my-strong-pass",
            iterations: MIN_PBKDF2_ITERATIONS,
            preserveFilename: false,
        });
        const second = await encryptFileBytes(tiny, {
            fileName: "notes.txt",
            mimeType: "text/plain",
            passphrase: "my-strong-pass",
            iterations: FAST_PBKDF2_ITERATIONS,
            preserveFilename: false,
        });

        expect(first.outputFileName).toBe("encrypted-file.enc");
        expect(first.metadata).toEqual({
            name: "encrypted-file",
            mime: "application/octet-stream",
            originalSize: 1,
        });
        expect(first.encryptedBytes).not.toEqual(second.encryptedBytes);

        const decrypted = await decryptFileBytes(first.encryptedBytes, "my-strong-pass");
        expect(decrypted.plaintextBytes).toEqual(tiny);
        expect(decrypted.fileName).toBe("encrypted-file");
    }, 15000);

    it("rejects wrong passphrases and tampered ciphertext or AAD header bytes", async () => {
        const data = new TextEncoder().encode("confidential payload");
        const encrypted = await encryptFileBytes(data, {
            fileName: "plan.txt",
            passphrase: "alpha-bravo-charlie",
            iterations: MIN_PBKDF2_ITERATIONS,
        });

        await expect(decryptFileBytes(encrypted.encryptedBytes, "wrong-passphrase")).rejects.toThrow(
            /Wrong passphrase/i,
        );

        // Tamper with ciphertext byte
        const badCipher = new Uint8Array(encrypted.encryptedBytes);
        badCipher[badCipher.length - 1] ^= 0xff;
        await expect(decryptFileBytes(badCipher, "alpha-bravo-charlie")).rejects.toThrow(
            /Wrong passphrase/i,
        );

        // Tamper with authenticated header byte (e.g. inside metadata JSON)
        const badHeader = new Uint8Array(encrypted.encryptedBytes);
        badHeader[42] ^= 0x01;
        await expect(decryptFileBytes(badHeader, "alpha-bravo-charlie")).rejects.toThrow(
            /Wrong passphrase|corrupted/i,
        );
    }, 15000);

    it("validates empty files, oversized files, short passphrases, invalid iterations, and bad envelopes", async () => {
        const nonEmpty = new Uint8Array([1, 2, 3]);

        await expect(
            encryptFileBytes(new Uint8Array(0), { fileName: "empty.bin", passphrase: "long-enough-pass" }),
        ).rejects.toThrow(/empty/i);

        await expect(
            encryptFileBytes(
                { byteLength: MAX_ENCRYPT_FILE_BYTES + 1 } as unknown as Uint8Array,
                { fileName: "huge.bin", passphrase: "long-enough-pass" },
            ),
        ).rejects.toThrow(/byte array|too large/i);

        await expect(
            encryptFileBytes(nonEmpty, { fileName: "a.bin", passphrase: "short" }),
        ).rejects.toThrow(/at least 8/i);

        await expect(
            encryptFileBytes(nonEmpty, {
                fileName: "a.bin",
                passphrase: "valid-passphrase",
                iterations: 5000,
            }),
        ).rejects.toThrow(/iterations/i);

        expect(() => parseEncryptedFileHeader(new Uint8Array(10))).toThrow(/too small/i);
        expect(() =>
            parseEncryptedFileHeader(new TextEncoder().encode("NOT_A_WUEF_HEADER_".padEnd(64, "0"))),
        ).toThrow(/Unrecognized file header/i);
    });

    it("sanitizes stored filenames cleanly and avoids duplicate .enc suffixes", () => {
        expect(sanitizeStoredFileName("C:\\fakepath\\budget.xlsx")).toBe("budget.xlsx");
        expect(sanitizeStoredFileName("  \n  ")).toBe("encrypted-file");
        expect(buildEncryptedOutputName("report.pdf", true)).toBe("report.pdf.enc");
        expect(buildEncryptedOutputName("report.pdf.enc", true)).toBe("report.pdf.enc");
        expect(buildEncryptedOutputName("report.pdf", false)).toBe("encrypted-file.enc");
    });

    it("executes real encryption through runCatalogTool('encrypt-file')", async () => {
        const plain = new TextEncoder().encode("local-browser-file-content");
        const file = new File([plain], "notes.txt", { type: "text/plain" });

        const res = await runCatalogTool("encrypt-file", {
            files: [file],
            text: "",
            fields: {
                passphrase: "catalog-test-passphrase",
                iterations: String(MIN_PBKDF2_ITERATIONS),
            },
        });

        expect(res.text).toContain("notes.txt.enc");
        expect(res.text).toContain("AES-256-GCM");
        expect(res.files).toHaveLength(1);
        expect(res.files?.[0].name).toBe("notes.txt.enc");
        expect(isEncryptedEnvelope(res.files![0].bytes)).toBe(true);

        const decrypted = await decryptFileBytes(res.files![0].bytes, "catalog-test-passphrase");
        expect(decrypted.plaintextBytes).toEqual(plain);

        await expect(
            runCatalogTool("encrypt-file", {
                files: [],
                text: "",
                fields: { passphrase: "catalog-test-passphrase" },
            }),
        ).rejects.toThrow(/Select a file/i);
    }, 15000);
});
