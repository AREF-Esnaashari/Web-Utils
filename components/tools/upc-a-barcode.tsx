"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { upcABarcode } from "@/lib/tools/business";

export function UpcABarcodePage() {
    return (
        <FormTool
            name="UPC A Barcode"
            description="UPC A Barcode handles the business calculation or document locally."
            fields={[{"id":"a","label":"Name / title","type":"text","placeholder":"Acme"},{"id":"b","label":"Amount or details","type":"text","placeholder":"100"},{"id":"c","label":"Notes","type":"text"}]}
            calculate={(fields) => upcABarcode(fields)}
        />
    );
}
