"use client";

import { FormTool } from "@/components/tools/_form-tool";
import { expenseReport } from "@/lib/tools/business";

export function ExpenseReportPage() {
    return (
        <FormTool
            name="Expense Report"
            description="Expense Report handles the business calculation or document locally."
            fields={[{"id":"a","label":"Value","type":"number","placeholder":"100"},{"id":"b","label":"Second value / rate","type":"number","placeholder":"10"},{"id":"c","label":"Years / extra","type":"number","placeholder":"1"}]}
            calculate={(fields) => expenseReport(fields)}
        />
    );
}
