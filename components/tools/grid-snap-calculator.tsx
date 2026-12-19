"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { gridSnapCalculator } from "@/lib/tools/design";

export function GridSnapCalculatorPage() {
    return (
        <FormTool
            name="Grid Snap Calculator"
            description="Grid Snap Calculator generates CSS or design output in this browser."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => gridSnapCalculator(fields)}
        />
    );
}
