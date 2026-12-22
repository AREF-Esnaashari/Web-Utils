"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { convertTimeZone } from "@/lib/misc-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "time",
        "label": "Eastern time",
        "defaultValue": "09:00"
    },
    {
        "id": "date",
        "label": "Date (empty = today)",
        "defaultValue": "",
        "hint": "YYYY-MM-DD"
    }
];

const compute = (values: Record<string, string>) => convertTimeZone(values, {"from":"America/New_York","to":"UTC"});

export function EstToUtcPage() {
    return <CalculatorTool name="EST To UTC" description="Convert Eastern Time (EST/EDT) to UTC." fields={FIELDS} compute={compute} />;
}
