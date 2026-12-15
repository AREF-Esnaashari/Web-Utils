"use client";

import { useMemo, useState } from "react";
import { Download, Plus, Printer, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { downloadBytes } from "@/components/offline/download";
import { ToolFrame } from "@/components/tools/_frame";
import { EXPENSE_CATEGORIES, expenseReportCsv, formatCents, summarizeExpenses, type ExpenseItem } from "@/lib/tools/expense-report";

const today = () => new Date().toISOString().slice(0, 10);
const emptyItem = (): ExpenseItem => ({ date: today(), description: "", category: "Travel", amount: "", reimbursable: true });

export function ExpenseReportPage() {
    const [title, setTitle] = useState("");
    const [employee, setEmployee] = useState("");
    const [currency, setCurrency] = useState("USD");
    const [advance, setAdvance] = useState("");
    const [items, setItems] = useState<ExpenseItem[]>(() => [emptyItem()]);

    const update = (index: number, patch: Partial<ExpenseItem>) => setItems((current) => current.map((item, i) => (i === index ? { ...item, ...patch } : item)));

    const outcome = useMemo(() => {
        try {
            return { summary: summarizeExpenses({ items, advance, currency }), error: null };
        } catch (caught) {
            return { summary: null, error: caught instanceof Error ? caught.message : "Check the expenses." };
        }
    }, [items, advance, currency]);

    const code = /^[A-Z]{3}$/.test(currency) ? currency : "USD";
    const money = (cents: number) => formatCents(cents, code);

    const downloadCsv = () => {
        if (!outcome.summary) return;
        const header = [title && `Report: ${title}`, employee && `Employee: ${employee}`].filter(Boolean).join("\n");
        const csv = `${header ? `${header}\n\n` : ""}${expenseReportCsv(outcome.summary, code)}\n`;
        const name = `${(title || "expense-report").trim().replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase() || "expense-report"}.csv`;
        downloadBytes(new TextEncoder().encode(csv), name, "text/csv");
    };

    return (
        <ToolFrame
            name="Expense Report"
            description="List expenses with date, category and amount to get totals by category, the reimbursable amount and what is due after any advance. Export CSV or print. Nothing is uploaded."
        >
            <div className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-4">
                    <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor="expense-title">Report title</Label>
                        <Input id="expense-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="March client visit" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="expense-employee">Employee</Label>
                        <Input id="expense-employee" value={employee} onChange={(event) => setEmployee(event.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="expense-currency">Currency</Label>
                        <Input id="expense-currency" value={currency} maxLength={3} onChange={(event) => setCurrency(event.target.value.toUpperCase())} placeholder="USD" />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-sm">
                        <thead>
                            <tr className="text-left text-muted-foreground">
                                <th className="pb-2 font-medium">Date</th>
                                <th className="pb-2 font-medium">Description</th>
                                <th className="pb-2 font-medium">Category</th>
                                <th className="pb-2 text-right font-medium">Amount</th>
                                <th className="pb-2 text-center font-medium">Reimbursable</th>
                                <th className="pb-2" />
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item, index) => (
                                <tr key={index} className="align-top">
                                    <td className="py-1 pr-2">
                                        <Input type="date" aria-label={`Row ${index + 1} date`} value={item.date} onChange={(event) => update(index, { date: event.target.value })} />
                                    </td>
                                    <td className="py-1 pr-2">
                                        <Input aria-label={`Row ${index + 1} description`} value={item.description} onChange={(event) => update(index, { description: event.target.value })} placeholder="Taxi to airport" />
                                    </td>
                                    <td className="py-1 pr-2">
                                        <select
                                            aria-label={`Row ${index + 1} category`}
                                            className="h-9 w-full rounded-md border bg-background px-2"
                                            value={item.category}
                                            onChange={(event) => update(index, { category: event.target.value })}
                                        >
                                            {EXPENSE_CATEGORIES.map((category) => (
                                                <option key={category}>{category}</option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="py-1 pr-2">
                                        <Input aria-label={`Row ${index + 1} amount`} inputMode="decimal" className="text-right" value={item.amount} onChange={(event) => update(index, { amount: event.target.value })} placeholder="0.00" />
                                    </td>
                                    <td className="py-1 pr-2 text-center">
                                        <input type="checkbox" className="mt-2.5 size-4" aria-label={`Row ${index + 1} reimbursable`} checked={item.reimbursable ?? true} onChange={(event) => update(index, { reimbursable: event.target.checked })} />
                                    </td>
                                    <td className="py-1">
                                        <Button type="button" variant="ghost" size="icon" aria-label={`Remove row ${index + 1}`} disabled={items.length === 1} onClick={() => setItems((current) => current.filter((_, i) => i !== index))}>
                                            <Trash2 className="size-4" />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap items-end gap-3">
                    <Button type="button" variant="outline" onClick={() => setItems((current) => [...current, { ...emptyItem(), date: current[current.length - 1]?.date || today() }])}>
                        <Plus className="size-4" />
                        Add expense
                    </Button>
                    <div className="space-y-2">
                        <Label htmlFor="expense-advance">Cash advance received</Label>
                        <Input id="expense-advance" inputMode="decimal" value={advance} onChange={(event) => setAdvance(event.target.value)} placeholder="0.00" className="w-40" />
                    </div>
                </div>

                {outcome.error ? (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {outcome.error}
                    </p>
                ) : null}

                {outcome.summary ? (
                    <div className="space-y-4 rounded-xl border p-4" data-testid="expense-summary">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <p className="mb-2 text-sm font-semibold">By category</p>
                                {outcome.summary.byCategory.map((entry) => (
                                    <div key={entry.category} className="flex justify-between border-t py-1.5 text-sm first:border-t-0">
                                        <span>
                                            {entry.category} <span className="text-muted-foreground">({entry.count})</span>
                                        </span>
                                        <span className="tabular-nums">{money(entry.totalCents)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="text-sm">
                                <p className="mb-2 font-semibold">
                                    {outcome.summary.items.length} expense{outcome.summary.items.length === 1 ? "" : "s"}, {outcome.summary.firstDate} to {outcome.summary.lastDate}
                                </p>
                                <div className="flex justify-between py-1"><span>Total</span><span className="tabular-nums">{money(outcome.summary.totalCents)}</span></div>
                                <div className="flex justify-between py-1"><span>Not reimbursable</span><span className="tabular-nums">{money(outcome.summary.nonReimbursableCents)}</span></div>
                                <div className="flex justify-between py-1"><span>Reimbursable</span><span className="tabular-nums">{money(outcome.summary.reimbursableCents)}</span></div>
                                {outcome.summary.advanceCents ? (
                                    <div className="flex justify-between py-1"><span>Less advance</span><span className="tabular-nums">−{money(outcome.summary.advanceCents)}</span></div>
                                ) : null}
                                <div className="mt-1 flex justify-between border-t pt-2 text-base font-semibold">
                                    <span>{outcome.summary.dueCents >= 0 ? "Due to employee" : "Owed back by employee"}</span>
                                    <span className="tabular-nums" data-testid="expense-due">{money(Math.abs(outcome.summary.dueCents))}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2 print:hidden">
                            <Button type="button" onClick={downloadCsv}>
                                <Download className="size-4" />
                                Download CSV
                            </Button>
                            <Button type="button" variant="outline" onClick={() => window.print()}>
                                <Printer className="size-4" />
                                Print
                            </Button>
                        </div>
                    </div>
                ) : null}
            </div>
        </ToolFrame>
    );
}
