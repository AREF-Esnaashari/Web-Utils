import { describe, expect, it } from "vitest";
import { expenseReportCsv, expenseReportText, formatCents, parseAmount, parseExpenseCsv, summarizeExpenses, type ExpenseItem } from "@/lib/tools/expense-report";
import { expenseReport } from "@/lib/tools/business";

const item = (date: string, description: string, category: string, amount: string, reimbursable = true): ExpenseItem => ({ date, description, category, amount, reimbursable });

describe("Expense Report", () => {
    it("parses amounts to exact cents", () => {
        expect(parseAmount("12")).toBe(1200);
        expect(parseAmount("$1,234.5")).toBe(123450);
        expect(parseAmount(" 0.07 ")).toBe(7);
        expect(() => parseAmount("-5")).toThrow("cannot be negative");
        expect(() => parseAmount("1.234")).toThrow("not a valid amount");
        expect(() => parseAmount("")).toThrow("empty");
    });

    it("totals by category, sorts by date and avoids float drift", () => {
        const summary = summarizeExpenses({
            items: [item("2026-03-04", "Hotel", "Lodging", "240.10"), item("2026-03-02", "Taxi", "Transport", "0.10"), item("2026-03-03", "Taxi", "Transport", "0.20")],
        });
        expect(summary.items.map((entry) => entry.date)).toEqual(["2026-03-02", "2026-03-03", "2026-03-04"]);
        expect(summary.byCategory).toEqual([
            { category: "Lodging", totalCents: 24010, count: 1 },
            { category: "Transport", totalCents: 30, count: 2 },
        ]);
        expect(summary.totalCents).toBe(24040);
        expect([summary.firstDate, summary.lastDate]).toEqual(["2026-03-02", "2026-03-04"]);
    });

    it("separates non-reimbursable items and subtracts the advance", () => {
        const summary = summarizeExpenses({
            items: [item("2026-03-01", "Flight", "Travel", "300"), item("2026-03-01", "Minibar", "Meals", "20", false)],
            advance: "100",
        });
        expect(summary.reimbursableCents).toBe(30000);
        expect(summary.nonReimbursableCents).toBe(2000);
        expect(summary.dueCents).toBe(20000);
        expect(summarizeExpenses({ items: [item("2026-03-01", "Taxi", "Transport", "50")], advance: "80" }).dueCents).toBe(-3000);
    });

    it("skips blank rows but reports invalid ones by row number", () => {
        expect(summarizeExpenses({ items: [item("", "", "Other", ""), item("2026-01-01", "Pens", "Supplies", "3")] }).items).toHaveLength(1);
        expect(() => summarizeExpenses({ items: [item("2026-02-30", "Pens", "Supplies", "3")] })).toThrow("Row 1: enter the date");
        expect(() => summarizeExpenses({ items: [item("2026-01-01", "", "Supplies", "3")] })).toThrow("Row 1: add a description");
        expect(() => summarizeExpenses({ items: [item("2026-01-01", "Pens", "Supplies", "0")] })).toThrow("more than 0");
        expect(() => summarizeExpenses({ items: [] })).toThrow("Add at least one expense");
    });

    it("exports CSV with totals and neutralises formula-like text", () => {
        const summary = summarizeExpenses({ items: [item("2026-03-01", "=HYPERLINK(\"x\")", "Meals", "12.5")], advance: "2.5" });
        const csv = expenseReportCsv(summary, "EUR");
        expect(csv.split("\n")[0]).toBe("Date,Description,Category,Amount (EUR),Reimbursable");
        expect(csv).toContain(`2026-03-01,"'=HYPERLINK(""x"")",Meals,12.50,Yes`);
        expect(csv).toContain(",Total Meals,,12.50,");
        expect(csv).toContain(",Less advance,,-2.50,");
        expect(csv).toContain(",Amount due to employee,,10.00,");
    });

    it("reads expenses from CSV text with or without a header", () => {
        const rows = parseExpenseCsv("Date,Description,Category,Amount,Reimbursable\n2026-01-02,Lunch,Meals,15,no\n");
        expect(rows).toEqual([{ date: "2026-01-02", description: "Lunch", category: "Meals", amount: "15", reimbursable: false }]);
        expect(parseExpenseCsv("2026-01-02,Taxi,Transport,9")).toHaveLength(1);
    });

    it("formats money in the chosen currency", () => {
        expect(formatCents(123456, "USD")).toBe("$1,234.56");
        expect(formatCents(500, "EUR")).toBe("€5.00");
        expect(formatCents(500, "bad")).toBe("$5.00");
    });

    it("gives a text summary through the business wrapper", async () => {
        const text = expenseReportText({ items: "2026-01-02,Lunch,Meals,15\n2026-01-03,Train,Transport,30", advance: "10" });
        expect(text).toBe(["Expenses: 2 (2026-01-02 to 2026-01-03)", "Transport: $30.00", "Meals: $15.00", "Total: $45.00", "Reimbursable: $45.00", "Advance: $10.00", "Due to employee: $35.00"].join("\n"));
        await expect(expenseReport({ items: "" })).rejects.toThrow("Add at least one expense");
    });
});
