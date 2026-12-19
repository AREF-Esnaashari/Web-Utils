"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { randomNumberGenerator } from "@/lib/tools/calc";

export function RandomNumberGeneratorPage() {
    return (
        <FormTool
            name="Random Number Generator"
            description="Random Number Generator calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Minimum","type":"number","placeholder":"1"},{"id":"b","label":"Maximum","type":"number","placeholder":"100"}]}
            calculate={(fields) => randomNumberGenerator(fields)}
        />
    );
}
