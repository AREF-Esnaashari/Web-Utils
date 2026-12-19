"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { exponentRootCalculator } from "@/lib/tools/calc";

export function ExponentRootCalculatorPage() {
    return (
        <FormTool
            name="Exponent Root Calculator"
            description="Exponent Root Calculator calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => exponentRootCalculator(fields)}
        />
    );
}
