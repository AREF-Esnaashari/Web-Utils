"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { semverCalc } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "range",
        "label": "Range (optional)",
        "kind": "text",
        "defaultValue": "^1.2.0",
        "hint": "e.g. ^1.2.0, ~2.1, >=1.0.0 <2.0.0, 1.x || 2.x"
    },
    {
        "id": "order",
        "label": "Sort",
        "kind": "select",
        "defaultValue": "asc",
        "options": [
            {
                "value": "asc",
                "label": "Oldest first"
            },
            {
                "value": "desc",
                "label": "Newest first"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: semverCalc(text, values) };
}

export function SemverCalculatorPage() {
    return (
        <LiveTextTool
            name="Semver Calculator"
            description="Sort and compare versions and check which satisfy a range like ^1.2.0."
            options={OPTIONS}
            compute={compute}
            filename="semver-calculator.txt"
        />
    );
}
