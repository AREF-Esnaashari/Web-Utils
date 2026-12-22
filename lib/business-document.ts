/**
 * DOM-free logic for line-item business documents (bills, receipts, quotes,
 * purchase orders, proforma invoices, packing slips, credit notes and
 * timesheet invoices): per-type field config, validation, totals in integer
 * cents, and printable HTML / CSV / plain-text output.
 */

import { stringifyCsv, parseCsv } from "@/lib/csv";
import { formatCents, parseAmount } from "@/lib/tools/expense-report";

export type DocumentKind =
    | "invoice"
    | "bill"
    | "receipt"
    | "quote"
    | "purchase-order"
    | "proforma"
    | "packing-slip"
    | "credit-note"
    | "timesheet-invoice";

export interface DocumentKindConfig {
    title: string;
    filePrefix: string;
    numberLabel: string;
    defaultNumber: string;
    issueDateLabel: string;
    /** Second date (due, valid until, delivery...). Omitted when the document has none. */
    secondDateLabel?: string;
    /** When true the second date may not be before the issue date. */
    secondDateAfterIssue?: boolean;
    fromLabel: string;
    toLabel: string;
    shipToLabel?: string;
    referenceLabel?: string;
    referenceRequired?: boolean;
    /** False for packing slips: quantities only, no prices or money totals. */
    priced: boolean;
    descriptionLabel: string;
    quantityLabel: string;
    priceLabel: string;
    /** Line items carry a date column (timesheets). */
    lineDates?: boolean;
    /** Line items carry SKU and shipped quantity columns (packing slips). */
    shipping?: boolean;
    allowDiscount: boolean;
    allowShippingCharge: boolean;
    /** Receipts record what was paid and how. */
    payment?: boolean;
    /** Free text reason field (credit notes). */
    reasonLabel?: string;
    totalLabel: string;
    footer?: string;
    signatureLines?: string[];
}

