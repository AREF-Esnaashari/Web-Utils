import { describe, expect, it } from "vitest";
import {
    amortizedPayment,
    calculateEmi,
    calculateMortgage,
    calculateNetWorth,
    calculateNpvIrr,
    calculatePaybackPeriod,
    calculateProfitMargin,
    calculateRevenue,
    calculateRoas,
    calculateRoi,
    calculateRuleOf72,
    calculateSaasMetrics,
    calculateSalary,
    calculateSavingsGoal,
    calculateSimpleInterest,
    calculateSip,
    calculateTip,
    calculateVat,
    irr,
    npv,
    parseAmount,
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

describe("parseAmount", () => {
    it("accepts separators and currency symbols", () => {
        expect(parseAmount("$1,234.50")).toBe(1234.5);
        expect(parseAmount("")).toBeNull();
        expect(parseAmount("abc")).toBeNaN();
    });
});

describe("tip calculator", () => {
    it("splits the tip and total", () => {
        const r = rows(calculateTip({ bill: "100", tip: "15", people: "2" }));
        expect(r.Tip).toBe("15.00");
        expect(r.Total).toBe("115.00");
        expect(r["Total per person"]).toBe("57.50");
    });
    it("rejects bad input", () => {
        expect(error(calculateTip({ bill: "", tip: "15", people: "2" }))).toMatch(/Bill amount/);
        expect(error(calculateTip({ bill: "100", tip: "15", people: "0" }))).toMatch(/at least 1/);
        expect(error(calculateTip({ bill: "100", tip: "15", people: "1.5" }))).toMatch(/whole number/);
    });
});

describe("simple interest", () => {
    it("computes P*R*T/100", () => {
        const r = rows(calculateSimpleInterest({ principal: "10000", rate: "5", years: "3" }));
        expect(r.Interest).toBe("1,500.00");
        expect(r["Total amount"]).toBe("11,500.00");
    });
    it("rejects negative principal", () => {
        expect(calculateSimpleInterest({ principal: "-1", rate: "5", years: "3" }).ok).toBe(false);
    });
});

describe("savings goal", () => {
    it("divides evenly at 0%", () => {
        expect(rows(calculateSavingsGoal({ goal: "1200", current: "0", rate: "0", months: "12" }))["Monthly deposit needed"]).toBe("100.00");
    });
    it("needs less with interest and reports goals already reached", () => {
        const withRate = calculateSavingsGoal({ goal: "1200", current: "0", rate: "6", months: "12" });
        expect(Number(rows(withRate)["Monthly deposit needed"])).toBeLessThan(100);
        const reached = calculateSavingsGoal({ goal: "1000", current: "2000", rate: "0", months: "12" });
        expect(reached.ok && reached.note).toMatch(/already/);
    });
});

describe("salary converter", () => {
    it("converts annual to hourly and monthly", () => {
        const r = rows(calculateSalary({ amount: "52000", period: "annual", hours: "40", days: "5", weeks: "52" }));
        expect(r.Hourly).toBe("25.00");
        expect(r.Monthly).toBe("4,333.33");
        expect(r.Weekly).toBe("1,000.00");
    });
    it("converts hourly to annual", () => {
        expect(rows(calculateSalary({ amount: "25", period: "hourly", hours: "40", days: "5", weeks: "52" })).Annual).toBe("52,000.00");
    });
    it("rejects zero hours", () => {
        expect(calculateSalary({ amount: "25", period: "hourly", hours: "0", days: "5", weeks: "52" }).ok).toBe(false);
    });
});

describe("rule of 72", () => {
    it("estimates doubling time", () => {
        const r = rows(calculateRuleOf72({ rate: "8" }));
        expect(r["Years to double (Rule of 72)"]).toBe("9.00");
        expect(r["Years to double (exact)"]).toBe("9.01");
    });
    it("rejects a zero rate", () => {
        expect(calculateRuleOf72({ rate: "0" }).ok).toBe(false);
    });
});

describe("ROI and ROAS", () => {
    it("computes ROI and annualized ROI", () => {
        const r = rows(calculateRoi({ invested: "1000", returned: "1210", years: "2" }));
        expect(r.ROI).toBe("21.00%");
        expect(r["Annualized ROI"]).toBe("10.00%");
        expect(rows(calculateRoi({ invested: "1000", returned: "500", years: "" })).ROI).toBe("-50.00%");
        expect(calculateRoi({ invested: "0", returned: "5", years: "" }).ok).toBe(false);
    });
    it("computes ROAS and break-even", () => {
        const r = rows(calculateRoas({ spend: "2000", revenue: "8000", margin: "40" }));
        expect(r.ROAS).toBe("4.00x");
        expect(r["Break-even ROAS"]).toBe("2.50x");
        expect(r["Profit after ad spend"]).toBe("1,200.00");
        expect(calculateRoas({ spend: "0", revenue: "1", margin: "" }).ok).toBe(false);
    });
});

describe("profit margin and revenue", () => {
    it("computes margin and markup", () => {
        const r = rows(calculateProfitMargin({ cost: "80", revenue: "100" }));
        expect(r["Profit margin"]).toBe("20.00%");
        expect(r.Markup).toBe("25.00%");
        expect(calculateProfitMargin({ cost: "80", revenue: "0" }).ok).toBe(false);
    });
    it("computes revenue with discount and cost", () => {
        const r = rows(calculateRevenue({ price: "10", units: "100", discount: "10", cost: "5" }));
        expect(r["Net revenue"]).toBe("900.00");
        expect(r["Gross profit"]).toBe("400.00");
        expect(calculateRevenue({ price: "10", units: "100", discount: "150", cost: "" }).ok).toBe(false);
    });
});

describe("payback, NPV and IRR", () => {
    it("computes simple and discounted payback", () => {
        const r = rows(calculatePaybackPeriod({ investment: "50000", inflow: "12500", rate: "" }));
        expect(r["Payback period (years)"]).toBe("4.00");
        expect(rows(calculatePaybackPeriod({ investment: "100", inflow: "5", rate: "10" }))["Discounted payback (years)"]).toBe("Never");
    });
    it("matches known NPV and IRR values", () => {
        expect(npv(0.1, [-100, 110])).toBeCloseTo(0, 9);
        expect(irr([-100, 110])).toBeCloseTo(0.1, 6);
        expect(irr([-1000, 300, 400, 500])).toBeCloseTo(0.0889633947, 6);
        expect(irr([100, 200])).toBeNull();
    });
    it("parses cash flow lists and reports errors", () => {
        const r = rows(calculateNpvIrr({ rate: "10", flows: "-1000, 300\n400\n500" }));
        expect(r.NPV).toBe("-21.04");
        expect(r.IRR).toBe("8.90%");
        expect(error(calculateNpvIrr({ rate: "10", flows: "-1000, abc" }))).toMatch(/abc/);
        expect(error(calculateNpvIrr({ rate: "10", flows: "-1000" }))).toMatch(/at least two/);
    });
});

describe("net worth", () => {
    it("sums labelled lines", () => {
        const r = rows(calculateNetWorth({ assets: "Cash: 1,000\n4000", liabilities: "Loan: 2000" }));
        expect(r["Net worth"]).toBe("3,000.00");
        expect(r["Debt-to-asset ratio"]).toBe("40.00%");
    });
    it("rejects lines without amounts and empty lists", () => {
        expect(error(calculateNetWorth({ assets: "Car", liabilities: "" }))).toMatch(/Car/);
        expect(calculateNetWorth({ assets: "", liabilities: "" }).ok).toBe(false);
    });
});

describe("loans", () => {
    it("computes EMI", () => {
        expect(amortizedPayment(1200, 0, 12)).toBe(100);
        const r = rows(calculateEmi({ principal: "100000", rate: "12", months: "12" }));
        expect(r["Monthly EMI"]).toBe("8,884.88");
        expect(calculateEmi({ principal: "100000", rate: "12", months: "0" }).ok).toBe(false);
    });
    it("computes a mortgage payment", () => {
        const r = rows(calculateMortgage({ price: "250000", down: "50000", rate: "6", years: "30", tax: "2400", insurance: "1200" }));
        expect(r["Loan amount"]).toBe("200,000.00");
        expect(r["Monthly principal & interest"]).toBe("1,199.10");
        expect(r["Monthly payment (with tax & insurance)"]).toBe("1,499.10");
        expect(error(calculateMortgage({ price: "100", down: "100", rate: "6", years: "30", tax: "", insurance: "" }))).toMatch(/Down payment/);
    });
});

describe("SIP", () => {
    it("computes future value of monthly investments", () => {
        expect(rows(calculateSip({ monthly: "1000", rate: "0", years: "1" }))["Future value"]).toBe("12,000.00");
        expect(rows(calculateSip({ monthly: "1000", rate: "12", years: "1" }))["Future value"]).toBe("12,809.33");
        expect(calculateSip({ monthly: "1000", rate: "12", years: "0" }).ok).toBe(false);
    });
});

describe("VAT", () => {
    it("adds and removes tax", () => {
        expect(rows(calculateVat({ mode: "add", amount: "100", rate: "20" }))["Gross amount (incl. tax)"]).toBe("120.00");
        const removed = rows(calculateVat({ mode: "remove", amount: "120", rate: "20" }));
        expect(removed["Net amount (excl. tax)"]).toBe("100.00");
        expect(removed.Tax).toBe("20.00");
        expect(calculateVat({ mode: "add", amount: "100", rate: "101" }).ok).toBe(false);
    });
});

describe("SaaS metrics", () => {
    it("computes unit economics", () => {
        const r = rows(calculateSaasMetrics({ mrr: "50000", customers: "500", churned: "10", cac: "400", margin: "80" }));
        expect(r.ARR).toBe("600,000.00");
        expect(r["ARPU (monthly)"]).toBe("100.00");
        expect(r["Monthly churn rate"]).toBe("2.00%");
        expect(r.LTV).toBe("4,000.00");
        expect(r["LTV : CAC"]).toBe("10.00 : 1");
        expect(r["CAC payback"]).toBe("5.0 months");
    });
    it("handles zero churn and rejects impossible churn", () => {
        expect(rows(calculateSaasMetrics({ mrr: "100", customers: "1", churned: "0", cac: "", margin: "80" })).LTV).toBe("No churn");
        expect(calculateSaasMetrics({ mrr: "100", customers: "5", churned: "6", cac: "", margin: "80" }).ok).toBe(false);
    });
});
