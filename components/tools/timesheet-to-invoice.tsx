"use client";

import { LineItemDocumentTool } from "@/components/tool-kit/line-item-document";

export function TimesheetToInvoicePage() {
    return (
        <LineItemDocumentTool
            kind="timesheet-invoice"
            name="Timesheet To Invoice"
            description="Turn timesheet entries into an invoice: paste date, task and hours, apply hourly rates, then print or download the invoice with total hours and amount due. Nothing is uploaded."
        />
    );
}
