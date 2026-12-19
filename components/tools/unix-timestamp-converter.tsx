"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { unixTimestampConverter } from "@/lib/tools/calc";

export function UnixTimestampConverterPage() {
    return (
        <FormTool
            name="Unix Timestamp Converter"
            description="Unix Timestamp Converter calculates the result in this browser. Nothing is uploaded."
            fields={[]}
            calculate={(fields) => unixTimestampConverter(fields)}
        />
    );
}
