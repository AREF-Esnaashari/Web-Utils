"use client";

import { LineItemDocumentTool } from "@/components/tool-kit/line-item-document";

export function ReceiptGeneratorPage() {
    return (
        <LineItemDocumentTool
            kind="receipt"
            name="Receipt Generator"
            description="Make a payment receipt with items, tax, amount paid, payment method, change and balance due, then print or download it. Nothing is uploaded."
        />
    );
}
