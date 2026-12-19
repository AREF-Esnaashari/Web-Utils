"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { npvIrrCalculator } from "@/lib/tools/calc";

export function NpvIrrCalculatorPage() {
    return (
        <FormTool
            name="Npv Irr Calculator"
            description="Npv Irr Calculator handles the business calculation or document locally."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => npvIrrCalculator(fields)}
        />
    );
}
