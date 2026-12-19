"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { temperatureConverter } from "@/lib/tools/calc";

export function TemperatureConverterPage() {
    return (
        <FormTool
            name="Temperature Converter"
            description="Temperature Converter calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"10"}]}
            calculate={(fields) => temperatureConverter(fields)}
        />
    );
}
