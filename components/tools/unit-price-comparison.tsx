"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { unitPriceComparison } from "@/lib/tools/calc";

export function UnitPriceComparisonPage() {
    return (
        <FormTool
            name="Unit Price Comparison"
            description="Unit Price Comparison calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Total","type":"number","placeholder":"100"},{"id":"b","label":"People / count","type":"number","placeholder":"4"}]}
            calculate={(fields) => unitPriceComparison(fields)}
        />
    );
}
