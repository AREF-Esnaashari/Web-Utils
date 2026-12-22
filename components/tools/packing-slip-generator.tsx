"use client";

import { LineItemDocumentTool } from "@/components/tool-kit/line-item-document";

export function PackingSlipGeneratorPage() {
    return (
        <LineItemDocumentTool
            kind="packing-slip"
            name="Packing Slip Generator"
            description="Make a packing slip listing SKUs with ordered, shipped and backordered quantities and no prices, ready to print and put in the box. Nothing is uploaded."
        />
    );
}
