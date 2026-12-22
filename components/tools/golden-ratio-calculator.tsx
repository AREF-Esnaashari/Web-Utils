"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { goldenRatio } from "@/lib/design-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "value",
        "label": "Length",
        "defaultValue": "960"
    }
];

export function GoldenRatioCalculatorPage() {
    return <CalculatorTool name="Golden Ratio Calculator" description="Split a length by the golden ratio (φ ≈ 1.618)." fields={FIELDS} compute={goldenRatio} />;
}
