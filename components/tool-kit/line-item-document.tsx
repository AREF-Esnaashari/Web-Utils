"use client";

import { useMemo, useState } from "react";
import { Copy, Download, FileSpreadsheet, Plus, Printer, Trash2, Upload } from "lucide-react";
import { ToolFrame } from "@/components/tool-kit/frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    DOCUMENT_KINDS,
    documentCsv,
    documentFileName,
    documentHtml,
    documentText,
    parseTimesheet,
    totalRows,
    tryBuildDocument,
    type DocumentKind,
    type LineItemInput,
} from "@/lib/business-document";
import { downloadBytes } from "@/lib/download";

const today = () => new Date().toISOString().slice(0, 10);
const blankLine = (): LineItemInput => ({ description: "", quantity: "1", unitPrice: "", sku: "", shipped: "", date: "" });

function printHtml(html: string) {
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.style.position = "fixed";
    frame.style.width = "0";
    frame.style.height = "0";
    frame.style.border = "0";
    frame.onload = () => {
        const win = frame.contentWindow;
        if (!win) return;
        win.focus();
        win.print();
        setTimeout(() => frame.remove(), 1000);
    };
    frame.srcdoc = html;
    document.body.appendChild(frame);
}

export function LineItemDocumentTool({ kind, name, description }: { kind: DocumentKind; name: string; description: string }) {
    const config = DOCUMENT_KINDS[kind];
    const id = (field: string) => `${config.filePrefix}-${field}`;
    const [number, setNumber] = useState(config.defaultNumber);
    const [issueDate, setIssueDate] = useState(today);
    const [secondDate, setSecondDate] = useState("");
    const [currency, setCurrency] = useState("USD");
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [shipTo, setShipTo] = useState("");
    const [reference, setReference] = useState("");
    const [reason, setReason] = useState("");
    const [notes, setNotes] = useState("");
    const [defaultRate, setDefaultRate] = useState("");
    const [discount, setDiscount] = useState("");
    const [tax, setTax] = useState("");
    const [taxLabel, setTaxLabel] = useState("Tax");
    const [shipping, setShipping] = useState("");
    const [paid, setPaid] = useState("");
    const [method, setMethod] = useState("");
    const [items, setItems] = useState<LineItemInput[]>(() => [{ ...blankLine(), quantity: config.lineDates ? "" : "1" }]);
    const [pasted, setPasted] = useState("");
    const [importError, setImportError] = useState("");
    const [status, setStatus] = useState("");

    const update = (index: number, patch: Partial<LineItemInput>) => setItems((current) => current.map((item, i) => (i === index ? { ...item, ...patch } : item)));

    const result = useMemo(
        () =>
            tryBuildDocument({
                kind, number, issueDate, secondDate, currency, from, to, shipTo, reference, reason, notes, items,
                defaultRate, discountPercent: discount, taxPercent: tax, taxLabel, shippingCharge: shipping, amountPaid: paid, paymentMethod: method,
            }),
        [kind, number, issueDate, secondDate, currency, from, to, shipTo, reference, reason, notes, items, defaultRate, discount, tax, taxLabel, shipping, paid, method],
    );
    const html = result.ok ? documentHtml(result.doc) : "";

    const importTimesheet = () => {
        try {
            const rows = parseTimesheet(pasted);
            setItems(rows.map((row) => ({ ...blankLine(), ...row })));
            setImportError("");
            setStatus(`Imported ${rows.length} timesheet row${rows.length === 1 ? "" : "s"}.`);
        } catch (caught) {
            setImportError(caught instanceof Error ? caught.message : "Could not read the timesheet.");
        }
    };

    const download = (content: string, extension: string, mime: string) => {
        if (!result.ok) return;
        downloadBytes(new TextEncoder().encode(content), documentFileName(result.doc, extension), mime);
        setStatus(`Downloaded ${documentFileName(result.doc, extension)}.`);
    };

    const copyText = async () => {
        if (!result.ok) return;
        try {
            await navigator.clipboard.writeText(documentText(result.doc));
            setStatus("Copied as plain text.");
        } catch {
            setStatus("Copy failed. Your browser blocked clipboard access; use Download instead.");
        }
    };

    const textField = (field: string, label: string, value: string, set: (v: string) => void, extra: React.ComponentProps<typeof Input> = {}) => (
        <div className="space-y-2">
            <Label htmlFor={id(field)}>{label}</Label>
            <Input id={id(field)} value={value} onChange={(event) => set(event.target.value)} {...extra} />
        </div>
    );
    const areaField = (field: string, label: string, value: string, set: (v: string) => void, placeholder = "") => (
        <div className="space-y-2">
            <Label htmlFor={id(field)}>{label}</Label>
            <Textarea id={id(field)} rows={3} value={value} placeholder={placeholder} onChange={(event) => set(event.target.value)} />
        </div>
    );

    const lineCols = [
        config.lineDates && "date",
        config.shipping && "sku",
        "description",
        "quantity",
        config.shipping && "shipped",
        config.priced && "price",
    ].filter(Boolean) as string[];

    return (
        <ToolFrame name={name} description={description}>
            <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {textField("number", config.numberLabel, number, setNumber)}
                    {textField("issue-date", config.issueDateLabel, issueDate, setIssueDate, { type: "date" })}
                    {config.secondDateLabel ? textField("second-date", config.secondDateLabel, secondDate, setSecondDate, { type: "date" }) : null}
                    {config.priced ? textField("currency", "Currency", currency, (v) => setCurrency(v.toUpperCase()), { maxLength: 3, placeholder: "USD" }) : null}
                    {config.referenceLabel
                        ? textField("reference", `${config.referenceLabel}${config.referenceRequired ? " (required)" : ""}`, reference, setReference, { required: config.referenceRequired })
                        : null}
                </div>

                <div className={`grid gap-4 ${config.shipToLabel ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                    {areaField("from", config.fromLabel, from, setFrom, "Business name\nAddress\nEmail or phone")}
                    {areaField("to", config.toLabel, to, setTo, "Customer name\nAddress")}
                    {config.shipToLabel ? areaField("ship-to", `${config.shipToLabel} (optional)`, shipTo, setShipTo, "Delivery address") : null}
                </div>

                {config.lineDates ? (
                    <div className="space-y-2 rounded-lg border p-3">
                        <Label htmlFor={id("paste")}>Paste timesheet (CSV or tab separated: date, task, hours, optional rate)</Label>
                        <Textarea
                            id={id("paste")}
                            rows={4}
                            className="font-mono text-xs"
                            value={pasted}
                            onChange={(event) => setPasted(event.target.value)}
                            placeholder={"date,task,hours,rate\n2026-12-01,Design review,2.5,80\n2026-12-02,Development,1:45,"}
                        />
                        <div className="flex flex-wrap items-end gap-3">
                            <Button type="button" variant="outline" onClick={importTimesheet}>
                                <Upload className="size-4" />
                                Import rows
                            </Button>
                            <div className="space-y-2">
                                <Label htmlFor={id("rate")}>Default hourly rate</Label>
                                <Input id={id("rate")} className="w-36" inputMode="decimal" value={defaultRate} onChange={(event) => setDefaultRate(event.target.value)} placeholder="75.00" />
                            </div>
                        </div>
                        {importError ? <p role="alert" className="text-sm text-destructive">{importError}</p> : null}
                        <p className="text-xs text-muted-foreground">Hours accept decimals (1.5) or clock time (1:30). Rows with a blank rate use the default rate.</p>
                    </div>
                ) : null}

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[560px] text-sm">
                        <thead>
                            <tr className="text-left text-muted-foreground">
                                {config.lineDates ? <th className="pb-2 font-medium">Date</th> : null}
                                {config.shipping ? <th className="pb-2 font-medium">SKU</th> : null}
                                <th className="pb-2 font-medium">{config.descriptionLabel}</th>
                                <th className="pb-2 text-right font-medium">{config.quantityLabel}</th>
                                {config.shipping ? <th className="pb-2 text-right font-medium">Shipped</th> : null}
                                {config.priced ? <th className="pb-2 text-right font-medium">{config.priceLabel}</th> : null}
                                <th className="pb-2" />
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item, index) => (
                                <tr key={index} className="align-top">
                                    {lineCols.map((col) => (
                                        <td key={col} className={`py-1 pr-2 ${col === "description" ? "" : col === "date" ? "w-40" : "w-28"}`}>
                                            {col === "date" ? (
                                                <Input type="date" aria-label={`Row ${index + 1} date`} value={item.date ?? ""} onChange={(event) => update(index, { date: event.target.value })} />
                                            ) : col === "sku" ? (
                                                <Input aria-label={`Row ${index + 1} SKU`} value={item.sku ?? ""} onChange={(event) => update(index, { sku: event.target.value })} />
                                            ) : col === "description" ? (
                                                <Input aria-label={`Row ${index + 1} ${config.descriptionLabel.toLowerCase()}`} value={item.description} onChange={(event) => update(index, { description: event.target.value })} />
                                            ) : col === "quantity" ? (
                                                <Input aria-label={`Row ${index + 1} ${config.quantityLabel.toLowerCase()}`} inputMode="decimal" className="text-right" value={item.quantity} onChange={(event) => update(index, { quantity: event.target.value })} placeholder={config.lineDates ? "1.5" : "1"} />
                                            ) : col === "shipped" ? (
                                                <Input aria-label={`Row ${index + 1} shipped`} inputMode="numeric" className="text-right" value={item.shipped ?? ""} onChange={(event) => update(index, { shipped: event.target.value })} placeholder={item.quantity || "all"} />
                                            ) : (
                                                <Input aria-label={`Row ${index + 1} ${config.priceLabel.toLowerCase()}`} inputMode="decimal" className="text-right" value={item.unitPrice ?? ""} onChange={(event) => update(index, { unitPrice: event.target.value })} placeholder={config.lineDates && defaultRate ? defaultRate : "0.00"} />
                                            )}
                                        </td>
                                    ))}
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
                <Button type="button" variant="outline" onClick={() => setItems((current) => [...current, { ...blankLine(), quantity: config.lineDates ? "" : "1", date: current[current.length - 1]?.date ?? "" }])}>
                    <Plus className="size-4" />
                    Add line
                </Button>

                {config.priced ? (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {config.allowDiscount ? textField("discount", "Discount (%)", discount, setDiscount, { inputMode: "decimal", placeholder: "0" }) : null}
                        {textField("tax-label", "Tax name", taxLabel, setTaxLabel, { placeholder: "Tax, VAT, GST" })}
                        {textField("tax", "Tax rate (%)", tax, setTax, { inputMode: "decimal", placeholder: "0" })}
                        {config.allowShippingCharge ? textField("shipping", "Shipping charge", shipping, setShipping, { inputMode: "decimal", placeholder: "0.00" }) : null}
                        {config.payment ? textField("paid", "Amount paid", paid, setPaid, { inputMode: "decimal", placeholder: "Full total" }) : null}
                        {config.payment ? textField("method", "Payment method", method, setMethod, { placeholder: "Cash, card, bank transfer" }) : null}
                    </div>
                ) : null}

                <div className={`grid gap-4 ${config.reasonLabel ? "sm:grid-cols-2" : ""}`}>
                    {config.reasonLabel ? areaField("reason", `${config.reasonLabel} (required)`, reason, setReason, "Returned goods, overcharge, cancelled service...") : null}
                    {areaField("notes", "Notes (optional)", notes, setNotes, "Payment terms, bank details, thank-you note")}
                </div>

                <div aria-live="polite" className="space-y-4">
                    {!result.ok ? (
                        <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{result.error}</p>
                    ) : (
                        <>
                            <dl className="ml-auto max-w-sm space-y-1 rounded-lg border p-4 text-sm">
                                {totalRows(result.doc).map((row) => (
                                    <div key={row.label} className={`flex justify-between gap-4 ${row.strong ? "border-t pt-2 text-base font-semibold" : ""}`}>
                                        <dt>{row.label}</dt>
                                        <dd className="tabular-nums">{row.value}</dd>
                                    </div>
                                ))}
                            </dl>
                            <div className="flex flex-wrap gap-2">
                                <Button type="button" onClick={() => printHtml(html)}>
                                    <Printer className="size-4" />
                                    Print / Save as PDF
                                </Button>
                                <Button type="button" variant="outline" onClick={() => download(html, "html", "text/html")}>
                                    <Download className="size-4" />
                                    Download HTML
                                </Button>
                                <Button type="button" variant="outline" onClick={() => download(documentCsv(result.doc), "csv", "text/csv")}>
                                    <FileSpreadsheet className="size-4" />
                                    Download CSV
                                </Button>
                                <Button type="button" variant="outline" onClick={copyText}>
                                    <Copy className="size-4" />
                                    Copy text
                                </Button>
                            </div>
                            <iframe title={`${config.title} preview`} sandbox="" srcDoc={html} className="h-[640px] w-full rounded-lg border bg-white" />
                        </>
                    )}
                    {status ? <p className="text-sm text-muted-foreground">{status}</p> : null}
                </div>
            </div>
        </ToolFrame>
    );
}
