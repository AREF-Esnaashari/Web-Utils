"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { calculateLines } from "@/lib/misc-calc";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "stats", rows: calculateLines(text, values, false) };
}

export function BasicCalculatorPage() {
    return (
        <LiveTextTool
            name="Basic Calculator"
            description="A simple calculator for everyday arithmetic, one expression per line."
            options={OPTIONS}
            compute={compute}
            filename="basic-calculator.txt"
        />
    );
}
