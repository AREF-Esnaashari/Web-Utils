import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { runCatalogTool } from "@/lib/catalog/ops";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import {
    DEFAULT_WORD_COUNT,
    MAX_BATCH_COUNT,
    MAX_WORD_COUNT,
    MIN_WORD_COUNT,
    PASSPHRASE_WORDLIST,
    computePassphraseEntropyBits,
    describePassphraseStrength,
    formatPassphrasesCsv,
    formatPassphrasesJson,
    formatPassphrasesReport,
    generatePassphrases,
    parsePassphraseOptionsFromFields,
    validatePassphraseOptions,
} from "@/lib/passphrase-generator";

describe("passphrase generator", () => {
    it("maintains 512 unique lowercase words (9.0 bits of entropy per word)", () => {
        expect(PASSPHRASE_WORDLIST).toHaveLength(512);
        const unique = new Set(PASSPHRASE_WORDLIST);
        expect(unique.size).toBe(512);
        for (const word of PASSPHRASE_WORDLIST) {
            expect(word).toMatch(/^[a-z]{3,12}$/);
        }
    });

    it("generates CSPRNG passphrases across defaults, casing modes, numbers, and symbols", () => {
        const def = generatePassphrases();
        expect(def.options.wordCount).toBe(DEFAULT_WORD_COUNT);
        expect(def.passphrases).toHaveLength(1);
        const words = def.passphrases[0].value.split("-");
        expect(words).toHaveLength(DEFAULT_WORD_COUNT);
        for (const w of words) {
            expect(w).toMatch(/^[A-Z][a-z]+$/);
        }
        expect(def.entropyBits).toBe(45);

        const upper = generatePassphrases({ wordCount: 4, separator: "_", caseMode: "upper" });
        expect(upper.passphrases[0].value.split("_").every((w) => w === w.toUpperCase())).toBe(true);

        const lower = generatePassphrases({ wordCount: 4, separator: ".", caseMode: "lower" });
        expect(lower.passphrases[0].value.split(".").every((w) => w === w.toLowerCase())).toBe(true);

        const alt = generatePassphrases({ wordCount: 4, separator: " ", caseMode: "alternating" });
        const altParts = alt.passphrases[0].value.split(" ");
        expect(altParts[0]).toMatch(/^[A-Z]/);
        expect(altParts[1]).toMatch(/^[a-z]+$/);
        expect(altParts[2]).toMatch(/^[A-Z]/);

        const randUpper = generatePassphrases({ wordCount: 4, caseMode: "random-upper" });
        const ruParts = randUpper.passphrases[0].value.split("-");
        expect(ruParts.filter((w) => w === w.toUpperCase())).toHaveLength(1);

        const enriched = generatePassphrases({
            wordCount: 5,
            includeNumber: true,
            includeSymbol: true,
            uniqueWords: true,
        });
        expect(enriched.passphrases[0].value).toMatch(/\d{2}/);
        expect(enriched.passphrases[0].value).toMatch(/[!@#$%&*?]/);
        expect(enriched.entropyBits).toBeGreaterThan(45);
    });

    it("supports unbiased sampling, boundaries (3..15 words, 50 batch), and exports", () => {
        const minRes = generatePassphrases({ wordCount: MIN_WORD_COUNT, uniqueWords: true });
        expect(minRes.passphrases[0].words).toHaveLength(MIN_WORD_COUNT);
        expect(new Set(minRes.passphrases[0].words).size).toBe(MIN_WORD_COUNT);

        const maxRes = generatePassphrases({
            wordCount: MAX_WORD_COUNT,
            count: MAX_BATCH_COUNT,
            uniqueWords: true,
        });
        expect(maxRes.passphrases).toHaveLength(MAX_BATCH_COUNT);
        expect(maxRes.passphrases[0].words).toHaveLength(MAX_WORD_COUNT);
        expect(new Set(maxRes.passphrases[0].words).size).toBe(MAX_WORD_COUNT);
        expect(maxRes.strength.level).toBe("maximum");
        expect(maxRes.strength.offlineCrackLabel).toBe("Centuries+");

        const uniqueEntropy = computePassphraseEntropyBits({
            wordCount: 15,
            separator: "-",
            caseMode: "title",
            uniqueWords: true,
            includeNumber: false,
            includeSymbol: false,
            count: 1,
        });
        expect(uniqueEntropy).toBeLessThan(15 * 9);
        expect(describePassphraseStrength(35).level).toBe("standard");

        expect(formatPassphrasesReport(maxRes).split("\n")).toHaveLength(MAX_BATCH_COUNT);
        const csvLines = formatPassphrasesCsv(minRes).split("\n");
        expect(csvLines[0]).toBe("index,passphrase,word_count,char_length,entropy_bits");
        expect(csvLines).toHaveLength(2);
        const json = JSON.parse(formatPassphrasesJson(minRes));
        expect(json.wordlistSize).toBe(512);
        expect(json.passphrases).toHaveLength(1);
    });

    it("rejects out-of-range word counts, batch counts, and invalid separators/cases", () => {
        expect(() => validatePassphraseOptions({ wordCount: 2 })).toThrow(/between 3 and 15/);
        expect(() => validatePassphraseOptions({ wordCount: 16 })).toThrow(/between 3 and 15/);
        expect(() => validatePassphraseOptions({ count: 0 })).toThrow(/between 1 and 50/);
        expect(() => validatePassphraseOptions({ count: 51 })).toThrow(/between 1 and 50/);
        expect(() => validatePassphraseOptions({ separator: "/" as never })).toThrow(/Unsupported separator/);
        expect(() => validatePassphraseOptions({ caseMode: "camel" as never })).toThrow(/Unsupported case mode/);
        expect(() => parsePassphraseOptionsFromFields({ wordCount: "ten" })).toThrow(/Invalid word count/);
        expect(() => parsePassphraseOptionsFromFields({ uniqueWords: "yes" })).toThrow(/Invalid boolean/);
    });

    it("runs cleanly through runCatalogTool and registers passphrase-generator", async () => {
        const res = await runCatalogTool("passphrase-generator", {
            files: [],
            text: "",
            fields: { wordCount: "6", separator: "_", caseMode: "lower", count: "2" },
        });
        const lines = (res.text ?? "").split("\n");
        expect(lines).toHaveLength(2);
        expect(lines[0].split("_")).toHaveLength(6);

        await expect(
            runCatalogTool("passphrase-generator", {
                files: [],
                text: "",
                fields: { wordCount: "2" },
            }),
        ).rejects.toThrow(/between 3 and 15/);

        expect(IMPLEMENTED_CATALOG_SLUGS.has("passphrase-generator")).toBe(true);
        expect(isThinCatalogPath("/passphrase-generator")).toBe(false);
    });
});