export const DOCUMENT_KINDS: Record<DocumentKind, DocumentKindConfig> = {
    invoice: {
        title: "Invoice",
        filePrefix: "invoice",
        numberLabel: "Invoice number",
        defaultNumber: "INV-001",
        issueDateLabel: "Invoice date",
        secondDateLabel: "Due date",
        secondDateAfterIssue: true,
        fromLabel: "From",
        toLabel: "Bill to",
        priced: true,
        descriptionLabel: "Item",
        quantityLabel: "Qty",
        priceLabel: "Price",
        allowDiscount: true,
        allowShippingCharge: false,
        totalLabel: "Amount due",
    },
    bill: {
        title: "Bill",
        filePrefix: "bill",
        numberLabel: "Bill number",
        defaultNumber: "BILL-001",
        issueDateLabel: "Bill date",
        secondDateLabel: "Due date",
        secondDateAfterIssue: true,
        fromLabel: "From",
        toLabel: "Bill to",
        priced: true,
        descriptionLabel: "Item",
        quantityLabel: "Qty",
        priceLabel: "Price",
        allowDiscount: true,
        allowShippingCharge: false,
        totalLabel: "Amount due",
    },
    receipt: {
        title: "Receipt",
        filePrefix: "receipt",
        numberLabel: "Receipt number",
        defaultNumber: "RCPT-001",
        issueDateLabel: "Payment date",
        fromLabel: "Received by",
        toLabel: "Received from",
        referenceLabel: "Invoice / order reference",
        priced: true,
        descriptionLabel: "Item",
        quantityLabel: "Qty",
        priceLabel: "Price",
        allowDiscount: true,
        allowShippingCharge: true,
        payment: true,
        totalLabel: "Total",
        footer: "Thank you for your payment.",
    },
    quote: {
        title: "Quote",
        filePrefix: "quote",
        numberLabel: "Quote number",
        defaultNumber: "Q-001",
        issueDateLabel: "Quote date",
        secondDateLabel: "Valid until",
        secondDateAfterIssue: true,
        fromLabel: "From",
        toLabel: "Prepared for",
        priced: true,
        descriptionLabel: "Description",
        quantityLabel: "Qty",
        priceLabel: "Unit price",
        allowDiscount: true,
        allowShippingCharge: true,
        totalLabel: "Quote total",
        footer: "This quote is an estimate and is not a demand for payment. Prices are valid until the date shown.",
        signatureLines: ["Accepted by (name and signature)", "Date"],
    },
    "purchase-order": {
        title: "Purchase Order",
        filePrefix: "purchase-order",
        numberLabel: "PO number",
        defaultNumber: "PO-001",
        issueDateLabel: "Order date",
        secondDateLabel: "Delivery date",
        secondDateAfterIssue: true,
        fromLabel: "Buyer",
        toLabel: "Vendor",
        shipToLabel: "Ship to",
        referenceLabel: "Vendor quote reference",
        priced: true,
        descriptionLabel: "Item",
        quantityLabel: "Qty",
        priceLabel: "Unit price",
        allowDiscount: true,
        allowShippingCharge: true,
        totalLabel: "PO total",
        footer: "Please quote the PO number on all invoices, delivery notes and correspondence.",
        signatureLines: ["Authorized by"],
    },
    proforma: {
        title: "Proforma Invoice",
        filePrefix: "proforma-invoice",
        numberLabel: "Proforma number",
        defaultNumber: "PF-001",
        issueDateLabel: "Issue date",
        secondDateLabel: "Valid until",
        secondDateAfterIssue: true,
        fromLabel: "Seller",
        toLabel: "Buyer",
        shipToLabel: "Ship to",
        referenceLabel: "Order / quote reference",
        priced: true,
        descriptionLabel: "Description",
        quantityLabel: "Qty",
        priceLabel: "Unit price",
        allowDiscount: true,
        allowShippingCharge: true,
        totalLabel: "Estimated total",
        footer: "This is a proforma invoice, not a tax invoice. A final invoice will be issued on shipment or delivery.",
    },
    "packing-slip": {
        title: "Packing Slip",
        filePrefix: "packing-slip",
        numberLabel: "Packing slip number",
        defaultNumber: "PS-001",
        issueDateLabel: "Ship date",
        fromLabel: "Shipped from",
        toLabel: "Ship to",
        referenceLabel: "Order number",
        priced: false,
        descriptionLabel: "Item",
        quantityLabel: "Ordered",
        priceLabel: "",
        shipping: true,
        allowDiscount: false,
        allowShippingCharge: false,
        totalLabel: "Total shipped",
        signatureLines: ["Packed by", "Received by"],
    },
    "credit-note": {
        title: "Credit Note",
        filePrefix: "credit-note",
        numberLabel: "Credit note number",
        defaultNumber: "CN-001",
        issueDateLabel: "Credit date",
        fromLabel: "Issued by",
        toLabel: "Credit to",
        referenceLabel: "Original invoice number",
        referenceRequired: true,
        priced: true,
        descriptionLabel: "Credited item",
        quantityLabel: "Qty",
        priceLabel: "Unit price",
        allowDiscount: false,
        allowShippingCharge: false,
        reasonLabel: "Reason for credit",
        totalLabel: "Total credit",
    },
    "timesheet-invoice": {
        title: "Invoice",
        filePrefix: "timesheet-invoice",
        numberLabel: "Invoice number",
        defaultNumber: "INV-001",
        issueDateLabel: "Invoice date",
        secondDateLabel: "Due date",
        secondDateAfterIssue: true,
        fromLabel: "From",
        toLabel: "Bill to",
        referenceLabel: "Project / PO",
        priced: true,
        descriptionLabel: "Task",
        quantityLabel: "Hours",
        priceLabel: "Rate",
        lineDates: true,
        allowDiscount: true,
        allowShippingCharge: false,
        totalLabel: "Amount due",
    },
};

export interface LineItemInput {
    description: string;
    quantity: string;
    unitPrice?: string;
    sku?: string;
    shipped?: string;
    date?: string;
}

export interface DocumentInput {
    kind: DocumentKind;
    number: string;
    issueDate: string;
    secondDate?: string;
    currency?: string;
    from: string;
    to: string;
    shipTo?: string;
    reference?: string;
    items: LineItemInput[];
    /** Rate used for timesheet rows that leave the rate blank. */
    defaultRate?: string;
    discountPercent?: string;
    taxPercent?: string;
    taxLabel?: string;
    shippingCharge?: string;
    amountPaid?: string;
    paymentMethod?: string;
    reason?: string;
    notes?: string;
}

