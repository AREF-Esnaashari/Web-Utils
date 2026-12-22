import { describe, expect, it } from "vitest";
import { buildRetailBarcode, describeGs1Prefix, describeUpcNumberSystem } from "@/lib/retail-barcode";

function ok(result: ReturnType<typeof buildRetailBarcode>) {
    if (!result.ok) throw new Error(`expected ok, got: ${result.error}`);
    return result.data;
}

function err(result: ReturnType<typeof buildRetailBarcode>) {
    if (result.ok) throw new Error("expected an error");
    return result.error;
}

describe("EAN-13 barcode", () => {
    it("adds the check digit to 12 digits", () => {
        const data = ok(buildRetailBarcode("ean13", { value: "400638133393" }));
        expect(data.code).toBe("4006381333931");
        expect(data.checkDigit).toBe("1");
        expect(data.checkDigitAdded).toBe(true);
        expect(data.prefixMeaning).toMatch(/Germany/);
        expect(data.equivalent).toBeNull();
        expect(data.barcode.totalModules).toBe(95);
        expect(data.barcode.svg).toMatch(/^<svg/);
    });
    it("verifies a full 13-digit code and ignores spaces and hyphens", () => {
        const data = ok(buildRetailBarcode("ean13", { value: "4 006381-333931" }));
        expect(data.checkDigitAdded).toBe(false);
        expect(data.code).toBe("4006381333931");
    });
    it("reports the UPC-A equivalent for a leading zero", () => {
        expect(ok(buildRetailBarcode("ean13", { value: "0036000291452" })).equivalent?.code).toBe("036000291452");
    });
    it("rejects bad check digits, letters, wrong lengths and empty input", () => {
        expect(err(buildRetailBarcode("ean13", { value: "4006381333932" }))).toMatch(/correct check digit is 1/);
        expect(err(buildRetailBarcode("ean13", { value: "40063813339A" }))).toMatch(/digits 0-9 only/);
        expect(err(buildRetailBarcode("ean13", { value: "12345" }))).toMatch(/You entered 5/);
        expect(err(buildRetailBarcode("ean13", { value: "  " }))).toMatch(/Enter 12 or 13 digits/);
    });
    it("validates rendering options at the boundaries", () => {
        expect(ok(buildRetailBarcode("ean13", { value: "400638133393", moduleWidth: "6", barHeight: "30" })).barcode.options.moduleWidth).toBe(6);
        expect(err(buildRetailBarcode("ean13", { value: "400638133393", moduleWidth: "7" }))).toMatch(/Bar width/);
        expect(err(buildRetailBarcode("ean13", { value: "400638133393", barHeight: "29" }))).toMatch(/Bar height/);
        expect(err(buildRetailBarcode("ean13", { value: "400638133393", foregroundColor: "#ffffff" }))).toMatch(/must differ/);
    });
});

describe("UPC-A barcode", () => {
    it("adds the check digit to 11 digits", () => {
        const data = ok(buildRetailBarcode("upca", { value: "03600029145" }));
        expect(data.code).toBe("036000291452");
        expect(data.equivalent?.code).toBe("0036000291452");
        expect(data.prefixMeaning).toMatch(/Regular UPC/);
        expect(data.barcode.totalModules).toBe(95);
    });
    it("rejects a wrong check digit and wrong length", () => {
        expect(err(buildRetailBarcode("upca", { value: "036000291453" }))).toMatch(/correct check digit is 2/);
        expect(err(buildRetailBarcode("upca", { value: "0360002914521" }))).toMatch(/11 digits/);
    });
    it("handles all-zero codes", () => {
        expect(ok(buildRetailBarcode("upca", { value: "00000000000" })).code).toBe("000000000000");
    });
});

describe("prefix descriptions", () => {
    it("describes known and unassigned prefixes", () => {
        expect(describeGs1Prefix("9780306406157")).toMatch(/ISBN/);
        expect(describeGs1Prefix("1400000000000")).toMatch(/Unassigned/);
        expect(describeUpcNumberSystem("312345678901")).toMatch(/Drug/);
    });
});
