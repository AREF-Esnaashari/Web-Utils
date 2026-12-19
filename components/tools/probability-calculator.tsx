"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { probabilityCalculator } from "@/lib/tools/calc";

export function ProbabilityCalculatorPage() {
    return (
        <FormTool
            name="Probability Calculator"
            description="Probability Calculator calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => probabilityCalculator(fields)}
        />
    );
}
