"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { bmiCalculator } from "@/lib/tools/calc";

export function BmiCalculatorPage() {
    return (
        <FormTool
            name="BMI Calculator"
            description="BMI Calculator calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Weight (kg)","type":"number","placeholder":"70"},{"id":"b","label":"Height (cm)","type":"number","placeholder":"175"}]}
            calculate={(fields) => bmiCalculator(fields)}
        />
    );
}
