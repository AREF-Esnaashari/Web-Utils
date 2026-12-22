"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { clampCss } from "@/lib/design-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "minSize",
        "label": "Minimum size (px)",
        "defaultValue": "24"
    },
    {
        "id": "maxSize",
        "label": "Maximum size (px)",
        "defaultValue": "64"
    },
    {
        "id": "minViewport",
        "label": "Minimum viewport (px)",
        "defaultValue": "375"
    },
    {
        "id": "maxViewport",
        "label": "Maximum viewport (px)",
        "defaultValue": "1440"
    },
    {
        "id": "base",
        "label": "Root font size (px)",
        "defaultValue": "16"
    }
];

export function CssClampGeneratorPage() {
    return <CalculatorTool name="CSS Clamp Generator" description="Generate a CSS clamp() for fluid spacing or sizes between two viewports." fields={FIELDS} compute={clampCss} />;
}
