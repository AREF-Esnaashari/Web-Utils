"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { receiptGenerator } from "@/lib/tools/business";

export function ReceiptGeneratorPage() {
    return (
        <FormTool
            name="Receipt Generator"
            description="Receipt Generator handles the business calculation or document locally."
            fields={[{"id":"a","label":"Name / title","type":"text","placeholder":"Acme"},{"id":"b","label":"Amount or details","type":"text","placeholder":"100"},{"id":"c","label":"Notes","type":"text"}]}
            calculate={(fields) => receiptGenerator(fields)}
        />
    );
}
