import { describe, expect, it } from "vitest";
import { splitBill } from "@/lib/split-bill-calculator";
describe("splitBill", () => {
    it("calculates tip and distributes remainder cents", () => {
        expect(splitBill("100.00", "15", 3)).toEqual({ subtotalCents: 10000, tipCents: 1500, totalCents: 11500, lowerShareCents: 3833, higherShareCount: 1, people: 3 });
        expect(splitBill("0.01", "0", 2)).toMatchObject({ totalCents: 1, lowerShareCents: 0, higherShareCount: 1 });
        expect(splitBill("0", "0", 1).totalCents).toBe(0);
    });
    it("rejects invalid inputs", () => {
        expect(() => splitBill("-1", "0", 2)).toThrow();
        expect(() => splitBill("10.001", "0", 2)).toThrow();
        expect(() => splitBill("10", "1000.01", 2)).toThrow();
        expect(() => splitBill("10", "0", 0)).toThrow();
    });
});
