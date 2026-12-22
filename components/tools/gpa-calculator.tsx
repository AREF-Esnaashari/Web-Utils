"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { gpa } from "@/lib/stats-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "scale",
        "label": "Scale",
        "kind": "select",
        "defaultValue": "4",
        "options": [
            {
                "value": "4",
                "label": "4.0 (A+ = 4.0)"
            },
            {
                "value": "4.3",
                "label": "4.3 (A+ = 4.3)"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "stats", rows: gpa(text, values) };
}

export function GpaCalculatorPage() {
    return (
        <LiveTextTool
            name="GPA Calculator"
            description="Calculate your GPA from letter grades and credit hours."
            options={OPTIONS}
            compute={compute}
            filename="gpa-calculator.txt"
        />
    );
}
