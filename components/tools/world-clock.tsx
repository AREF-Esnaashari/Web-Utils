"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { worldClock } from "@/lib/tools/calc";

export function WorldClockPage() {
    return (
        <FormTool
            name="World Clock"
            description="World Clock calculates the result in this browser. Nothing is uploaded."
            fields={[]}
            calculate={(fields) => worldClock(fields)}
        />
    );
}
