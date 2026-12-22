"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { printableCalendar } from "@/lib/extra-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "year",
        "label": "Year",
        "type": "number",
        "defaultValue": "2026"
    },
    {
        "id": "month",
        "label": "Month",
        "type": "select",
        "defaultValue": "all",
        "options": [
            {
                "value": "all",
                "label": "Whole year"
            },
            {
                "value": "1",
                "label": "January"
            },
            {
                "value": "2",
                "label": "February"
            },
            {
                "value": "3",
                "label": "March"
            },
            {
                "value": "4",
                "label": "April"
            },
            {
                "value": "5",
                "label": "May"
            },
            {
                "value": "6",
                "label": "June"
            },
            {
                "value": "7",
                "label": "July"
            },
            {
                "value": "8",
                "label": "August"
            },
            {
                "value": "9",
                "label": "September"
            },
            {
                "value": "10",
                "label": "October"
            },
            {
                "value": "11",
                "label": "November"
            },
            {
                "value": "12",
                "label": "December"
            }
        ]
    },
    {
        "id": "start",
        "label": "Week starts on",
        "type": "select",
        "defaultValue": "sunday",
        "options": [
            {
                "value": "sunday",
                "label": "Sunday"
            },
            {
                "value": "monday",
                "label": "Monday"
            }
        ]
    }
];

export function PrintableCalendarPage() {
    return <FormTool name="Printable Calendar" description="Generate a printable monthly or yearly calendar." fields={FIELDS} calculate={(fields) => printableCalendar(fields)} />;
}
