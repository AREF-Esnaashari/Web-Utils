"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { sleepCalc } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "mode",
        "label": "I want to",
        "defaultValue": "wake",
        "kind": "select",
        "options": [
            {
                "value": "wake",
                "label": "Wake up at"
            },
            {
                "value": "bed",
                "label": "Go to bed at"
            }
        ]
    },
    {
        "id": "time",
        "label": "Time",
        "defaultValue": "07:00"
    },
    {
        "id": "latency",
        "label": "Minutes to fall asleep",
        "defaultValue": "15"
    }
];

export function SleepCalculatorPage() {
    return <CalculatorTool name="Sleep Calculator" description="Find bedtimes or wake-up times that line up with 90-minute sleep cycles." fields={FIELDS} compute={sleepCalc} />;
}
