"use client";

import { LineItemDocumentTool } from "@/components/tool-kit/line-item-document";

export function ProformaInvoicePage() {
    return (
        <LineItemDocumentTool
            kind="proforma"
            name="Proforma Invoice"
            description="Prepare a proforma invoice with seller, buyer, ship-to, items, tax and shipping as an estimate before a final invoice, ready to print or download. Nothing is uploaded."
        />
    );
}
