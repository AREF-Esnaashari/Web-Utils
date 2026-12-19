"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { mortgageCalculator } from "@/lib/tools/calc";

export function MortgageCalculatorPage() {
    return (
        <FormTool
            name="Mortgage Calculator"
            description="Mortgage Calculator handles the business calculation or document locally."
            fields={[{"id":"a","label":"Start date","type":"text","placeholder":"2000-01-01"},{"id":"b","label":"End date or days","type":"text","placeholder":"2026-12-12"}]}
            calculate={(fields) => mortgageCalculator(fields)}
        />
    );
}
