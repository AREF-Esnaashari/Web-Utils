"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { cookingConverter } from "@/lib/tools/calc";

export function CookingConverterPage() {
    return (
        <FormTool
            name="Cooking Converter"
            description="Cooking Converter calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => cookingConverter(fields)}
        />
    );
}
