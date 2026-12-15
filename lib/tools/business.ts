import { calculateExpenseReport } from "@/lib/tools/expense-report";
import { runCatalogTool } from "@/lib/catalog-ops";

function runCatalogBusiness(slug: string, fields: Record<string, string>): Promise<string> {
    return runCatalogTool(slug, { files: [], fields, text: "" }).then((result) => result.text ?? "");
}

export function barcodeGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("barcode-generator", fields);
}

export function businessCardMaker(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("business-card-maker", fields);
}

export function businessModelCanvas(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("business-model-canvas", fields);
}

export function currencyFormatter(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("currency-formatter", fields);
}

export function emailSignatureGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("email-signature-generator", fields);
}

export function expenseReport(fields: Record<string, string>): Promise<string> {
    const result = calculateExpenseReport(fields);
    return Promise.resolve(result.breakdown);
}

export function ganttChartMaker(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("gantt-chart-maker", fields);
}

export function ibanValidator(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("iban-validator", fields);
}

export function invoiceGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("invoice-generator", fields);
}

export function labelSheetPrinter(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("label-sheet-printer", fields);
}

export function ndaGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("nda-generator", fields);
}

export function privacyPolicyGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("privacy-policy-generator", fields);
}

export function timesheetToInvoice(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("timesheet-to-invoice", fields);
}

export function vcardQrCode(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("vcard-qr-code", fields);
}

export function wifiQrCode(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("wifi-qr-code", fields);
}

export function creditNoteGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("credit-note-generator", fields);
}

export function ean13Barcode(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("ean-13-barcode", fields);
}

export function packingSlipGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("packing-slip-generator", fields);
}

export function proformaInvoice(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("proforma-invoice", fields);
}

export function purchaseOrderGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("purchase-order-generator", fields);
}

export function quoteGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("quote-generator", fields);
}

export function receiptGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("receipt-generator", fields);
}

export function simpleBillGenerator(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("simple-bill-generator", fields);
}

export function swotAnalysis(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("swot-analysis", fields);
}

export function upcABarcode(fields: Record<string, string>): Promise<string> {
    return runCatalogBusiness("upc-a-barcode", fields);
}

