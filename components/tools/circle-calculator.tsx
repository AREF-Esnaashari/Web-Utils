"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateCircle } from "@/lib/math-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "known",
        label: "I know the",
        defaultValue: "radius",
        kind: "select",
        options: [
            {
                value: "radius",
                label: "Radius"
            },
            {
                value: "diameter",
                label: "Diameter"
            },
            {
                value: "circumference",
                label: "Circumference"
            },
            {
                value: "area",
                label: "Area"
            }
        ]
    },
    {
        id: "value",
        label: "Value",
        defaultValue: "5"
    }
];

export function CircleCalculatorPage() {
    return <CalculatorTool name="Circle Calculator" description="Calculate a circle's radius, diameter, circumference and area from any one of them." fields={FIELDS} compute={calculateCircle} />;
}
