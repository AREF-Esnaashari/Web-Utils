"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { estToUtc } from "@/lib/tools/calc";

export function EstToUtcPage() {
    return (
        <FormTool
            name="Est To UTC"
            description="Est To UTC calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => estToUtc(fields)}
        />
    );
}
