"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { chmod } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "stats", rows: chmod(text) };
}

export function ChmodCalculatorPage() {
    return (
        <LiveTextTool
            name="Chmod Calculator"
            description="Convert between octal (755) and symbolic (rwxr-xr-x) file permissions."
            options={OPTIONS}
            compute={compute}
            filename="chmod-calculator.txt"
        />
    );
}
