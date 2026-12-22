"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { pxRemEm } from "@/lib/design-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "value",
        "label": "Value",
        "defaultValue": "24"
    },
    {
        "id": "unit",
        "label": "Unit",
        "defaultValue": "px",
        "kind": "select",
        "options": [
            {
                "value": "px",
                "label": "px"
            },
            {
                "value": "rem",
                "label": "rem"
            },
            {
                "value": "em",
                "label": "em"
            },
            {
                "value": "pt",
                "label": "pt"
            },
            {
                "value": "%",
                "label": "%"
            }
        ]
    },
    {
        "id": "base",
        "label": "Root font size (px)",
        "defaultValue": "16"
    }
];

export function PxRemEmConverterPage() {
    return <CalculatorTool name="PX REM EM Converter" description="Convert between px, rem, em, pt and percent." fields={FIELDS} compute={pxRemEm} />;
}
