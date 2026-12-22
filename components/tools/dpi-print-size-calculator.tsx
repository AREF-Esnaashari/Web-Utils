"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { dpiPrintSize } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "width",
        "label": "Width (px)",
        "defaultValue": "3000"
    },
    {
        "id": "height",
        "label": "Height (px)",
        "defaultValue": "2000"
    },
    {
        "id": "dpi",
        "label": "DPI",
        "defaultValue": "300"
    }
];

export function DpiPrintSizeCalculatorPage() {
    return <CalculatorTool name="DPI Print Size Calculator" description="Work out the print size of an image from its pixels and DPI." fields={FIELDS} compute={dpiPrintSize} />;
}
