"use client";

import { RetailBarcodeTool } from "@/components/tool-kit/retail-barcode-tool";

export function UpcABarcodePage() {
    return (
        <RetailBarcodeTool
            format="upca"
            name="UPC A Barcode"
            description="Generate a scannable UPC-A barcode, calculate or verify its check digit and download SVG or PNG."
            sample="03600029145"
            dataLength={11}
        />
    );
}
