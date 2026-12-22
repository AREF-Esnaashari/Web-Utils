import { describe, expect, it } from "vitest";
import {
    buildDocument,
    documentCsv,
    documentFileName,
    documentHtml,
    documentText,
    parseHours,
    parseQuantity,
    parseTimesheet,
    totalRows,
    tryBuildDocument,
    type DocumentInput,
} from "@/lib/business-document";

const base = (patch: Partial<DocumentInput> = {}): DocumentInput => ({
    kind: "bill",
    number: "BILL-7",
    issueDate: "2026-12-01",
    from: "Acme Ltd\n1 Main St",
    to: "Jane Doe",
    currency: "USD",
    items: [
        { description: "Widget", quantity: "2", unitPrice: "10.00" },
        { description: "Gadget", quantity: "1.5", unitPrice: "3.33" },
    ],
    ...patch,
});

const rows = (input: DocumentInput) => Object.fromEntries(totalRows(buildDocument(input)).map((row) => [row.label, row.value]));
const error = (input: DocumentInput) => {
    const result = tryBuildDocument(input);
    if (result.ok) throw new Error("expected an error");
    return result.error;
};

describe("quantities and hours", () => {
    it("parses decimals, clock hours and rejects bad values", () => {
        expect(parseQuantity("1.5", "Qty")).toBe(1500);
        expect(parseQuantity("1,000", "Qty")).toBe(1_000_000);
        expect(() => parseQuantity("1.2345", "Qty")).toThrow(/up to 3 decimals/);
        expect(() => parseQuantity("-1", "Qty")).toThrow(/negative/);
        expect(() => parseQuantity("2.5", "Qty", { integer: true })).toThrow(/whole number/);
        expect(() => parseQuantity("", "Qty")).toThrow(/empty/);
        expect(parseHours("1:30", "Hours")).toBe(1500);
        expect(parseHours("0:20", "Hours")).toBe(333);
        expect(() => parseHours("1:75", "Hours")).toThrow();
    });
});

describe("simple bill", () => {
    it("totals lines with discount and tax in cents", () => {
        const doc = buildDocument(base({ discountPercent: "10", taxPercent: "8.25" }));
        expect(doc.lines[1].totalCents).toBe(500); // 1.5 * 3.33 = 4.995 -> 5.00
        expect(doc.subtotalCents).toBe(2500);
        expect(doc.discountCents).toBe(250);
        expect(doc.taxCents).toBe(186); // 8.25% of 22.50 = 1.856
        expect(doc.totalCents).toBe(2436);
        const r = rows(base({ discountPercent: "10", taxPercent: "8.25" }));
        expect(r["Amount due"]).toBe("$24.36");
        expect(r["Discount (10%)"]).toBe("−$2.50");
    });
    it("ignores blank rows and validates fields", () => {
        expect(buildDocument(base({ items: [{ description: "", quantity: "", unitPrice: "" }, { description: "A", quantity: "1", unitPrice: "5" }] })).lines).toHaveLength(1);
        expect(error(base({ items: [{ description: "", quantity: "", unitPrice: "" }] }))).toMatch(/at least one line/);
        expect(error(base({ items: [{ description: "A", quantity: "1", unitPrice: "" }] }))).toMatch(/Row 1 price is empty/);
        expect(error(base({ items: [{ description: "A", quantity: "0", unitPrice: "1" }] }))).toMatch(/more than 0/);
        expect(error(base({ items: [{ description: "", quantity: "1", unitPrice: "1" }] }))).toMatch(/item is empty/);
        expect(error(base({ from: " " }))).toMatch(/From/);
        expect(error(base({ to: "" }))).toMatch(/Bill to/);
        expect(error(base({ number: "" }))).toMatch(/Bill number/);
        expect(error(base({ issueDate: "2026-02-30" }))).toMatch(/not a valid date/);
        expect(error(base({ secondDate: "2026-11-01" }))).toMatch(/Due date cannot be before/);
        expect(error(base({ currency: "US" }))).toMatch(/3-letter/);
        expect(error(base({ taxPercent: "120" }))).toMatch(/more than 100/);
        expect(error(base({ discountPercent: "abc" }))).toMatch(/Discount must be a number/);
    });
    it("accepts a zero price and a 100% discount", () => {
        expect(buildDocument(base({ items: [{ description: "Free", quantity: "1", unitPrice: "0" }] })).totalCents).toBe(0);
        expect(buildDocument(base({ discountPercent: "100", taxPercent: "10" })).totalCents).toBe(0);
    });
});

describe("receipt", () => {
    it("records payment, change and balance", () => {
        const input = base({ kind: "receipt", items: [{ description: "Coffee", quantity: "2", unitPrice: "3.50" }], paymentMethod: "Cash" });
        expect(rows(input)["Balance due"]).toBe("$0.00");
        expect(rows({ ...input, amountPaid: "10" })["Change given"]).toBe("$3.00");
        expect(rows({ ...input, amountPaid: "5" })["Balance due"]).toBe("$2.00");
        expect(rows(input)["Paid (Cash)"]).toBe("$7.00");
    });
});

