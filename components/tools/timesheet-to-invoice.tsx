"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { timesheetToInvoice } from "@/lib/tools/business";

export function TimesheetToInvoicePage() {
    return (
        <FormTool
            name="Timesheet To Invoice"
            description="Timesheet To Invoice handles the business calculation or document locally."
            fields={[{"id":"a","label":"Name / title","type":"text","placeholder":"Acme"},{"id":"b","label":"Amount or details","type":"text","placeholder":"100"},{"id":"c","label":"Notes","type":"text"}]}
            calculate={(fields) => timesheetToInvoice(fields)}
        />
    );
}
