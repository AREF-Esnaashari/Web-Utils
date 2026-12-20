import { describe, expect, it } from "vitest";
import { calculateMarkup, formatMarkupResult } from "@/lib/markup-calculator";

describe("calculateMarkup", () => {
    it("calculates selling price, profit, and gross margin from cost and markup %", () => {
        const res = calculateMarkup("cost-and-markup", "100", "25");
        expect(res.ok).toBe(true);
        if (res.ok) {
            expect(res.data.sellingPrice).toBe(125);
            expect(res.data.profit).toBe(25);
            expect(res.data.markupPercent).toBe(25);
            expect(res.data.marginPercent).toBe(20);
        }
    });

    it("calculates markup % and margin % from cost and selling price", () => {
        const res = calculateMarkup("cost-and-price", "80", "100");
        expect(res.ok).toBe(true);
        if (res.ok) {
            expect(res.data.profit).toBe(20);
            expect(res.data.markupPercent).toBe(25);
            expect(res.data.marginPercent).toBe(20);
        }
    });

    it("reports null markup when cost is zero in cost-and-price mode", () => {
        const res = calculateMarkup("cost-and-price", "0", "100");
        expect(res.ok).toBe(true);
        if (res.ok) {
            expect(res.data.profit).toBe(100);
            expect(res.data.markupPercent).toBeNull();
            expect(res.data.marginPercent).toBe(100);
        }
    });

    it("rejects empty, non-finite, and negative inputs", () => {
        expect(calculateMarkup("cost-and-markup", "", "25").ok).toBe(false);
        expect(calculateMarkup("cost-and-markup", "-10", "25").ok).toBe(false);
        expect(calculateMarkup("cost-and-price", "10", "Infinity").ok).toBe(false);
        expect(formatMarkupResult({ a: "100", b: "25" })).toContain("Selling Price: 125.00");
    });
});
