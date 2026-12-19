"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { printableCalendar } from "@/lib/tools/calc";

export function PrintableCalendarPage() {
    return (
        <FormTool
            name="Printable Calendar"
            description="Printable Calendar calculates the result in this browser. Nothing is uploaded."
            fields={[{"id":"a","label":"Name / title","type":"text","placeholder":"Acme"},{"id":"b","label":"Amount or details","type":"text","placeholder":"100"},{"id":"c","label":"Notes","type":"text"}]}
            calculate={(fields) => printableCalendar(fields)}
        />
    );
}
