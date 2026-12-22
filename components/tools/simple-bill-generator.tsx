"use client";

import { LineItemDocumentTool } from "@/components/tool-kit/line-item-document";

export function SimpleBillGeneratorPage() {
    return (
        <LineItemDocumentTool
            kind="bill"
            name="Simple Bill Generator"
            description="Create a simple itemized bill with quantities, prices, discount, tax and amount due, then print it, save it as PDF or download HTML and CSV. Nothing is uploaded."
        />
    );
}
