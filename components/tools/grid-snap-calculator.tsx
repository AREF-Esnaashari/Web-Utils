"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { gridSnap } from "@/lib/design-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "value",
        "label": "Value",
        "defaultValue": "37"
    },
    {
        "id": "grid",
        "label": "Grid size",
        "defaultValue": "8"
    },
    {
        "id": "offset",
        "label": "Offset (optional)",
        "defaultValue": ""
    }
];

export function GridSnapCalculatorPage() {
    return <CalculatorTool name="Grid Snap Calculator" description="Snap a value to the nearest grid step, up or down." fields={FIELDS} compute={gridSnap} />;
}
