import { describe, expect, it } from "vitest";
import type { CalcResult } from "@/lib/finance-calc";
import { calculatePercentage } from "@/lib/percentage-calculator";

function primary(result: CalcResult): string {
    if (!result.ok) throw new Error(result.error);
    return result.rows.find((row) => row.primary)?.value ?? "";
}

describe("calculatePercentage", () => {
    it("computes X% of Y", () => {
        expect(primary(calculatePercentage({ mode: "of", ofPercent: "15", ofValue: "200" }))).toBe("30");
    });
    it("computes what percent a part is", () => {
        expect(primary(calculatePercentage({ mode: "what", whatPart: "30", whatWhole: "120" }))).toBe("25%");
    });
    it("computes percentage change both ways", () => {
        expect(primary(calculatePercentage({ mode: "change", changeFrom: "80", changeTo: "100" }))).toBe("25%");
        const down = calculatePercentage({ mode: "change", changeFrom: "100", changeTo: "80" });
        expect(down.ok && down.rows[0].label).toBe("Percentage decrease");
        expect(primary(down)).toBe("20%");
    });
    it("increases and decreases", () => {
        expect(primary(calculatePercentage({ mode: "increase", adjValue: "250", adjPercent: "20" }))).toBe("300");
        expect(primary(calculatePercentage({ mode: "decrease", adjValue: "250", adjPercent: "20" }))).toBe("200");
    });
    it("computes symmetric percentage difference", () => {
        expect(primary(calculatePercentage({ mode: "difference", diffA: "40", diffB: "60" }))).toBe("40%");
    });
    it("rejects empty, invalid and zero-base inputs", () => {
        expect(calculatePercentage({ mode: "of", ofPercent: "", ofValue: "1" }).ok).toBe(false);
        expect(calculatePercentage({ mode: "of", ofPercent: "abc", ofValue: "1" }).ok).toBe(false);
        expect(calculatePercentage({ mode: "what", whatPart: "1", whatWhole: "0" }).ok).toBe(false);
        expect(calculatePercentage({ mode: "change", changeFrom: "0", changeTo: "5" }).ok).toBe(false);
        expect(calculatePercentage({ mode: "difference", diffA: "0", diffB: "0" }).ok).toBe(false);
        expect(calculatePercentage({ mode: "decrease", adjValue: "10", adjPercent: "-5" }).ok).toBe(false);
    });
});
