import { describe, expect, it } from "vitest";
import { runCatalogTool } from "@/lib/catalog/ops";
import { encryptText } from "@/lib/web-crypto-tools";
import {
    MIN_PBKDF2_ITERATIONS,
    decryptAnyFileBytes,
    encryptFileBytes,
    extractUtf8TextPreview,
    inspectEncryptedEnvelope,
    resolveRecoveredFileName,
    stripEncryptedExtension,
} from "@/lib/file-encryption";

describe("decrypt file helpers and multi-format Web Crypto decryption", () => {
    it("inspects and decrypts WUEF v1 binary files and verifies SHA-256 integrity", async () => {
        const plain = new TextEncoder().encode('{"ok":true,"msg":"hello"}');
        const encrypted = await encryptFileBytes(plain, {
            fileName: "config.json",
            mimeType: "application/json",
            passphrase: "valid-secret-passphrase",
            iterations: MIN_PBKDF2_ITERATIONS,
        });

        const inspection = inspectEncryptedEnvelope(encrypted.encryptedBytes, "config.json.enc");
        expect(inspection).toMatchObject({
            kind: "wuef-v1",
            iterations: MIN_PBKDF2_ITERATIONS,
            storedFileName: "config.json",
            storedMime: "application/json",
            storedOriginalSize: plain.byteLength,
        });

        const decrypted = await decryptAnyFileBytes(
            encrypted.encryptedBytes,
            "valid-secret-passphrase",
            "config.json.enc",
        );
        expect(decrypted.formatKind).toBe("wuef-v1");
        expect(decrypted.fileName).toBe("config.json");
        expect(decrypted.mimeType).toBe("application/json");
        expect(decrypted.plaintextBytes).toEqual(plain);
        expect(decrypted.plaintextSha256).toBe(encrypted.plaintextSha256);
    }, 15000);

    it("inspects and decrypts WU1 text-token files from Encrypt Text cleanly", async () => {
        const passphrase = "shared-text-passphrase";
        const token = await encryptText({ text: "hello from encrypt-text ✓", passphrase });
        const tokenBytes = new TextEncoder().encode(token);

        const inspection = inspectEncryptedEnvelope(tokenBytes, "secret-note.enc");
        expect(inspection).toMatchObject({
            kind: "wu1-text",
            iterations: 600_000,
            storedFileName: "secret-note",
            storedMime: "text/plain;charset=utf-8",
            storedOriginalSize: null,
        });

        const decrypted = await decryptAnyFileBytes(tokenBytes, passphrase, "secret-note.enc");
        expect(decrypted.formatKind).toBe("wu1-text");
        expect(decrypted.fileName).toBe("secret-note");
        expect(new TextDecoder().decode(decrypted.plaintextBytes)).toBe("hello from encrypt-text ✓");

        await expect(
            decryptAnyFileBytes(tokenBytes, "wrong-text-passphrase", "secret-note.enc"),
        ).rejects.toThrow(/Wrong passphrase/i);
    }, 20000);

    it("rejects empty files, unrecognized headers, short passphrases, and wrong passphrases", async () => {
        expect(() => inspectEncryptedEnvelope(new Uint8Array(0))).toThrow(/empty/i);
        expect(() =>
            inspectEncryptedEnvelope(new TextEncoder().encode("plain text file content"), "plain.txt"),
        ).toThrow(/Unrecognized encrypted file/i);

        const encrypted = await encryptFileBytes(new Uint8Array([9, 8, 7]), {
            fileName: "data.bin",
            passphrase: "strong-passphrase",
            iterations: MIN_PBKDF2_ITERATIONS,
        });

        await expect(decryptAnyFileBytes(encrypted.encryptedBytes, "short")).rejects.toThrow(/at least 8/i);
        await expect(decryptAnyFileBytes(encrypted.encryptedBytes, "incorrect-passphrase")).rejects.toThrow(
            /Wrong passphrase/i,
        );
    }, 15000);

    it("safely extracts UTF-8 previews (ignoring binary buffers) and resolves output names", () => {
        expect(extractUtf8TextPreview(new TextEncoder().encode("hello world"))).toEqual({
            text: "hello world",
            truncated: false,
        });
        expect(extractUtf8TextPreview(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x00, 0x01]))).toBeNull();
        expect(extractUtf8TextPreview(new TextEncoder().encode("abcdef"), 4)).toEqual({
            text: "abcd",
            truncated: true,
        });

        expect(stripEncryptedExtension("archive.zip.enc")).toBe("archive.zip");
        expect(stripEncryptedExtension("plain.bin")).toBe("decrypted-file.txt");
        expect(resolveRecoveredFileName("encrypted-file", "../custom-notes.txt")).toBe("custom-notes.txt");
        expect(resolveRecoveredFileName("photo.png", "   ")).toBe("photo.png");
    });

    it("executes real decryption through runCatalogTool('decrypt-file')", async () => {
        const plain = new TextEncoder().encode("verified local content");
        const encrypted = await encryptFileBytes(plain, {
            fileName: "manifest.txt",
            mimeType: "text/plain",
            passphrase: "catalog-decrypt-pass",
            iterations: MIN_PBKDF2_ITERATIONS,
        });

        const encFile = new File([encrypted.encryptedBytes as BlobPart], "manifest.txt.enc", {
            type: "application/octet-stream",
        });

        const res = await runCatalogTool("decrypt-file", {
            files: [encFile],
            text: "",
            fields: {
                passphrase: "catalog-decrypt-pass",
                outputName: "restored-manifest.txt",
            },
        });

        expect(res.text).toContain("Restored file: restored-manifest.txt");
        expect(res.text).toContain("Verified SHA-256:");
        expect(res.files).toHaveLength(1);
        expect(res.files?.[0].name).toBe("restored-manifest.txt");
        expect(res.files?.[0].bytes).toEqual(plain);

        await expect(
            runCatalogTool("decrypt-file", {
                files: [],
                text: "",
                fields: { passphrase: "catalog-decrypt-pass" },
            }),
        ).rejects.toThrow(/Select an encrypted file/i);
    }, 15000);
});
