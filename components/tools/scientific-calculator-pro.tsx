"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { calculateWithVariables } from "@/lib/extra-tools";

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
    return { kind: "stats", rows: calculateWithVariables(text, values) };
}

export function ScientificCalculatorProPage() {
    return (
        <LiveTextTool
            name="Scientific Calculator Pro"
            description="A scientific calculator with variables, constants and multi-line worksheets."
            options={OPTIONS}
            compute={compute}
            filename="scientific-calculator-pro.txt"
        />
    );
}
