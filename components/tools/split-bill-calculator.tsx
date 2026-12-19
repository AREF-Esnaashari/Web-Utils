"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { splitBillCalculator } from "@/lib/tools/calc";

export function SplitBillCalculatorPage() {
    return (
        <FormTool
            name="Split Bill Calculator"
            description="Split Bill Calculator handles the business calculation or document locally."
            fields={[{"id":"a","label":"Total","type":"number","placeholder":"100"},{"id":"b","label":"People / count","type":"number","placeholder":"4"}]}
            calculate={(fields) => splitBillCalculator(fields)}
        />
    );
}