export interface DocumentLine {
    date: string;
    description: string;
    sku: string;
    /** Quantity (or hours) in thousandths, so 1.5 is 1500. */
    quantityMilli: number;
    shippedMilli: number;
    unitCents: number;
    totalCents: number;
}

export interface BusinessDocument {
    kind: DocumentKind;
    config: DocumentKindConfig;
    number: string;
    issueDate: string;
    secondDate: string;
    currency: string;
    from: string;
    to: string;
    shipTo: string;
    reference: string;
    reason: string;
    notes: string;
    paymentMethod: string;
    taxLabel: string;
    lines: DocumentLine[];
    quantityMilli: number;
    shippedMilli: number;
    subtotalCents: number;
    discountPercent: number;
    discountCents: number;
    taxPercent: number;
    taxCents: number;
    shippingCents: number;
    totalCents: number;
    paidCents: number;
    balanceCents: number;
    changeCents: number;
}

export type DocumentResult = { ok: true; doc: BusinessDocument } | { ok: false; error: string };

export class DocumentError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "DocumentError";
    }
}

function money(raw: string, label: string): number {
    try {
        return parseAmount(raw, label);
    } catch (caught) {
        throw new DocumentError(caught instanceof Error ? caught.message : `${label} is not a valid amount.`);
    }
}

function optionalMoney(raw: string | undefined, label: string): number {
    return raw && raw.trim() ? money(raw, label) : 0;
}

/** "1.5", "2", "0.125" -> thousandths. Up to 3 decimals, non-negative. */
export function parseQuantity(raw: string, label: string, options: { integer?: boolean } = {}): number {
    const text = raw.trim().replace(/,/g, "");
    if (!text) throw new DocumentError(`${label} is empty.`);
    if (/^-/.test(text)) throw new DocumentError(`${label} cannot be negative.`);
    const pattern = options.integer ? /^\d+$/ : /^\d+(\.\d{1,3})?$|^\.\d{1,3}$/;
    if (!pattern.test(text)) {
        throw new DocumentError(options.integer ? `${label} must be a whole number.` : `${label} "${raw.trim()}" is not a valid number (up to 3 decimals).`);
    }
    const [whole, fraction = ""] = text.split(".");
    const milli = Number(whole || "0") * 1000 + Number(fraction.padEnd(3, "0"));
    if (!Number.isSafeInteger(milli) || milli > 1e12) throw new DocumentError(`${label} is too large.`);
    return milli;
}

/** Hours as decimal ("1.5") or clock time ("1:30"). Returns thousandths of an hour. */
export function parseHours(raw: string, label: string): number {
    const text = raw.trim();
    const clock = /^(\d+):([0-5]\d)$/.exec(text);
    if (clock) return Number(clock[1]) * 1000 + Math.round((Number(clock[2]) * 1000) / 60);
    return parseQuantity(text, label);
}

function percent(raw: string | undefined, label: string): number {
    const text = (raw ?? "").trim().replace(/%$/, "");
    if (!text) return 0;
    const value = Number(text);
    if (!Number.isFinite(value) || !/^\d*\.?\d+$/.test(text)) throw new DocumentError(`${label} must be a number such as 10 or 7.5.`);
    if (value > 100) throw new DocumentError(`${label} cannot be more than 100%.`);
    return value;
}

export function isValidIsoDate(text: string): boolean {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
    if (!match) return false;
    const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
    return date.getUTCFullYear() === Number(match[1]) && date.getUTCMonth() === Number(match[2]) - 1 && date.getUTCDate() === Number(match[3]);
}

const lineIsBlank = (item: LineItemInput) =>
    ![item.description, item.quantity, item.unitPrice, item.sku, item.shipped, item.date].some((value) => value && value.trim());

