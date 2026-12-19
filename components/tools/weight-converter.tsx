"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { weightConverter } from "@/lib/tools/calc";

export function WeightConverterPage() {
    return (
        <FormTool
            name="Weight Converter"
            description="Weight Converter calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => weightConverter(fields)}
        />
    );
}
