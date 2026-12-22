"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { contrastCheck } from "@/lib/design-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "foreground",
        "label": "Text colour",
        "defaultValue": "#1f2937"
    },
    {
        "id": "background",
        "label": "Background colour",
        "defaultValue": "#ffffff"
    }
];

export function ContrastCheckerPage() {
    return <CalculatorTool name="Contrast Checker" description="Check WCAG colour contrast between text and background colours." fields={FIELDS} compute={contrastCheck} />;
}