/** Validate the input and work out every total. Throws DocumentError. */
export function buildDocument(input: DocumentInput): BusinessDocument {
    const config = DOCUMENT_KINDS[input.kind];
    if (!config) throw new DocumentError("Unknown document type.");
    const currency = (input.currency ?? "USD").trim().toUpperCase() || "USD";
    if (config.priced && !/^[A-Z]{3}$/.test(currency)) throw new DocumentError("Currency must be a 3-letter code such as USD, EUR or INR.");
    const number = input.number.trim();
    if (!number) throw new DocumentError(`${config.numberLabel} is empty.`);
    if (!isValidIsoDate(input.issueDate.trim())) throw new DocumentError(`${config.issueDateLabel} is not a valid date.`);
    const secondDate = config.secondDateLabel ? (input.secondDate ?? "").trim() : "";
    if (secondDate) {
        if (!isValidIsoDate(secondDate)) throw new DocumentError(`${config.secondDateLabel} is not a valid date.`);
        if (config.secondDateAfterIssue && secondDate < input.issueDate.trim()) {
            throw new DocumentError(`${config.secondDateLabel} cannot be before the ${config.issueDateLabel.toLowerCase()}.`);
        }
    }
    if (!input.from.trim()) throw new DocumentError(`Fill in "${config.fromLabel}".`);
    if (!input.to.trim()) throw new DocumentError(`Fill in "${config.toLabel}".`);
    const reference = config.referenceLabel ? (input.reference ?? "").trim() : "";
    if (config.referenceRequired && !reference) throw new DocumentError(`${config.referenceLabel} is required.`);
    const reason = config.reasonLabel ? (input.reason ?? "").trim() : "";
    if (config.reasonLabel && !reason) throw new DocumentError(`${config.reasonLabel} is required.`);

    const defaultRate = config.lineDates && input.defaultRate?.trim() ? money(input.defaultRate, "Default rate") : null;
    const lines: DocumentLine[] = [];
    input.items.forEach((item, index) => {
        if (lineIsBlank(item)) return;
        const row = `Row ${index + 1}`;
        const description = item.description.trim();
        if (!description) throw new DocumentError(`${row}: ${config.descriptionLabel.toLowerCase()} is empty.`);
        let date = "";
        if (config.lineDates) {
            date = (item.date ?? "").trim();
            if (date && !isValidIsoDate(date)) throw new DocumentError(`${row}: date is not valid (use YYYY-MM-DD).`);
        }
        const quantityMilli = config.lineDates
            ? parseHours(item.quantity, `${row} hours`)
            : parseQuantity(item.quantity, `${row} ${config.quantityLabel.toLowerCase()}`, { integer: config.shipping });
        if (quantityMilli === 0 && !config.shipping) throw new DocumentError(`${row}: ${config.quantityLabel.toLowerCase()} must be more than 0.`);
        let shippedMilli = 0;
        if (config.shipping) {
            shippedMilli = item.shipped?.trim() ? parseQuantity(item.shipped, `${row} shipped`, { integer: true }) : quantityMilli;
            if (shippedMilli > quantityMilli) throw new DocumentError(`${row}: shipped quantity cannot be more than ordered.`);
        }
        let unitCents = 0;
        if (config.priced) {
            const rawPrice = (item.unitPrice ?? "").trim();
            if (!rawPrice && defaultRate !== null) unitCents = defaultRate;
            else unitCents = money(rawPrice, `${row} ${config.priceLabel.toLowerCase()}`);
        }
        const totalCents = Math.round((quantityMilli * unitCents) / 1000);
        if (!Number.isSafeInteger(totalCents)) throw new DocumentError(`${row}: amount is too large.`);
        lines.push({ date, description, sku: config.shipping ? (item.sku ?? "").trim() : "", quantityMilli, shippedMilli, unitCents, totalCents });
    });
    if (!lines.length) throw new DocumentError("Add at least one line item.");

    const subtotalCents = lines.reduce((sum, line) => sum + line.totalCents, 0);
    const quantityMilli = lines.reduce((sum, line) => sum + line.quantityMilli, 0);
    const shippedMilli = lines.reduce((sum, line) => sum + line.shippedMilli, 0);
    const discountPercent = config.priced && config.allowDiscount ? percent(input.discountPercent, "Discount") : 0;
    const discountCents = Math.round((subtotalCents * discountPercent) / 100);
    const taxPercent = config.priced ? percent(input.taxPercent, "Tax rate") : 0;
    const taxCents = Math.round(((subtotalCents - discountCents) * taxPercent) / 100);
    const shippingCents = config.priced && config.allowShippingCharge ? optionalMoney(input.shippingCharge, "Shipping") : 0;
    const totalCents = subtotalCents - discountCents + taxCents + shippingCents;
    if (!Number.isSafeInteger(totalCents)) throw new DocumentError("Total is too large.");

    let paidCents = 0;
    if (config.payment) paidCents = input.amountPaid?.trim() ? money(input.amountPaid, "Amount paid") : totalCents;
    const balanceCents = config.payment ? Math.max(totalCents - paidCents, 0) : totalCents;
    const changeCents = config.payment ? Math.max(paidCents - totalCents, 0) : 0;

    return {
        kind: input.kind,
        config,
        number,
        issueDate: input.issueDate.trim(),
        secondDate,
        currency,
        from: input.from.trim(),
        to: input.to.trim(),
        shipTo: config.shipToLabel ? (input.shipTo ?? "").trim() : "",
        reference,
        reason,
        notes: (input.notes ?? "").trim(),
        paymentMethod: config.payment ? (input.paymentMethod ?? "").trim() : "",
        taxLabel: (input.taxLabel ?? "").trim() || "Tax",
        lines,
        quantityMilli,
        shippedMilli,
        subtotalCents,
        discountPercent,
        discountCents,
        taxPercent,
        taxCents,
        shippingCents,
        totalCents,
        paidCents,
        balanceCents,
        changeCents,
    };
}

