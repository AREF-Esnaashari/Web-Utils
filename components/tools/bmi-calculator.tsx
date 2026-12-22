"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateBmi } from "@/lib/bmi-calculator";

const metric = { field: "units", values: ["metric"] };
const imperial = { field: "units", values: ["imperial"] };

const FIELDS: CalculatorField[] = [
    {
        id: "units",
        label: "Units",
        defaultValue: "metric",
        kind: "select",
        options: [
            { value: "metric", label: "Metric (kg, cm)" },
            { value: "imperial", label: "Imperial (lb, ft, in)" },
        ],
    },
    { id: "kg", label: "Weight (kg)", defaultValue: "70", showWhen: metric },
    { id: "cm", label: "Height (cm)", defaultValue: "175", showWhen: metric },
    { id: "pounds", label: "Weight (lb)", defaultValue: "154", showWhen: imperial },
    { id: "feet", label: "Height (feet)", defaultValue: "5", showWhen: imperial },
    { id: "inches", label: "Height (inches)", defaultValue: "9", showWhen: imperial },
];

export function BmiCalculatorPage() {
    return (
        <CalculatorTool
            name="BMI Calculator"
            description="Calculate adult body mass index in metric or imperial units, with the WHO category and healthy weight range."
            fields={FIELDS}
            compute={calculateBmi}
        />
    );
}
