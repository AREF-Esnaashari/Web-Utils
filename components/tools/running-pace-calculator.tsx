"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { runningPace } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "distance",
        "label": "Distance",
        "defaultValue": "10"
    },
    {
        "id": "unit",
        "label": "Unit",
        "defaultValue": "km",
        "kind": "select",
        "options": [
            {
                "value": "km",
                "label": "Kilometres"
            },
            {
                "value": "mi",
                "label": "Miles"
            }
        ]
    },
    {
        "id": "time",
        "label": "Finish time",
        "defaultValue": "50:00",
        "hint": "h:mm:ss or mm:ss"
    }
];

export function RunningPaceCalculatorPage() {
    return <CalculatorTool name="Running Pace Calculator" description="Calculate running pace per km and mile, speed and race finish times." fields={FIELDS} compute={runningPace} />;
}
