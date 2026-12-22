"use client";

import { LineItemDocumentTool } from "@/components/tool-kit/line-item-document";

export function CreditNoteGeneratorPage() {
    return (
        <LineItemDocumentTool
            kind="credit-note"
            name="Credit Note Generator"
            description="Issue a credit note against an original invoice with the credited items, tax, reason and total credit, ready to print or download. Nothing is uploaded."
        />
    );
}
