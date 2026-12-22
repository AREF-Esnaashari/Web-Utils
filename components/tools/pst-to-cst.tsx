"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { convertTimeZone } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "time",
        "label": "Pacific time",
        "defaultValue": "09:00"
    },
    {
        "id": "date",
        "label": "Date (empty = today)",
        "defaultValue": "",
        "hint": "YYYY-MM-DD"
    }
];

const compute = (values: Record<string, string>) => convertTimeZone(values, {"from":"America/Los_Angeles","to":"America/Chicago"});

export function PstToCstPage() {
    return <CalculatorTool name="PST To CST" description="Convert Pacific Time (PST/PDT) to Central Time (CST/CDT)." fields={FIELDS} compute={compute} />;
}
