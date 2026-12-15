/**
 * DOM-free logic for the Expense Report tool: validate line items, total
 * them by category, work out what is reimbursable and due, and export CSV.
 */

import { parseCsv, stringifyCsv } from "@/lib/csv";

export const EXPENSE_CATEGORIES = ["Travel", "Lodging", "Meals", "Transport", "Supplies", "Software", "Phone & internet", "Training", "Other"] as const;

export interface ExpenseItem {
    date: string;
    description: string;
    category: string;
    amount: string;
    /** Defaults to true. */
    reimbursable?: boolean;
}

export interface ExpenseReportInput {
    items: ExpenseItem[];
    /** Amount already paid to the employee (cash advance). */
    advance?: string;
    currency?: string;
}

export interface CleanExpense {
    date: string;
    description: string;
    category: string;
    amountCents: number;
    reimbursable: boolean;
}

export interface ExpenseSummary {
    items: CleanExpense[];
    byCategory: { category: string; totalCents: number; count: number }[];
    totalCents: number;
    reimbursableCents: number;
    nonReimbursableCents: number;
    advanceCents: number;
    /** Positive: owed to the employee. Negative: employee owes it back. */
    dueCents: number;
    firstDate: string | null;
    lastDate: string | null;
}

export class ExpenseError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "ExpenseError";
    }
}

/** "1,234.50" / "$12" / "12.5" -> cents. Rejects negatives and more than 2 decimals. */
export function parseAmount(raw: string, label = "Amount"): number {
    const text = raw.trim().replace(/[\s,]/g, "").replace(/^[$€£₹¥]/, "");
    if (!text) throw new ExpenseError(`${label} is empty.`);
    if (!/^\d+(\.\d{1,2})?$/.test(text)) {
        if (/^-/.test(text)) throw new ExpenseError(`${label} cannot be negative.`);
        throw new ExpenseError(`${label} "${raw.trim()}" is not a valid amount (use e.g. 12.50).`);
    }
    const [whole, fraction = ""] = text.split(".");
    const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
    if (!Number.isSafeInteger(cents)) throw new ExpenseError(`${label} is too large.`);
    return cents;
}

function validDate(text: string): boolean {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
    if (!match) return false;
    const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
    return date.getUTCFullYear() === Number(match[1]) && date.getUTCMonth() === Number(match[2]) - 1 && date.getUTCDate() === Number(match[3]);
}

export function summarizeExpenses(input: ExpenseReportInput): ExpenseSummary {
    const items: CleanExpense[] = [];
    input.items.forEach((item, index) => {
        const row = index + 1;
        const blank = !item.date.trim() && !item.description.trim() && !item.amount.trim();
        if (blank) return;
        const date = item.date.trim();
        if (!validDate(date)) throw new ExpenseError(`Row ${row}: enter the date as YYYY-MM-DD.`);
        const description = item.description.trim();
        if (!description) throw new ExpenseError(`Row ${row}: add a description.`);
        const amountCents = parseAmount(item.amount, `Row ${row}: amount`);
        if (amountCents === 0) throw new ExpenseError(`Row ${row}: amount must be more than 0.`);
        items.push({ date, description, category: item.category.trim() || "Other", amountCents, reimbursable: item.reimbursable ?? true });
    });
    if (!items.length) throw new ExpenseError("Add at least one expense with a date, description and amount.");

    items.sort((a, b) => a.date.localeCompare(b.date));
    const categories = new Map<string, { totalCents: number; count: number }>();
    for (const item of items) {
        const entry = categories.get(item.category) ?? { totalCents: 0, count: 0 };
        entry.totalCents += item.amountCents;
        entry.count += 1;
        categories.set(item.category, entry);
    }
    const totalCents = items.reduce((sum, item) => sum + item.amountCents, 0);
    const reimbursableCents = items.filter((item) => item.reimbursable).reduce((sum, item) => sum + item.amountCents, 0);
    const advanceCents = input.advance?.trim() ? parseAmount(input.advance, "Advance") : 0;
    return {
        items,
        byCategory: [...categories].map(([category, value]) => ({ category, ...value })).sort((a, b) => b.totalCents - a.totalCents || a.category.localeCompare(b.category)),
        totalCents,
        reimbursableCents,
        nonReimbursableCents: totalCents - reimbursableCents,
        advanceCents,
        dueCents: reimbursableCents - advanceCents,
        firstDate: items[0].date,
        lastDate: items[items.length - 1].date,
    };
}

export function formatCents(cents: number, currency = "USD"): string {
    const code = /^[A-Z]{3}$/.test(currency) ? currency : "USD";
    return new Intl.NumberFormat("en-US", { style: "currency", currency: code }).format(cents / 100);
}

const plain = (cents: number) => (cents / 100).toFixed(2);

/** Stops spreadsheet apps from running text cells as formulas. */
const safeText = (value: string) => (/^[=+\-@\t\r]/.test(value) ? `'${value}` : value);

export function expenseReportCsv(summary: ExpenseSummary, currency = "USD"): string {
    const rows: string[][] = [["Date", "Description", "Category", `Amount (${currency})`, "Reimbursable"]];
    for (const item of summary.items) rows.push([item.date, safeText(item.description), safeText(item.category), plain(item.amountCents), item.reimbursable ? "Yes" : "No"]);
    rows.push([]);
    for (const entry of summary.byCategory) rows.push(["", safeText(`Total ${entry.category}`), "", plain(entry.totalCents), ""]);
    rows.push(["", "Total", "", plain(summary.totalCents), ""]);
    rows.push(["", "Reimbursable", "", plain(summary.reimbursableCents), ""]);
    if (summary.advanceCents) rows.push(["", "Less advance", "", plain(-summary.advanceCents), ""]);
    rows.push(["", summary.dueCents >= 0 ? "Amount due to employee" : "Amount owed back", "", plain(Math.abs(summary.dueCents)), ""]);
    return stringifyCsv(rows);
}

/** Reads items from CSV text (Date, Description, Category, Amount[, Reimbursable]). A header row is optional. */
export function parseExpenseCsv(text: string): ExpenseItem[] {
    const rows = parseCsv(text.trim()).filter((row) => row.some((cell) => cell.trim()));
    if (rows.length && /date/i.test(rows[0][0] ?? "") && /amount/i.test(rows[0].join(","))) rows.shift();
    return rows.map((row) => ({
        date: row[0] ?? "",
        description: row[1] ?? "",
        category: row[2] ?? "",
        amount: row[3] ?? "",
        reimbursable: !/^(no|n|false|0)$/i.test((row[4] ?? "").trim()),
    }));
}

/** Text summary for the catalog/MCP: fields.items is CSV, fields.advance and fields.currency are optional. */
export function expenseReportText(fields: Record<string, string | undefined>): string {
    const currency = (fields.currency || "USD").trim().toUpperCase();
    const summary = summarizeExpenses({ items: parseExpenseCsv(fields.items ?? ""), advance: fields.advance, currency });
    const lines = [
        `Expenses: ${summary.items.length} (${summary.firstDate} to ${summary.lastDate})`,
        ...summary.byCategory.map((entry) => `${entry.category}: ${formatCents(entry.totalCents, currency)}`),
        `Total: ${formatCents(summary.totalCents, currency)}`,
        `Reimbursable: ${formatCents(summary.reimbursableCents, currency)}`,
    ];
    if (summary.advanceCents) lines.push(`Advance: ${formatCents(summary.advanceCents, currency)}`);
    lines.push(`${summary.dueCents >= 0 ? "Due to employee" : "Owed back"}: ${formatCents(Math.abs(summary.dueCents), currency)}`);
    return lines.join("\n");
}
