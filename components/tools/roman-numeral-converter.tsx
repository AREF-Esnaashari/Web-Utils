"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { romanNumeralConverter } from "@/lib/tools/calc";

export function RomanNumeralConverterPage() {
    return (
        <FormTool
            name="Roman Numeral Converter"
            description="Roman Numeral Converter calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"10"}]}
            calculate={(fields) => romanNumeralConverter(fields)}
        />
    );
}
