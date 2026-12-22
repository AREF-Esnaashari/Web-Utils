"use client";

import { RetailBarcodeTool } from "@/components/tool-kit/retail-barcode-tool";

export function Ean13BarcodePage() {
    return (
        <RetailBarcodeTool
            format="ean13"
            name="EAN 13 Barcode"
            description="Generate a scannable EAN-13 (GTIN-13) barcode, calculate or verify its check digit and download SVG or PNG."
            sample="400638133393"
            dataLength={12}
        />
    );
}
