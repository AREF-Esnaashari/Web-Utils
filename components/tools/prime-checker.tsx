"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { primeCheck } from "@/lib/math-solvers";

const FIELDS: CalculatorField[] = [
    {
        "id": "n",
        "label": "Number",
        "defaultValue": "97"
    }
];

export function PrimeCheckerPage() {
    return <CalculatorTool name="Prime Checker" description="Check whether a number is prime and see its prime factors." fields={FIELDS} compute={primeCheck} />;
}
