"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { randomTeamGenerator } from "@/lib/tools/calc";

export function RandomTeamGeneratorPage() {
    return (
        <FormTool
            name="Random Team Generator"
            description="Random Team Generator calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Minimum","type":"number","placeholder":"1"},{"id":"b","label":"Maximum","type":"number","placeholder":"100"}]}
            calculate={(fields) => randomTeamGenerator(fields)}
        />
    );
}
