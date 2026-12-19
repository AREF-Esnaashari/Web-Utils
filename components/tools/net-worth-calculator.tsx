"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { netWorthCalculator } from "@/lib/tools/calc";

export function NetWorthCalculatorPage() {
    return (
        <FormTool
            name="Net Worth Calculator"
            description="Net Worth Calculator handles the business calculation or document locally."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => netWorthCalculator(fields)}
        />
    );
}
