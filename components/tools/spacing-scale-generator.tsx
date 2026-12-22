"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { spacingScale } from "@/lib/design-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "base",
        "label": "Base unit (px)",
        "defaultValue": "4"
    },
    {
        "id": "steps",
        "label": "Steps",
        "defaultValue": "10"
    },
    {
        "id": "mode",
        "label": "Progression",
        "defaultValue": "linear",
        "kind": "select",
        "options": [
            {
                "value": "linear",
                "label": "Linear (×1, ×2, ×3…)"
            },
            {
                "value": "geometric",
                "label": "Doubling (×1, ×2, ×4…)"
            },
            {
                "value": "fibonacci",
                "label": "Fibonacci"
            }
        ]
    }
];

export function SpacingScaleGeneratorPage() {
    return <CalculatorTool name="Spacing Scale Generator" description="Generate a consistent spacing scale (linear, doubling or Fibonacci)." fields={FIELDS} compute={spacingScale} />;
}
