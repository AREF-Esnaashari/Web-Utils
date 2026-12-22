"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateStandardDeviation } from "@/lib/standard-deviation-calculator";

const FIELDS: CalculatorField[] = [
    {
        id: "values",
        label: "Data set",
        defaultValue: "2, 4, 4, 4, 5, 5, 7, 9",
        kind: "textarea",
        hint: "Separate with commas, spaces or new lines.",
    },
    {
        id: "kind",
        label: "Data is a",
        defaultValue: "sample",
        kind: "select",
        options: [
            { value: "sample", label: "Sample (divide by n − 1)" },
            { value: "population", label: "Population (divide by n)" },
        ],
    },
];

export function StandardDeviationCalculatorPage() {
    return (
        <CalculatorTool
            name="Standard Deviation Calculator"
            description="Calculate sample or population standard deviation, variance, mean and standard error of a data set."
            fields={FIELDS}
            compute={calculateStandardDeviation}
        />
    );
}
