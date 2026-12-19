"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { paybackPeriodCalculator } from "@/lib/tools/calc";

export function PaybackPeriodCalculatorPage() {
    return (
        <FormTool
            name="Payback Period Calculator"
            description="Payback Period Calculator handles the business calculation or document locally."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => paybackPeriodCalculator(fields)}
        />
    );
}
