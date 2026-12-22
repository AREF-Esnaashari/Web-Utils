"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { percentiles } from "@/lib/stats-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "percentiles",
        "label": "Percentiles",
        "kind": "text",
        "defaultValue": "10,25,50,75,90,95,99"
    },
    {
        "id": "value",
        "label": "Rank this value (optional)",
        "kind": "text",
        "defaultValue": ""
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "stats", rows: percentiles(text, values) };
}

export function PercentileCalculatorPage() {
    return (
        <LiveTextTool
            name="Percentile Calculator"
            description="Find percentiles of a data set or the percentile rank of a value."
            options={OPTIONS}
            compute={compute}
            filename="percentile-calculator.txt"
        />
    );
}
