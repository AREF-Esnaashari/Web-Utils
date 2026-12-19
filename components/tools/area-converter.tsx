"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { areaConverter } from "@/lib/tools/calc";

export function AreaConverterPage() {
    return (
        <FormTool
            name="Area Converter"
            description="Area Converter calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => areaConverter(fields)}
        />
    );
}
