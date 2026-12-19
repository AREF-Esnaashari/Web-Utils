"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { weekNumber } from "@/lib/tools/calc";

export function WeekNumberPage() {
    return (
        <FormTool
            name="Week Number"
            description="Week Number calculates the result in this browser. Nothing is uploaded."
            fields={[]}
            calculate={(fields) => weekNumber(fields)}
        />
    );
}
