"use client";

import { LineItemDocumentTool } from "@/components/tool-kit/line-item-document";

export function QuoteGeneratorPage() {
    return (
        <LineItemDocumentTool
            kind="quote"
            name="Quote Generator"
            description="Build a price quote with line items, discount, tax, shipping and a valid-until date, with an acceptance signature line, ready to print or download. Nothing is uploaded."
        />
    );
}
