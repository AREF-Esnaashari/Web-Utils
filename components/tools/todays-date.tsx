"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { todaysDate } from "@/lib/tools/calc";

export function TodaysDatePage() {
    return (
        <FormTool
            name="Todays Date"
            description="Todays Date calculates the result in this browser. Nothing is uploaded."
            fields={[]}
            calculate={(fields) => todaysDate(fields)}
        />
    );
}
