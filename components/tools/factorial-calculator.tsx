"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { factorialCalculator } from "@/lib/tools/calc";

export function FactorialCalculatorPage() {
    return (
        <FormTool
            name="Factorial Calculator"
            description="Factorial Calculator calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"10"}]}
            calculate={(fields) => factorialCalculator(fields)}
        />
    );
}