export function tryBuildDocument(input: DocumentInput): DocumentResult {
    try {
        return { ok: true, doc: buildDocument(input) };
    } catch (caught) {
        return { ok: false, error: caught instanceof Error ? caught.message : "Check the document fields." };
    }
}

export function formatQuantity(milli: number): string {
    const value = milli / 1000;
    return Number.isInteger(value) ? String(value) : value.toFixed(3).replace(/0+$/, "");
}

/** Rows shown under the line items: label and formatted value. */
export function totalRows(doc: BusinessDocument): { label: string; value: string; strong?: boolean }[] {
    const c = doc.config;
    if (!c.priced) {
        const rows = [
            { label: "Total ordered", value: formatQuantity(doc.quantityMilli) },
            { label: c.totalLabel, value: formatQuantity(doc.shippedMilli), strong: true },
        ];
        const back = doc.quantityMilli - doc.shippedMilli;
        if (back > 0) rows.push({ label: "Backordered", value: formatQuantity(back), strong: false });
        return rows;
    }
    const fmt = (cents: number) => formatCents(cents, doc.currency);
    const rows: { label: string; value: string; strong?: boolean }[] = [];
    if (c.lineDates) rows.push({ label: "Total hours", value: formatQuantity(doc.quantityMilli) });
    rows.push({ label: "Subtotal", value: fmt(doc.subtotalCents) });
    if (doc.discountCents) rows.push({ label: `Discount (${doc.discountPercent}%)`, value: `−${fmt(doc.discountCents)}` });
    if (doc.taxPercent) rows.push({ label: `${doc.taxLabel} (${doc.taxPercent}%)`, value: fmt(doc.taxCents) });
    if (doc.shippingCents) rows.push({ label: "Shipping", value: fmt(doc.shippingCents) });
    rows.push({ label: c.totalLabel, value: fmt(doc.totalCents), strong: true });
    if (c.payment) {
        rows.push({ label: doc.paymentMethod ? `Paid (${doc.paymentMethod})` : "Amount paid", value: fmt(doc.paidCents) });
        if (doc.changeCents) rows.push({ label: "Change given", value: fmt(doc.changeCents) });
        rows.push({ label: "Balance due", value: fmt(doc.balanceCents), strong: true });
    }
    return rows;
}

function metaRows(doc: BusinessDocument): [string, string][] {
    const c = doc.config;
    const rows: [string, string][] = [[c.numberLabel, doc.number], [c.issueDateLabel, doc.issueDate]];
    if (c.secondDateLabel && doc.secondDate) rows.push([c.secondDateLabel, doc.secondDate]);
    if (c.referenceLabel && doc.reference) rows.push([c.referenceLabel, doc.reference]);
    if (c.payment && doc.paymentMethod) rows.push(["Payment method", doc.paymentMethod]);
    return rows;
}

type Column = { label: string; align?: "right"; value: (line: DocumentLine) => string };

