"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { speedDistanceTime } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "solve",
        "label": "Solve for",
        "defaultValue": "speed",
        "kind": "select",
        "options": [
            {
                "value": "speed",
                "label": "Speed"
            },
            {
                "value": "distance",
                "label": "Distance"
            },
            {
                "value": "time",
                "label": "Time"
            }
        ]
    },
    {
        "id": "distance",
        "label": "Distance",
        "defaultValue": "100",
        "showWhen": {
            "field": "solve",
            "values": [
                "speed",
                "time"
            ]
        }
    },
    {
        "id": "speed",
        "label": "Speed (per hour)",
        "defaultValue": "50",
        "showWhen": {
            "field": "solve",
            "values": [
                "distance",
                "time"
            ]
        }
    },
    {
        "id": "time",
        "label": "Time",
        "defaultValue": "2:00:00",
        "hint": "h:mm:ss, mm:ss or minutes",
        "showWhen": {
            "field": "solve",
            "values": [
                "speed",
                "distance"
            ]
        }
    }
];

export function SpeedDistanceTimePage() {
    return <CalculatorTool name="Speed Distance Time" description="Solve for speed, distance or time from the other two." fields={FIELDS} compute={speedDistanceTime} />;
}
