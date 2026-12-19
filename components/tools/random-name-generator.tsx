"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { randomNameGenerator } from "@/lib/tools/calc";

export function RandomNameGeneratorPage() {
    return (
        <FormTool
            name="Random Name Generator"
            description="Random Name Generator calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Minimum","type":"number","placeholder":"1"},{"id":"b","label":"Maximum","type":"number","placeholder":"100"}]}
            calculate={(fields) => randomNameGenerator(fields)}
        />
    );
}
