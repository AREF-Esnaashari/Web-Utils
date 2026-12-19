"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { primeChecker } from "@/lib/tools/calc";

export function PrimeCheckerPage() {
    return (
        <FormTool
            name="Prime Checker"
            description="Prime Checker calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"10"}]}
            calculate={(fields) => primeChecker(fields)}
        />
    );
}
