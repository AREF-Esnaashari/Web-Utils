"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { aspectRatio } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "width",
        "label": "Width",
        "defaultValue": "1920"
    },
    {
        "id": "height",
        "label": "Height",
        "defaultValue": "1080"
    },
    {
        "id": "newWidth",
        "label": "New width (optional)",
        "defaultValue": ""
    },
    {
        "id": "newHeight",
        "label": "New height (optional)",
        "defaultValue": ""
    }
];

export function AspectRatioCalculatorPage() {
    return <CalculatorTool name="Aspect Ratio Calculator" description="Find an aspect ratio and resize while keeping proportions." fields={FIELDS} compute={aspectRatio} />;
}
