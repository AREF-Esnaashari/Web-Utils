"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { colorTemperatureConverter } from "@/lib/tools/design";

export function ColorTemperatureConverterPage() {
    return (
        <FormTool
            name="Color Temperature Converter"
            description="Color Temperature Converter generates CSS or design output in this browser."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"10"}]}
            calculate={(fields) => colorTemperatureConverter(fields)}
        />
    );
}