function columns(doc: BusinessDocument): Column[] {
    const c = doc.config;
    const fmt = (cents: number) => formatCents(cents, doc.currency);
    const cols: Column[] = [];
    if (c.lineDates) cols.push({ label: "Date", value: (l) => l.date });
    if (c.shipping) cols.push({ label: "SKU", value: (l) => l.sku });
    cols.push({ label: c.descriptionLabel, value: (l) => l.description });
    cols.push({ label: c.quantityLabel, align: "right", value: (l) => formatQuantity(l.quantityMilli) });
    if (c.shipping) {
        cols.push({ label: "Shipped", align: "right", value: (l) => formatQuantity(l.shippedMilli) });
        cols.push({ label: "Backordered", align: "right", value: (l) => formatQuantity(l.quantityMilli - l.shippedMilli) });
    }
    if (c.priced) {
        cols.push({ label: c.priceLabel, align: "right", value: (l) => fmt(l.unitCents) });
        cols.push({ label: "Amount", align: "right", value: (l) => fmt(l.totalCents) });
    }
    return cols;
}

export function escapeHtml(value: string): string {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

const multiline = (value: string) => escapeHtml(value).replace(/\r?\n/g, "<br>");

/** A standalone, printable HTML page for the document (all text escaped). */
export function documentHtml(doc: BusinessDocument): string {
    const c = doc.config;
    const cols = columns(doc);
    const party = (label: string, value: string) => (value ? `<div class="party"><h2>${escapeHtml(label)}</h2><p>${multiline(value)}</p></div>` : "");
    const head = cols.map((col) => `<th${col.align ? ' class="r"' : ""}>${escapeHtml(col.label)}</th>`).join("");
    const body = doc.lines
        .map((line) => `<tr>${cols.map((col) => `<td${col.align ? ' class="r"' : ""}>${escapeHtml(col.value(line))}</td>`).join("")}</tr>`)
        .join("");
    const totals = totalRows(doc)
        .map((row) => `<tr${row.strong ? ' class="strong"' : ""}><th>${escapeHtml(row.label)}</th><td>${escapeHtml(row.value)}</td></tr>`)
        .join("");
    const meta = metaRows(doc)
        .map(([label, value]) => `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`)
        .join("");
    const sections = [
        doc.reason ? `<section><h2>${escapeHtml(c.reasonLabel ?? "Reason")}</h2><p>${multiline(doc.reason)}</p></section>` : "",
        doc.kind === "credit-note" ? `<p class="muted">This credit note reduces the amount owed on invoice ${escapeHtml(doc.reference)} by ${escapeHtml(formatCents(doc.totalCents, doc.currency))}.</p>` : "",
        doc.notes ? `<section><h2>Notes</h2><p>${multiline(doc.notes)}</p></section>` : "",
        c.footer ? `<p class="muted">${escapeHtml(c.footer)}</p>` : "",
        c.signatureLines ? `<div class="signatures">${c.signatureLines.map((line) => `<div><span></span>${escapeHtml(line)}</div>`).join("")}</div>` : "",
    ].join("");
    const title = `${c.title} ${doc.number}`;
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>
*{box-sizing:border-box}body{margin:0;padding:32px;font:14px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#111;background:#fff}
.doc{max-width:800px;margin:0 auto}header{display:flex;justify-content:space-between;gap:24px;align-items:flex-start;border-bottom:2px solid #111;padding-bottom:16px}
h1{margin:0;font-size:28px;letter-spacing:.02em;text-transform:uppercase}h2{margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#555}
.meta th{text-align:left;color:#555;font-weight:500;padding:2px 12px 2px 0}.meta td{padding:2px 0;text-align:right}
.parties{display:flex;flex-wrap:wrap;gap:24px;margin:20px 0}.party{flex:1 1 200px}.party p{margin:0}
table.items{width:100%;border-collapse:collapse;margin-top:8px}.items th{text-align:left;font-size:12px;color:#555;border-bottom:1px solid #999;padding:6px 8px}
.items td{border-bottom:1px solid #e5e5e5;padding:6px 8px;vertical-align:top}.r{text-align:right!important;white-space:nowrap}
table.totals{margin:12px 0 0 auto;border-collapse:collapse;min-width:260px}.totals th{text-align:left;font-weight:400;padding:4px 8px;color:#333}.totals td{text-align:right;padding:4px 8px;white-space:nowrap}
.totals .strong th,.totals .strong td{font-weight:700;border-top:1px solid #111;font-size:15px}
section{margin-top:20px}section p{margin:0}.muted{color:#555;font-size:12px;margin-top:20px}
.signatures{display:flex;gap:32px;margin-top:48px}.signatures div{flex:1;font-size:12px;color:#555}.signatures span{display:block;border-bottom:1px solid #111;height:32px;margin-bottom:4px}
@media print{body{padding:0}@page{margin:16mm}}
</style>
</head>
<body>
<div class="doc">
<header><h1>${escapeHtml(c.title)}</h1><table class="meta">${meta}</table></header>
<div class="parties">${party(c.fromLabel, doc.from)}${party(c.toLabel, doc.to)}${c.shipToLabel ? party(c.shipToLabel, doc.shipTo) : ""}</div>
<table class="items"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
<table class="totals"><tbody>${totals}</tbody></table>
${sections}
</div>
</body>
</html>
`;
}

/** Stops spreadsheet apps from running text cells as formulas. */
const safeCell = (value: string) => (/^[=+\-@\t\r]/.test(value) ? `'${value}` : value);

/** Line items and totals as CSV. */
export function documentCsv(doc: BusinessDocument): string {
    const cols = columns(doc);
    const rows: string[][] = [cols.map((col) => col.label), ...doc.lines.map((line) => cols.map((col) => safeCell(col.value(line))))];
    rows.push([]);
    for (const row of totalRows(doc)) rows.push([row.label, row.value]);
    return `${stringifyCsv(rows)}\n`;
}

/** Plain-text version for pasting into email or chat. */
export function documentText(doc: BusinessDocument): string {
    const c = doc.config;
    const cols = columns(doc);
    const out: string[] = [`${c.title.toUpperCase()} ${doc.number}`];
    for (const [label, value] of metaRows(doc).slice(1)) out.push(`${label}: ${value}`);
    out.push("", `${c.fromLabel}:`, doc.from, "", `${c.toLabel}:`, doc.to);
    if (doc.shipTo) out.push("", `${c.shipToLabel}:`, doc.shipTo);
    out.push("");
    for (const line of doc.lines) out.push(`- ${cols.map((col) => `${col.label}: ${col.value(line)}`).filter((cell) => !cell.endsWith(": ")).join(" | ")}`);
    out.push("");
    for (const row of totalRows(doc)) out.push(`${row.label}: ${row.value}`);
    if (doc.reason) out.push("", `${c.reasonLabel}: ${doc.reason}`);
    if (doc.notes) out.push("", "Notes:", doc.notes);
    if (c.footer) out.push("", c.footer);
    return `${out.join("\n")}\n`;
}

export function documentFileName(doc: BusinessDocument, extension: string): string {
    const slug = doc.number.replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase();
    return `${doc.config.filePrefix}${slug ? `-${slug}` : ""}.${extension}`;
}

/**
 * Parse a pasted timesheet (CSV or tab separated) into line items. Columns:
 * date, task, hours[, rate]. A header row is skipped when its hours cell is not a number.
 */
export function parseTimesheet(text: string): LineItemInput[] {
    const trimmed = text.trim();
    if (!trimmed) throw new DocumentError("Paste timesheet rows first: date, task, hours and an optional rate.");
    const delimiter = trimmed.split(/\r?\n/)[0].includes("\t") ? "\t" : ",";
    const rows = parseCsv(trimmed, delimiter).filter((row) => row.some((cell) => cell.trim()));
    const items: LineItemInput[] = [];
    rows.forEach((row, index) => {
        if (row.length < 3) throw new DocumentError(`Timesheet line ${index + 1} needs at least 3 columns: date, task, hours.`);
        const [date, description, hours, rate = ""] = row.map((cell) => cell.trim());
        if (index === 0 && !/^\d|^:/.test(hours)) return;
        items.push({ date, description, quantity: hours, unitPrice: rate });
    });
    if (!items.length) throw new DocumentError("No timesheet rows found under the header.");
    return items;
}
