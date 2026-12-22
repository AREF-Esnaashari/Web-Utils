"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { ageCalc } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "birth",
        "label": "Date of birth",
        "defaultValue": "1990-06-15",
        "hint": "YYYY-MM-DD"
    },
    {
        "id": "asOf",
        "label": "Age on (empty = today)",
        "defaultValue": "",
        "hint": "YYYY-MM-DD"
    }
];

export function AgeCalculatorPage() {
    return <CalculatorTool name="Age Calculator" description="Calculate exact age in years, months and days, and days to the next birthday." fields={FIELDS} compute={ageCalc} />;
}
