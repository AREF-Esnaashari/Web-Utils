"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { palette } from "@/lib/design-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "color",
        "label": "Base colour",
        "defaultValue": "#3b82f6"
    }
];

export function PaletteGeneratorPage() {
    return <CalculatorTool name="Palette Generator" description="Generate complementary, analogous, triadic and tonal palettes from one colour." fields={FIELDS} compute={palette} />;
}
