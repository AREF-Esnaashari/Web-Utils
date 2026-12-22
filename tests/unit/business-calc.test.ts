import { describe, expect, it } from "vitest";
import {
    calculateBreakEven,
    calculateCagr,
    calculateCommission,
    calculateCompoundInterest,
    calculateConversionRate,
    calculateCpc,
    calculateCpm,
    calculateCtr,
    calculateDepreciation,
    calculateDiscount,
    calculateEoq,
    calculateFreelanceRate,
    calculateInflation,
    calculateLoan,
    calculateMeetingCost,
    type CalcResult,
} from "@/lib/finance-calc";

function rows(result: CalcResult): Record<string, string> {
    if (!result.ok) throw new Error(`expected ok, got: ${result.error}`);
    return Object.fromEntries(result.rows.map((row) => [row.label, row.value]));
}

function error(result: CalcResult): string {
    if (result.ok) throw new Error("expected an error");
    return result.error;
}

describe("discount", () => {
    it("applies discount then tax", () => {
        const r = rows(calculateDiscount({ price: "200", discount: "25", tax: "10" }));
        expect(r["You save"]).toBe("50.00");
        expect(r["Sale price"]).toBe("150.00");
        expect(r["Final price"]).toBe("165.00");
    });
    it("rejects a discount over 100%", () => {
        expect(error(calculateDiscount({ price: "10", discount: "120", tax: "" }))).toMatch(/at most 100/);
    });
});

describe("cagr", () => {
    it("doubles over 5 years at ~14.87%", () => {
        expect(rows(calculateCagr({ start: "100", end: "200", years: "5" })).CAGR).toBe("14.87%");
    });
    it("rejects zero start or years", () => {
        expect(error(calculateCagr({ start: "0", end: "200", years: "5" }))).toMatch(/greater than 0/);
        expect(error(calculateCagr({ start: "100", end: "200", years: "0" }))).toMatch(/greater than 0/);
    });
});

describe("ad metrics", () => {
    it("computes CTR, CPM and CPC", () => {
        expect(rows(calculateCtr({ clicks: "250", impressions: "10000" }))["Click-through rate"]).toBe("2.50%");
        expect(rows(calculateCpm({ cost: "500", impressions: "100000" }))["CPM (cost per 1,000 impressions)"]).toBe("5.00");
        expect(rows(calculateCpc({ cost: "500", clicks: "400" }))["Cost per click"]).toBe("1.25");
    });
    it("rejects impossible inputs", () => {
        expect(error(calculateCtr({ clicks: "20", impressions: "10" }))).toMatch(/cannot be more/);
        expect(error(calculateCpc({ cost: "5", clicks: "0" }))).toMatch(/Clicks/);
        expect(error(calculateCpm({ cost: "abc", impressions: "10" }))).toMatch(/must be a number/);
    });
});

describe("conversion rate", () => {
    it("computes rate and revenue per visitor", () => {
        const r = rows(calculateConversionRate({ visitors: "5000", conversions: "150", revenue: "7500" }));
        expect(r["Conversion rate"]).toBe("3.00%");
        expect(r["Revenue per visitor"]).toBe("1.50");
        expect(r["Revenue per conversion"]).toBe("50.00");
    });
    it("rejects more conversions than visitors", () => {
        expect(error(calculateConversionRate({ visitors: "10", conversions: "11", revenue: "" }))).toMatch(/cannot be more/);
    });
});

describe("compound interest", () => {
    it("compounds yearly with no contributions", () => {
        const r = rows(calculateCompoundInterest({ principal: "1000", rate: "10", years: "2", frequency: "1", monthly: "" }));
        expect(r["Future value"]).toBe("1,210.00");
        expect(r["Interest earned"]).toBe("210.00");
    });
    it("adds contributions", () => {
        const r = rows(calculateCompoundInterest({ principal: "0", rate: "0", years: "1", frequency: "12", monthly: "100" }));
        expect(r["Future value"]).toBe("1,200.00");
    });
});

