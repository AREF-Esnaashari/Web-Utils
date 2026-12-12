"use client";

import { FormTool } from "@/components/tools/_form-tool";
import { unitConverter } from "@/lib/tools/calc";

export function UnitConverterPage() {
    return (
        <FormTool
            name="Unit Converter"
            description="Unit Converter calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => unitConverter(fields)}
        />
    );
}
