"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { saasMetricsCalculator } from "@/lib/tools/calc";

export function SaasMetricsCalculatorPage() {
    return (
        <FormTool
            name="Saas Metrics Calculator"
            description="Saas Metrics Calculator handles the business calculation or document locally."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => saasMetricsCalculator(fields)}
        />
    );
}
