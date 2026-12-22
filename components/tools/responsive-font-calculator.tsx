"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { clampCss } from "@/lib/design-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "minSize",
        "label": "Minimum font size (px)",
        "defaultValue": "16"
    },
    {
        "id": "maxSize",
        "label": "Maximum font size (px)",
        "defaultValue": "24"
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

export function ResponsiveFontCalculatorPage() {
    return <CalculatorTool name="Responsive Font Calculator" description="Create a fluid font size with CSS clamp() between two viewports." fields={FIELDS} compute={clampCss} />;
}
