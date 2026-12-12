"use client";

import { FormTool } from "@/components/tools/_form-tool";
import { stopwatch } from "@/lib/tools/calc";

export function StopwatchPage() {
    return (
        <FormTool
            name="Stopwatch"
            description="Stopwatch calculates the result in this browser. Nothing is uploaded."
            fields={[]}
            calculate={(fields) => stopwatch(fields)}
        />
    );
}
