"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { workingDaysCalculator } from "@/lib/tools/calc";

export function WorkingDaysCalculatorPage() {
    return (
        <FormTool
            name="Working Days Calculator"
            description="Working Days Calculator calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Start date","type":"text","placeholder":"2000-01-01"},{"id":"b","label":"End date or days","type":"text","placeholder":"2026-12-12"}]}
            calculate={(fields) => workingDaysCalculator(fields)}
        />
    );
}
