"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { bodyFatCalculator } from "@/lib/tools/calc";

export function BodyFatCalculatorPage() {
    return (
        <FormTool
            name="Body Fat Calculator"
            description="Body Fat Calculator calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => bodyFatCalculator(fields)}
        />
    );
}
