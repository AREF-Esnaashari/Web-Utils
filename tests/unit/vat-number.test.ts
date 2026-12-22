import { describe, expect, it } from "vitest";
import { normalizeVat, validateVat, validateVatList, vatResultsToCsv, VAT_COUNTRIES } from "@/lib/vat-number";

const VALID = [
    "ATU13585627", "BE0403019261", "BG175074752", "BG101004508", "CY10259033P", "CZ25123891", "DE136695976",
    "DK13585628", "EE100931558", "EL094259216", "ESA13585625", "ESB58378431", "FI20774740", "FR40303265045",
    "FR23334175221", "HR33392005961", "HU12892312", "IE6433435F", "IE8D79739I", "IT00743110157", "LT119511515",
    "LU15027442", "LV40003521600", "MT11679112", "NL004495445B01", "PL8567346215", "PT501964843", "RO18547290",
    "SE123456789701", "SI50223054", "SK2022749619", "GB980780684", "CHE107787577", "NO995525828",
];

describe("validateVat", () => {
    it.each(VALID)("accepts %s", (n) => {
        const r = validateVat(n);
        expect(r.formatValid).toBe(true);
        expect(r.checksum).toBe("valid");
        expect(r.valid).toBe(true);
    });

    it("has a valid example for every listed country", () => {
        for (const c of VAT_COUNTRIES) expect(validateVat(`${c.code}${c.example}`).checksum, c.code).toBe("valid");
    });

    it("normalizes separators, GR alias and suffixes", () => {
        expect(normalizeVat(" de 136.695-976 ")).toBe("DE136695976");
        expect(validateVat("GR 094259216").normalized).toBe("EL094259216");
        expect(validateVat("CHE-107.787.577 MWST").valid).toBe(true);
        expect(validateVat("995 525 828 MVA", "NO").valid).toBe(true);
    });

    it("rejects a wrong check digit", () => {
        const r = validateVat("DE136695977");
        expect(r.formatValid).toBe(true);
        expect(r.checksum).toBe("invalid");
        expect(r.valid).toBe(false);
    });

    it("rejects wrong format and unknown country", () => {
        expect(validateVat("DE12345").formatValid).toBe(false);
        expect(validateVat("ZZ123456789").country).toBeNull();
        expect(validateVat("").message).toMatch(/Enter/);
    });

    it("uses the fallback country when there is no prefix", () => {
        expect(validateVat("136695976", "DE").valid).toBe(true);
        expect(validateVat("136695976").country).toBeNull();
    });

    it("reports not-available where no public check digit exists", () => {
        const r = validateVat("LV01018012345");
        expect(r.checksum).toBe("not-available");
        expect(r.valid).toBe(true);
    });

    it("handles UK government and health numbers", () => {
        expect(validateVat("GBGD001").valid).toBe(true);
        expect(validateVat("GBGD600").valid).toBe(false);
        expect(validateVat("GBHA600").valid).toBe(true);
    });

    it("validates lists and exports CSV", () => {
        const list = validateVatList("DE136695976\n\nFR00000000000\n");
        expect(list).toHaveLength(2);
        const csv = vatResultsToCsv(list);
        expect(csv.split("\n")).toHaveLength(3);
        expect(csv).toContain("DE136695976");
    });
});
