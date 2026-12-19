"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { ean13Barcode } from "@/lib/tools/business";

export function Ean13BarcodePage() {
    return (
        <FormTool
            name="EAN 13 Barcode"
            description="EAN 13 Barcode handles the business calculation or document locally."
            fields={[{"id":"a","label":"Name / title","type":"text","placeholder":"Acme"},{"id":"b","label":"Amount or details","type":"text","placeholder":"100"},{"id":"c","label":"Notes","type":"text"}]}
            calculate={(fields) => ean13Barcode(fields)}
        />
    );
}