describe("quote, purchase order and proforma", () => {
    it("adds shipping and requires valid-until after the quote date", () => {
        const doc = buildDocument(base({ kind: "quote", shippingCharge: "5", secondDate: "2026-12-31" }));
        expect(doc.totalCents).toBe(3000);
        expect(documentHtml(doc)).toContain("Accepted by");
        expect(error(base({ kind: "quote", secondDate: "2026-01-01" }))).toMatch(/Valid until cannot be before/);
    });
    it("shows ship-to on a purchase order and the proforma notice", () => {
        const po = documentHtml(buildDocument(base({ kind: "purchase-order", shipTo: "Warehouse 9" })));
        expect(po).toContain("Ship to");
        expect(po).toContain("Warehouse 9");
        expect(po).toContain("PO total");
        expect(documentHtml(buildDocument(base({ kind: "proforma" })))).toContain("not a tax invoice");
    });
});

describe("packing slip", () => {
    const slip = (items: DocumentInput["items"]) => base({ kind: "packing-slip", currency: "", items });
    it("tracks shipped and backordered quantities with no prices", () => {
        const doc = buildDocument(slip([{ description: "Mug", sku: "MUG-1", quantity: "5", shipped: "3" }, { description: "Lid", quantity: "2" }]));
        expect(doc.shippedMilli).toBe(5000);
        const r = rows(slip([{ description: "Mug", sku: "MUG-1", quantity: "5", shipped: "3" }, { description: "Lid", quantity: "2" }]));
        expect(r["Total ordered"]).toBe("7");
        expect(r["Total shipped"]).toBe("5");
        expect(r.Backordered).toBe("2");
        const html = documentHtml(doc);
        expect(html).toContain("MUG-1");
        expect(html).not.toContain("$");
        expect(error(slip([{ description: "Mug", quantity: "1", shipped: "2" }]))).toMatch(/cannot be more than ordered/);
        expect(error(slip([{ description: "Mug", quantity: "1.5" }]))).toMatch(/whole number/);
    });
});

describe("credit note", () => {
    const credit = (patch: Partial<DocumentInput> = {}) => base({ kind: "credit-note", reference: "INV-42", reason: "Damaged item", ...patch });
    it("references the original invoice and requires a reason", () => {
        const doc = buildDocument(credit({ taxPercent: "10" }));
        expect(rows(credit({ taxPercent: "10" }))["Total credit"]).toBe("$27.50");
        expect(documentHtml(doc)).toContain("reduces the amount owed on invoice INV-42");
        expect(error(credit({ reference: "" }))).toMatch(/Original invoice number is required/);
        expect(error(credit({ reason: " " }))).toMatch(/Reason for credit is required/);
    });
});

describe("timesheet to invoice", () => {
    it("parses pasted rows and applies the default rate", () => {
        const items = parseTimesheet("date,task,hours,rate\n2026-12-01,Design,2.5,80\n2026-12-02,\"Build, test\",1:45,");
        expect(items).toHaveLength(2);
        expect(items[1].description).toBe("Build, test");
        const input = base({ kind: "timesheet-invoice", items, defaultRate: "60" });
        const doc = buildDocument(input);
        expect(doc.lines[1].unitCents).toBe(6000);
        expect(doc.totalCents).toBe(20000 + 10500);
        expect(rows(input)["Total hours"]).toBe("4.25");
        expect(error(base({ kind: "timesheet-invoice", items }))).toMatch(/Row 2 rate is empty/);
        expect(error(base({ kind: "timesheet-invoice", items: [{ date: "2026-13-01", description: "X", quantity: "1", unitPrice: "1" }] }))).toMatch(/date is not valid/);
    });
    it("reads tab-separated rows without a header and rejects short rows", () => {
        expect(parseTimesheet("2026-12-01\tCall\t1")).toHaveLength(1);
        expect(() => parseTimesheet("")).toThrow(/Paste timesheet/);
        expect(() => parseTimesheet("a,b")).toThrow(/at least 3 columns/);
        expect(() => parseTimesheet("date,task,hours")).toThrow(/No timesheet rows/);
    });
});

describe("output", () => {
    it("escapes HTML, guards CSV formulas and names files", () => {
        const doc = buildDocument(base({ to: "<script>x</script>", items: [{ description: "=SUM(A1)", quantity: "1", unitPrice: "1" }] }));
        const html = documentHtml(doc);
        expect(html).not.toContain("<script>");
        expect(html).toContain("&lt;script&gt;");
        expect(documentCsv(doc)).toContain("'=SUM(A1)");
        expect(documentText(doc)).toContain("BILL BILL-7");
        expect(documentFileName(doc, "html")).toBe("bill-bill-7.html");
    });
});
