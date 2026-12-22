"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { resolution } from "@/lib/extra-tools";

const FIELDS: CalculatorField[] = [
    {
        "id": "width",
        "label": "Width (px)",
        "defaultValue": "2560"
    },
    {
        "id": "height",
        "label": "Height (px)",
        "defaultValue": "1440"
    },
    {
        "id": "diagonal",
        "label": "Screen size (inches, optional)",
        "defaultValue": "27"
    }
];

export function ResolutionCalculatorPage() {
    return <CalculatorTool name="Resolution Calculator" description="Calculate aspect ratio, megapixels and pixel density for a screen resolution." fields={FIELDS} compute={resolution} />;
}
