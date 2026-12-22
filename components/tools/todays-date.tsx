"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { todaysDate } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "timezone",
        "label": "Time zone (optional)",
        "defaultValue": "",
        "hint": "IANA name, e.g. Asia/Tokyo"
    }
];

export function TodaysDatePage() {
    return <CalculatorTool name="Todays Date" description="See today's date in several formats, with day of year and week number." fields={FIELDS} compute={todaysDate} />;
}
