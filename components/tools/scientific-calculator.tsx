"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { calculateLines } from "@/lib/misc-calc";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "angle",
        "label": "Angles",
        "kind": "select",
        "defaultValue": "deg",
        "options": [
            {
                "value": "deg",
                "label": "Degrees"
            },
            {
                "value": "rad",
                "label": "Radians"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "stats", rows: calculateLines(text, values, true) };
}

export function ScientificCalculatorPage() {
    return (
        <LiveTextTool
            name="Scientific Calculator"
            description="Evaluate expressions with trig, logs, powers, roots, factorials and constants."
            options={OPTIONS}
            compute={compute}
            filename="scientific-calculator.txt"
        />
    );
}
