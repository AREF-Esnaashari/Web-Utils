import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { runCatalogTool } from "@/lib/catalog/ops";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import {
    BARCODE_FORMATS,
    BARCODE_FORMAT_META,
    CODE128_PATTERNS,
    CODE39_ALPHABET,
    CODE39_PATTERNS,
    EAN_G_CODES,
    EAN_L_CODES,
    EAN_R_CODES,
    ITF_PATTERNS,
    MAX_BAR_HEIGHT,
    MAX_FONT_SIZE,
    MAX_MODULE_WIDTH,
    MAX_QUIET_ZONE,
    MIN_BAR_HEIGHT,
    MIN_FONT_SIZE,
    MIN_MODULE_WIDTH,
    MIN_QUIET_ZONE,
    computeGs1CheckDigit,
    generateBarcode,
    parseBarcodeOptionsFromFields,
} from "@/lib/barcode";

describe("barcode generator", () => {
    it("maintains valid mathematical invariants across Code 128, EAN, Code 39, and ITF tables", () => {
        expect(CODE128_PATTERNS).toHaveLength(107);
        const seen128 = new Set<string>();
        for (let i = 0; i < CODE128_PATTERNS.length; i++) {
            const pat = CODE128_PATTERNS[i];
            expect(seen128.has(pat)).toBe(false);
            seen128.add(pat);
            const digits = pat.split("").map(Number);
            const expectedSum = i === 106 ? 13 : 11;
            expect(digits.reduce((a, b) => a + b, 0)).toBe(expectedSum);
            const barSum = digits.filter((_, idx) => idx % 2 === 0).reduce((a, b) => a + b, 0);
            const spaceSum = digits.filter((_, idx) => idx % 2 === 1).reduce((a, b) => a + b, 0);
            expect(barSum % 2).toBe(0);
            expect(spaceSum % 2).toBe(1);
        }

        for (let d = 0; d < 10; d++) {
            expect(EAN_L_CODES[d]).toHaveLength(7);
            expect(EAN_R_CODES[d]).toHaveLength(7);
            expect(EAN_G_CODES[d]).toHaveLength(7);
            expect([...EAN_L_CODES[d]].filter((c) => c === "1").length % 2).toBe(1);
            expect([...EAN_G_CODES[d]].filter((c) => c === "1").length % 2).toBe(0);
            expect([...EAN_R_CODES[d]].filter((c) => c === "1").length % 2).toBe(0);
            const itf = ITF_PATTERNS[d].split("").map(Number);
            expect(itf.reduce((a, b) => a + b, 0)).toBe(9);
            expect(itf.filter((w) => w === 3)).toHaveLength(2);
        }

        expect(CODE39_ALPHABET).toHaveLength(43);
        for (const ch of `${CODE39_ALPHABET}*`) {
            const widths = CODE39_PATTERNS[ch].split("").map(Number);
            expect(widths).toHaveLength(9);
            expect(widths.filter((w) => w === 3)).toHaveLength(3);
            expect(widths.filter((w) => w === 1)).toHaveLength(6);
        }
    });

    it("encodes valid samples for every supported format with accurate check digits and dimensions", () => {
        for (const fmt of BARCODE_FORMATS) {
            const result = generateBarcode({
                format: fmt,
                value: BARCODE_FORMAT_META[fmt].sample,
            });
            expect(result.svg).toContain("<svg");
            expect(result.svg).toContain("<rect");
            expect(result.bars.length).toBeGreaterThan(10);
            expect(result.totalModules).toBeGreaterThan(30);
        }

        expect(computeGs1CheckDigit("400638133393")).toBe(1);
        expect(computeGs1CheckDigit("590123412345")).toBe(7);
        expect(computeGs1CheckDigit("7351353")).toBe(7);
        expect(computeGs1CheckDigit("03600029145")).toBe(2);

        const ean13Auto = generateBarcode({ format: "ean13", value: "400638133393" });
        expect(ean13Auto.normalizedValue).toBe("4006381333931");
        expect(ean13Auto.checkDigit).toBe("1");
        expect(ean13Auto.totalModules).toBe(95);
        expect(ean13Auto.labels.map((l) => l.text)).toEqual(["4", "006381", "333931"]);

        const ean8Auto = generateBarcode({ format: "ean8", value: "7351353" });
        expect(ean8Auto.normalizedValue).toBe("73513537");
        expect(ean8Auto.totalModules).toBe(67);

        const upcaAuto = generateBarcode({ format: "upca", value: "03600029145" });
        expect(upcaAuto.normalizedValue).toBe("036000291452");
        expect(upcaAuto.totalModules).toBe(95);

        const itf14Auto = generateBarcode({ format: "itf14", value: "1001234567890" });
        expect(itf14Auto.normalizedValue).toBe("10012345678902");
        expect(itf14Auto.totalModules).toBe(135);
    });

    it("compresses long digit runs in Code 128 via Code C and escapes XML in SVG", () => {
        const numeric = generateBarcode({ format: "code128", value: "12345678" });
        // Start C (11) + 4 digit-pairs (44) + check (11) + stop (13) = 79 modules (vs 123 in pure Code B).
        expect(numeric.totalModules).toBe(79);

        const mixed = generateBarcode({ format: "code128", value: "SKU<1234>&\"" });
        expect(mixed.svg).toContain("SKU&lt;1234&gt;&amp;&quot;");
        expect(mixed.svg).not.toContain("SKU<1234>");
    });

    it("supports Code 39 normalization and optional Mod-43 check digit", () => {
        const plain = generateBarcode({ format: "code39", value: "asset-42", includeChecksum: false });
        expect(plain.normalizedValue).toBe("ASSET-42");
        expect(plain.displayText).toBe("*ASSET-42*");
        expect(plain.checkDigit).toBeNull();

        const checked = generateBarcode({ format: "code39", value: "*CODE39*", includeChecksum: true });
        expect(checked.normalizedValue).toMatch(/^CODE39[0-9A-Z.\- $/+%]$/);
        expect(checked.checkDigit).toHaveLength(1);
    });

    it("honors boundary dimensions, colors, transparency, and text hiding", () => {
        const minRes = generateBarcode({
            format: "ean8",
            value: "73513537",
            moduleWidth: MIN_MODULE_WIDTH,
            barHeight: MIN_BAR_HEIGHT,
            quietZone: MIN_QUIET_ZONE,
            showText: false,
            backgroundColor: "transparent",
            foregroundColor: "#112233",
        });
        expect(minRes.svgWidth).toBe(67);
        expect(minRes.svg).not.toContain("<text");
        expect(minRes.svg).toContain('fill="#112233"');
        expect(minRes.svg).not.toContain('fill="transparent"');

        const maxRes = generateBarcode({
            format: "code128",
            value: "A".repeat(120),
            moduleWidth: MAX_MODULE_WIDTH,
            barHeight: MAX_BAR_HEIGHT,
            quietZone: MAX_QUIET_ZONE,
            fontSize: MAX_FONT_SIZE,
        });
        expect(maxRes.totalModules).toBe((1 + 120 + 1) * 11 + 13);
        expect(maxRes.svgWidth).toBe((maxRes.totalModules + MAX_QUIET_ZONE * 2) * MAX_MODULE_WIDTH);

        const fontMin = generateBarcode({
            format: "code128",
            value: "TEST",
            fontSize: MIN_FONT_SIZE,
        });
        expect(fontMin.svg).toContain(`font-size="${MIN_FONT_SIZE}"`);
    });

    it("rejects invalid inputs, bad check digits, unsupported characters, and out-of-range options", () => {
        expect(() => generateBarcode({ value: "   " })).toThrow(/Enter a value/);
        expect(() => generateBarcode({ format: "ean13", value: "4006381333939" })).toThrow(/Expected "1"/);
        expect(() => generateBarcode({ format: "ean13", value: "12345" })).toThrow(/requires 12 digits/);
        expect(() => generateBarcode({ format: "ean13", value: "40063813339A" })).toThrow(/digits 0–9 only/);
        expect(() => generateBarcode({ format: "ean8", value: "73513530" })).toThrow(/Expected "7"/);
        expect(() => generateBarcode({ format: "upca", value: "036000291459" })).toThrow(/Expected "2"/);
        expect(() => generateBarcode({ format: "itf14", value: "10012345678909" })).toThrow(/Expected "2"/);
        expect(() => generateBarcode({ format: "code128", value: "hi\nnext" })).toThrow(/printable ASCII/);
        expect(() => generateBarcode({ format: "code128", value: "X".repeat(121) })).toThrow(/up to 120/);
        expect(() => generateBarcode({ format: "code39", value: "ab*cd" })).toThrow(/reserved/);
        expect(() => generateBarcode({ format: "code39", value: "hello@world" })).toThrow(/Unsupported character/);
        expect(() => generateBarcode({ value: "ABC", moduleWidth: 7 })).toThrow(/between 1 and 6/);
        expect(() => generateBarcode({ value: "ABC", barHeight: 20 })).toThrow(/between 30 and 240/);
        expect(() => generateBarcode({ value: "ABC", quietZone: 25 })).toThrow(/between 0 and 20/);
        expect(() => generateBarcode({ value: "ABC", fontSize: 9 })).toThrow(/between 10 and 28/);
        expect(() => generateBarcode({ value: "ABC", foregroundColor: "red" })).toThrow(/6-digit hex/);
        expect(() => generateBarcode({ value: "ABC", backgroundColor: "#fff" })).toThrow(/6-digit hex/);
        expect(() => parseBarcodeOptionsFromFields({ moduleWidth: "abc" }, "TEST")).toThrow(/Invalid bar width/);
    });

    it("runs cleanly through runCatalogTool and registers barcode-generator", async () => {
        const res = await runCatalogTool("barcode-generator", {
            files: [],
            text: "",
            fields: { format: "ean13", value: "590123412345" },
        });
        expect(res.text).toContain("<svg");
        expect(res.text).toContain("5901234123457");
        expect(res.files?.[0]?.mime).toBe("image/svg+xml");
        expect(res.files?.[0]?.name).toBe("barcode.svg");

        const fallbackRes = await runCatalogTool("barcode-generator", {
            files: [],
            text: "",
            fields: {},
        });
        expect(fallbackRes.text).toContain("Acme");

        await expect(
            runCatalogTool("barcode-generator", {
                files: [],
                text: "",
                fields: { format: "ean13", value: "bad" },
            }),
        ).rejects.toThrow(/digits 0–9 only/);

        expect(IMPLEMENTED_CATALOG_SLUGS.has("barcode-generator")).toBe(true);
        expect(isThinCatalogPath("/barcode-generator")).toBe(false);
    });
});
