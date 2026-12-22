"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { viewportUnits } from "@/lib/design-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "px",
        "label": "Size (px)",
        "defaultValue": "48"
    },
    {
        "id": "width",
        "label": "Viewport width (px)",
        "defaultValue": "1440"
    },
    {
        "id": "height",
        "label": "Viewport height (px)",
        "defaultValue": "900"
    }
];

export function ViewportUnitCalculatorPage() {
    return <CalculatorTool name="Viewport Unit Calculator" description="Convert pixels to vw, vh, vmin and vmax for a viewport size." fields={FIELDS} compute={viewportUnits} />;
}
