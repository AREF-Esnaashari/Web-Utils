"use client";

import { LineItemDocumentTool } from "@/components/tool-kit/line-item-document";

export function InvoiceGeneratorPage() {
    return (
        <LineItemDocumentTool
            kind="invoice"
            name="Invoice Generator"
            description="Create a professional invoice with your details, client, line items, discount and tax, ready to print or download as PDF. Nothing is uploaded."
        />
    );
}
