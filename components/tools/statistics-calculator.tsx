"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { statistics } from "@/lib/stats-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "stats", rows: statistics(text) };
}

export function StatisticsCalculatorPage() {
    return (
        <LiveTextTool
            name="Statistics Calculator"
            description="Calculate mean, median, mode, standard deviation, quartiles and more."
            options={OPTIONS}
            compute={compute}
            filename="statistics-calculator.txt"
        />
    );
}
