import { base64ToUtf8, hashText, utf8ToBase64 } from "@/lib/encoding-ops";
import { bytesOf, CatalogRunInput, CatalogRunResult, has } from "@/lib/catalog/shared";
import {
    formatSecretKeysReport,
    generateSecretKeys,
    parseSecretKeyOptionsFromFields,
} from "@/lib/secret-key-generator";
import {
    formatPassphrasesReport,
    generatePassphrases,
    parsePassphraseOptionsFromFields,
} from "@/lib/passphrase-generator";
import {
    analyzePasswordStrength,
    formatPasswordStrengthReport,
    type AttackProfileId,
} from "@/lib/password-strength";
import {
    formatPasswordsReport,
    generatePasswords,
    parsePasswordGeneratorOptionsFromFields,
} from "@/lib/password-generator";
import {
    formatPinsReport,
    generatePins,
    parsePinOptionsFromFields,
} from "@/lib/pin-generator";
import {
    DEFAULT_PBKDF2_ITERATIONS,
    decryptAnyFileBytes,
    encryptFileBytes,
    formatDecryptFileSummary,
    formatEncryptFileSummary,
    resolveRecoveredFileName,
} from "@/lib/file-encryption";
export async function runSecurity(slug: string, input: CatalogRunInput): Promise<CatalogRunResult> {
    if (slug === "encrypt-file") {
        const file = input.files[0];
        if (!file) {
            throw new Error("Select a file to encrypt.");
        }
        const bytes = await bytesOf(file);
        const iterationsRaw = input.fields.iterations?.trim();
        const iterations = iterationsRaw ? Number(iterationsRaw) : DEFAULT_PBKDF2_ITERATIONS;
        const preserveFilename = input.fields.preserveFilename !== "false";
        const encrypted = await encryptFileBytes(bytes, {
            fileName: file.name,
            mimeType: file.type,
            passphrase: input.fields.passphrase ?? "",
            iterations,
            preserveFilename,
        });
        return {
            text: formatEncryptFileSummary(encrypted),
            files: [
                {
                    name: encrypted.outputFileName,
                    bytes: encrypted.encryptedBytes,
                    mime: "application/octet-stream",
                },
            ],
        };
    }
    if (slug === "decrypt-file") {
        const file = input.files[0];
        if (!file) {
            throw new Error("Select an encrypted file to decrypt.");
        }
        const bytes = await bytesOf(file);
        const decrypted = await decryptAnyFileBytes(
            bytes,
            input.fields.passphrase ?? "",
            file.name,
        );
        const fileName = resolveRecoveredFileName(decrypted.fileName, input.fields.outputName);
        return {
            text: formatDecryptFileSummary({ ...decrypted, fileName }),
            files: [
                {
                    name: fileName,
                    bytes: decrypted.plaintextBytes,
                    mime: decrypted.mimeType,
                },
            ],
        };
    }
    if (input.files.length) {
        const file = input.files[0];
        const bytes = await bytesOf(file);
        const digest = await crypto.subtle.digest("SHA-256", bytes as BufferSource);
        const hex = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
        return { text: `${file.name}\nSHA-256 ${hex}` };
    }
    const text = input.text;
    if (slug === "secret-key-generator") {
        const result = generateSecretKeys(parseSecretKeyOptionsFromFields(input.fields));
        return { text: formatSecretKeysReport(result) };
    }
    if (slug === "passphrase-generator") {
        const result = generatePassphrases(parsePassphraseOptionsFromFields(input.fields));
        return { text: formatPassphrasesReport(result) };
    }
    if (slug === "password-strength-checker") {
        const target = input.fields.password || text;
        const contextHints = input.fields.context
            ? input.fields.context.split(/[,\n]+/).map((s) => s.trim()).filter(Boolean)
            : undefined;
        const attackProfile = (input.fields.attackProfile?.trim() || undefined) as AttackProfileId | undefined;
        const analysis = analyzePasswordStrength(target, { contextHints, attackProfile });
        return { text: formatPasswordStrengthReport(analysis) };
    }
    if (slug === "password-generator") {
        const result = generatePasswords(parsePasswordGeneratorOptionsFromFields(input.fields));
        return { text: formatPasswordsReport(result) };
    }
    if (slug === "pin-generator") {
        const result = generatePins(parsePinOptionsFromFields(input.fields));
        return { text: formatPinsReport(result) };
    }
    if (has(slug, "base64") && has(slug, "decrypt", "decode")) return { text: base64ToUtf8(text) };
    if (has(slug, "hash", "checksum", "sha", "md5", "bcrypt", "argon")) return { text: await hashText(text || " ", "SHA-256") };
    if (has(slug, "password", "passphrase", "pin", "secret", "key", "backup-codes", "random")) {
        const bytes = new Uint8Array(16);
        crypto.getRandomValues(bytes);
        return { text: [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("") };
    }
    if (has(slug, "encrypt")) return { text: utf8ToBase64(text) };
    if (has(slug, "jwt")) {
        const parts = text.split(".");
        if (parts.length < 2) throw new Error("Paste a JWT.");
        const decode = (part: string) => JSON.stringify(JSON.parse(base64ToUtf8(part)), null, 2);
        return { text: `${decode(parts[0])}\n${decode(parts[1])}` };
    }
    return { text: await hashText(text || " ", "SHA-256") };
}