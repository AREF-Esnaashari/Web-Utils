"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { depreciationCalculator } from "@/lib/tools/calc";

export function DepreciationCalculatorPage() {
    return (
        <FormTool
            name="Depreciation Calculator"
            description="Depreciation Calculator handles the business calculation or document locally."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => depreciationCalculator(fields)}
        />
    );
}