describe("commission", () => {
    it("adds base pay", () => {
        const r = rows(calculateCommission({ sales: "50000", rate: "5", base: "2000" }));
        expect(r.Commission).toBe("2,500.00");
        expect(r["Total pay"]).toBe("4,500.00");
    });
});

describe("break-even", () => {
    it("rounds units up", () => {
        const r = rows(calculateBreakEven({ fixed: "10000", price: "50", variable: "30" }));
        expect(r["Break-even units"]).toBe("500");
        expect(r["Break-even revenue"]).toBe("25,000.00");
        expect(rows(calculateBreakEven({ fixed: "100", price: "7", variable: "4" }))["Break-even units"]).toBe("34");
    });
    it("rejects a non-positive margin", () => {
        expect(error(calculateBreakEven({ fixed: "100", price: "10", variable: "10" }))).toMatch(/higher than/);
    });
});

describe("loan", () => {
    it("matches the amortization formula", () => {
        const r = rows(calculateLoan({ amount: "100000", rate: "6", years: "30" }));
        expect(r["Monthly payment"]).toBe("599.55");
        expect(r["Number of payments"]).toBe("360");
    });
    it("handles a zero rate", () => {
        expect(rows(calculateLoan({ amount: "1200", rate: "0", years: "1" }))["Monthly payment"]).toBe("100.00");
    });
});

describe("inflation", () => {
    it("grows cost and shrinks purchasing power", () => {
        const r = rows(calculateInflation({ amount: "100", rate: "10", years: "2" }));
        expect(r["Future cost of the same goods"]).toBe("121.00");
        expect(r["Future purchasing power of this amount"]).toBe("82.64");
    });
});

describe("meeting cost", () => {
    it("multiplies attendees, rate and time", () => {
        const r = rows(calculateMeetingCost({ attendees: "6", hourly: "50", minutes: "30", perWeek: "2" }));
        expect(r["Cost of this meeting"]).toBe("150.00");
        expect(r["Yearly cost (52 weeks)"]).toBe("15,600.00");
    });
    it("needs whole attendees", () => {
        expect(error(calculateMeetingCost({ attendees: "2.5", hourly: "50", minutes: "30", perWeek: "" }))).toMatch(/whole number/);
    });
});

describe("freelance rate", () => {
    it("grosses up for tax and expenses", () => {
        const r = rows(calculateFreelanceRate({ income: "75000", expenses: "5000", tax: "25", hours: "25", weeks: "42" }));
        expect(r["Yearly revenue needed"]).toBe("105,000.00");
        expect(r["Hourly rate"]).toBe("100.00");
        expect(r["Day rate (8 hours)"]).toBe("800.00");
    });
});

describe("eoq", () => {
    it("computes sqrt(2DS/H)", () => {
        const r = rows(calculateEoq({ demand: "10000", orderCost: "40", holding: "2" }));
        expect(r["Economic order quantity"]).toBe("632.46 units");
    });
    it("rejects zero holding cost", () => {
        expect(error(calculateEoq({ demand: "10", orderCost: "4", holding: "0" }))).toMatch(/Holding cost/);
    });
});

describe("depreciation", () => {
    it("straight line", () => {
        const r = rows(calculateDepreciation({ cost: "10000", salvage: "1000", life: "5", method: "straight" }));
        expect(r["First-year depreciation"]).toBe("1,800.00");
        expect(r["Year 5"]).toBe("1,800.00 (book value 1,000.00)");
    });
    it("double-declining ends at salvage", () => {
        const r = rows(calculateDepreciation({ cost: "10000", salvage: "1000", life: "5", method: "declining" }));
        expect(r["First-year depreciation"]).toBe("4,000.00");
        expect(r["Year 5"]).toMatch(/book value 1,000.00\)$/);
    });
    it("rejects salvage above cost", () => {
        expect(error(calculateDepreciation({ cost: "100", salvage: "200", life: "5", method: "straight" }))).toMatch(/Salvage/);
    });
});
