"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { relativeTime } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "date",
        "label": "Date or date-time",
        "defaultValue": "2025-12-25",
        "hint": "e.g. 2025-12-25 or 2025-12-25T18:00"
    },
    {
        "id": "from",
        "label": "Compared with (empty = now)",
        "defaultValue": ""
    }
];

export function RelativeTimeCalculatorPage() {
    return <CalculatorTool name="Relative Time Calculator" description="Show how long ago or how far away a date is, like '3 days ago'." fields={FIELDS} compute={relativeTime} />;
}
