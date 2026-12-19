"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { scientificCalculator } from "@/lib/tools/calc";

export function ScientificCalculatorPage() {
    return (
        <FormTool
            name="Scientific Calculator"
            description="Scientific Calculator calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => scientificCalculator(fields)}
        />
    );
}
