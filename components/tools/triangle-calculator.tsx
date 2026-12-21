"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { triangleCalculator } from "@/lib/tools/calc";

export function TriangleCalculatorPage() {
    return (
        <FormTool
            name="Triangle Calculator"
            description="Triangle Calculator calculates the area of a triangle in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Side a","type":"number","placeholder":"3"},{"id":"b","label":"Side b","type":"number","placeholder":"4"},{"id":"c","label":"Side c","type":"number","placeholder":"5"}]}
            calculate={(fields) => triangleCalculator(fields)}
        />
    );
}
