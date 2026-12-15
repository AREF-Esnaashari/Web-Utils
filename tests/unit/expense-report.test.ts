import { describe, expect, it } from "vitest";
import { calculateExpenseReport } from "@/lib/tools/expense-report";

describe("expense report calculation", () => {
    it("calculates simple interest for valid inputs", () => {
        const result = calculateExpenseReport({ a: "1000", b: "5", c: "3" });
        expect(result.interest).toBe("150.00");
        expect(result.total).toBe("1150.00");
        expect(result.breakdown).toContain("Value: $1,000.00");
        expect(result.breakdown).toContain("Rate: 5%");
        expect(result.breakdown).toContain("Years: 3");
        expect(result.breakdown).toContain("Interest: $150.00");
        expect(result.breakdown).toContain("Total: $1,150.00");
    });

    it("calculates zero interest when rate is zero", () => {
        const result = calculateExpenseReport({ a: "500", b: "0", c: "5" });
        expect(result.interest).toBe("0.00");
        expect(result.total).toBe("500.00");
    });

    it("calculates zero interest when years is zero", () => {
        const result = calculateExpenseReport({ a: "100", b: "10", c: "0" });
        expect(result.interest).toBe("0.00");
        expect(result.total).toBe("100.00");
    });

    it("calculates interest for large values", () => {
        const result = calculateExpenseReport({ a: "10000", b: "7.5", c: "10" });
        // Simple interest: 10000 * 7.5 * 10 / 100 = 7500
        expect(result.interest).toBe("7500.00");
        expect(result.total).toBe("17500.00");
    });

    it("handles invalid inputs gracefully", () => {
        const result = calculateExpenseReport({ a: "abc", b: "5", c: "3" });
        expect(result.interest).toBe("0.00");
        expect(result.total).toBe("0.00");
        expect(result.breakdown).toContain("Invalid input");
    });

    it("handles missing fields", () => {
        const result = calculateExpenseReport({ a: "", b: "", c: "" });
        expect(result.interest).toBe("0.00");
        expect(result.total).toBe("0.00");
        expect(result.breakdown).toContain("Invalid input");
    });

    it("handles boundary case with very small values", () => {
        const result = calculateExpenseReport({ a: "0.01", b: "1", c: "1" });
        expect(result.interest).toBe("0.00");
        expect(result.total).toBe("0.01");
    });

    it("handles boundary case with decimal rate", () => {
        const result = calculateExpenseReport({ a: "100", b: "3.33", c: "3" });
        expect(parseFloat(result.interest)).toBeCloseTo(9.99, 2);
        expect(result.total).toBeCloseTo(109.99, 2);
    });
});