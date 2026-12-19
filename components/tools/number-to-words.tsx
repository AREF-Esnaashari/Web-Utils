"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { numberToWords } from "@/lib/tools/calc";

export function NumberToWordsPage() {
    return (
        <FormTool
            name="Number To Words"
            description="Number To Words calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"10"}]}
            calculate={(fields) => numberToWords(fields)}
        />
    );
}
