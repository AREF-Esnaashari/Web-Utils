"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { cssSpecificity } from "@/lib/dev-helpers";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: cssSpecificity(text) };
}

export function CssSpecificityCalculatorPage() {
    return (
        <LiveTextTool
            name="CSS Specificity Calculator"
            description="Calculate and compare the specificity of CSS selectors."
            options={OPTIONS}
            compute={compute}
            filename="css-specificity-calculator.txt"
        />
    );
}
