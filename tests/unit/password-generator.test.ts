import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { runCatalogTool } from "@/lib/catalog/ops";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import {
    DEFAULT_PASSWORD_LENGTH,
    MAX_PASSWORD_COUNT,
    MAX_PASSWORD_LENGTH,
    MAX_WORD_COUNT,
    MIN_PASSWORD_LENGTH,
    MIN_WORD_COUNT,
    PASSPHRASE_WORDS,
    describePasswordStrength,
    formatCrackTimeFromEntropy,
    formatPasswordsCsv,
    formatPasswordsJson,
    formatPasswordsReport,
    generatePasswords,
    parsePasswordGeneratorOptionsFromFields,
    validatePasswordGeneratorOptions,
} from "@/lib/password-generator";

describe("password generator", () => {
    it("maintains 256 unique lowercase passphrase words (8 bits per word)", () => {
        expect(PASSPHRASE_WORDS).toHaveLength(256);
        expect(new Set(PASSPHRASE_WORDS).size).toBe(256);
        for (const word of PASSPHRASE_WORDS) {
            expect(word).toMatch(/^[a-z]{3,10}$/);
        }
    });

    it("generates CSPRNG passwords with required character sets and exact length bounds", () => {
        const defaultRes = generatePasswords();
        expect(defaultRes.options.length).toBe(DEFAULT_PASSWORD_LENGTH);
        expect(defaultRes.passwords).toHaveLength(1);
        const pwd = defaultRes.passwords[0].value;
        expect(pwd).toHaveLength(DEFAULT_PASSWORD_LENGTH);
        expect(pwd).toMatch(/[A-Z]/);
        expect(pwd).toMatch(/[a-z]/);
        expect(pwd).toMatch(/[0-9]/);
        expect(pwd).toMatch(/[!@#$%^&*()\-_=+[\]{};:,.?/]/);

        const minRes = generatePasswords({ length: MIN_PASSWORD_LENGTH });
        expect(minRes.passwords[0].value).toHaveLength(MIN_PASSWORD_LENGTH);
        expect(minRes.passwords[0].value).toMatch(/[A-Z]/);
        expect(minRes.passwords[0].value).toMatch(/[a-z]/);
        expect(minRes.passwords[0].value).toMatch(/[0-9]/);

        const maxRes = generatePasswords({
            length: MAX_PASSWORD_LENGTH,
            count: MAX_PASSWORD_COUNT,
            excludeAmbiguous: true,
        });
        expect(maxRes.passwords).toHaveLength(MAX_PASSWORD_COUNT);
        for (const entry of maxRes.passwords) {
            expect(entry.value).toHaveLength(MAX_PASSWORD_LENGTH);
            expect(entry.value).not.toMatch(/[0Oo1lI]/);
        }
    });

    it("applies custom symbols, character exclusions, and unbiased rejection sampling", () => {
        let calls = 0;
        const customRes = generatePasswords(
            {
                mode: "random",
                length: 12,
                uppercase: false,
                lowercase: true,
                numbers: true,
                symbols: false,
                excludeCharacters: "aeiou012345",
            },
            (len) => {
                calls += 1;
                const bytes = new Uint8Array(len);
                // First call returns high bytes to exercise rejection sampling on pool size < 256.
                if (calls === 1) bytes.fill(254);
                else bytes.fill(3);
                return bytes;
            },
        );
        expect(calls).toBeGreaterThan(1);
        expect(customRes.passwords[0].value).not.toMatch(/[aeiou012345A-Z]/);
    });

    it("generates Diceware-style passphrases across separator, capitalization, and number options", () => {
        const minPhrase = generatePasswords({
            mode: "passphrase",
            wordCount: MIN_WORD_COUNT,
            separator: "-",
            capitalize: true,
            includeNumber: true,
        });
        const parts = minPhrase.passwords[0].value.split("-");
        expect(parts).toHaveLength(MIN_WORD_COUNT);
        expect(parts[0]).toMatch(/^[A-Z][a-z]+$/);
        expect(parts[parts.length - 1]).toMatch(/^[A-Z][a-z]+\d{2}$/);
        expect(minPhrase.entropyBits).toBeCloseTo(3 * 8 + Math.log2(100), 1);

        const maxPhrase = generatePasswords({
            mode: "passphrase",
            wordCount: MAX_WORD_COUNT,
            separator: "_",
            capitalize: false,
            includeNumber: false,
        });
        expect(maxPhrase.passwords[0].value.split("_")).toHaveLength(MAX_WORD_COUNT);
        expect(maxPhrase.entropyBits).toBe(MAX_WORD_COUNT * 8);
    });

    it("calculates strength classifications, crack-time labels, and export formats accurately", () => {
        expect(describePasswordStrength(25).level).toBe("weak");
        expect(describePasswordStrength(45).level).toBe("fair");
        expect(describePasswordStrength(70).level).toBe("strong");
        expect(describePasswordStrength(100).level).toBe("very-strong");
        expect(describePasswordStrength(140).level).toBe("maximum");
        expect(formatCrackTimeFromEntropy(0)).toBe("Instant");
        expect(formatCrackTimeFromEntropy(128)).toBe("Centuries+");

        const sample = generatePasswords({ length: 12, count: 2, symbols: false });
        expect(formatPasswordsReport(sample).split("\n")).toHaveLength(2);
        const csvLines = formatPasswordsCsv(sample).split("\n");
        expect(csvLines[0]).toBe("index,password,length,entropy_bits");
        expect(csvLines).toHaveLength(3);
        const parsedJson = JSON.parse(formatPasswordsJson(sample));
        expect(parsedJson.count).toBe(2);
        expect(parsedJson.passwords).toHaveLength(2);
    });

    it("rejects invalid lengths, empty sets, conflicting exclusions, and malformed catalog fields", () => {
        expect(() => validatePasswordGeneratorOptions({ mode: "pin" as never })).toThrow(/Unsupported mode/);
        expect(() => validatePasswordGeneratorOptions({ length: 3 })).toThrow(/between 4 and 128/);
        expect(() => validatePasswordGeneratorOptions({ length: 129 })).toThrow(/between 4 and 128/);
        expect(() => validatePasswordGeneratorOptions({ wordCount: 2 })).toThrow(/between 3 and 12/);
        expect(() => validatePasswordGeneratorOptions({ wordCount: 13 })).toThrow(/between 3 and 12/);
        expect(() => validatePasswordGeneratorOptions({ count: 0 })).toThrow(/between 1 and 50/);
        expect(() => validatePasswordGeneratorOptions({ count: 51 })).toThrow(/between 1 and 50/);
        expect(() => validatePasswordGeneratorOptions({ separator: "/" as never })).toThrow(/Invalid passphrase separator/);
        expect(() => validatePasswordGeneratorOptions({ excludeCharacters: "a\nb" })).toThrow(/line breaks/);
        expect(() => validatePasswordGeneratorOptions({ customSymbols: "!@ #" })).toThrow(/whitespace/);
        expect(() =>
            validatePasswordGeneratorOptions({
                uppercase: false,
                lowercase: false,
                numbers: false,
                symbols: false,
            }),
        ).toThrow(/Select at least one character set/);
        expect(() =>
            validatePasswordGeneratorOptions({
                uppercase: false,
                lowercase: false,
                numbers: true,
                symbols: false,
                excludeCharacters: "0123456789",
            }),
        ).toThrow(/No characters remain/);

        expect(() => parsePasswordGeneratorOptionsFromFields({ length: "abc" })).toThrow(/Invalid length/);
        expect(() => parsePasswordGeneratorOptionsFromFields({ uppercase: "yes" })).toThrow(/Invalid boolean/);
    });

    it("runs through runCatalogTool with explicit validation and registers password-generator", async () => {
        const defaultRun = await runCatalogTool("password-generator", { files: [], text: "", fields: {} });
        expect(defaultRun.text).toHaveLength(DEFAULT_PASSWORD_LENGTH);

        const batchRun = await runCatalogTool("password-generator", {
            files: [],
            text: "",
            fields: { mode: "passphrase", wordCount: "4", count: "3", capitalize: "false" },
        });
        const lines = (batchRun.text ?? "").split("\n");
        expect(lines).toHaveLength(3);
        for (const line of lines) {
            expect(line.split("-")).toHaveLength(4);
        }

        await expect(
            runCatalogTool("password-generator", {
                files: [],
                text: "",
                fields: { length: "2" },
            }),
        ).rejects.toThrow(/between 4 and 128/);

        expect(IMPLEMENTED_CATALOG_SLUGS.has("password-generator")).toBe(true);
        expect(isThinCatalogPath("/password-generator")).toBe(false);
    });
});
