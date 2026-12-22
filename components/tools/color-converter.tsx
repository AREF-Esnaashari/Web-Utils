"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { colorConvert } from "@/lib/design-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "color",
        "label": "Colour",
        "defaultValue": "#1e90ff",
        "hint": "HEX, rgb(), hsl() or a CSS colour name"
    }
];

export function ColorConverterPage() {
    return <CalculatorTool name="Color Converter" description="Convert colours between HEX, RGB, HSL, HSV, CMYK and OKLCH." fields={FIELDS} compute={colorConvert} />;
}
