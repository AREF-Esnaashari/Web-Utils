"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { linearRegression } from "@/lib/stats-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "stats", rows: linearRegression(text) };
}

export function LinearRegressionCalculatorPage() {
    return (
        <LiveTextTool
            name="Linear Regression Calculator"
            description="Fit a least-squares line to x, y data and get the equation and R²."
            options={OPTIONS}
            compute={compute}
            filename="linear-regression-calculator.txt"
        />
    );
}
