"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { weeksInAYear } from "@/lib/tools/calc";

export function WeeksInAYearPage() {
    return (
        <FormTool
            name="Weeks In A Year"
            description="Weeks In A Year calculates the result in this browser. Nothing is uploaded."
            fields={[]}
            calculate={(fields) => weeksInAYear(fields)}
        />
    );
}
