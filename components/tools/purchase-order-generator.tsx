"use client";

import { LineItemDocumentTool } from "@/components/tool-kit/line-item-document";

export function PurchaseOrderGeneratorPage() {
    return (
        <LineItemDocumentTool
            kind="purchase-order"
            name="Purchase Order Generator"
            description="Create a purchase order for a vendor with buyer, ship-to address, delivery date, items, tax and shipping, ready to print or download. Nothing is uploaded."
        />
    );
}
