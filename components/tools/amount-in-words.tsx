"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { amountInWords } from "@/lib/tools/calc";

export function AmountInWordsPage() {
    return (
        <FormTool
            name="Amount In Words"
            description="Amount In Words handles the business calculation or document locally."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"10"}]}
            calculate={(fields) => amountInWords(fields)}
        />
    );
}
