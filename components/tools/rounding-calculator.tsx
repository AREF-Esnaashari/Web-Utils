"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { roundingCalculator } from "@/lib/tools/calc";

export function RoundingCalculatorPage() {
    return (
        <FormTool
            name="Rounding Calculator"
            description="Rounding Calculator calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"10"}]}
            calculate={(fields) => roundingCalculator(fields)}
        />
    );
}
