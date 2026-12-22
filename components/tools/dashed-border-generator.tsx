"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { dashedBorder } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "color",
        "label": "Border colour",
        "defaultValue": "#334155",
        "kind": "color"
    },
    {
        "id": "width",
        "label": "Border width",
        "defaultValue": "2",
        "kind": "number",
        "min": 1,
        "max": 20
    },
    {
        "id": "dash",
        "label": "Dash length",
        "defaultValue": "12",
        "kind": "number",
        "min": 1,
        "max": 100
    },
    {
        "id": "gap",
        "label": "Gap",
        "defaultValue": "8",
        "kind": "number",
        "min": 1,
        "max": 100
    },
    {
        "id": "radius",
        "label": "Corner radius",
        "defaultValue": "12",
        "kind": "number",
        "min": 0,
        "max": 100
    },
    {
        "id": "cap",
        "label": "Dash ends",
        "defaultValue": "square",
        "kind": "select",
        "options": [
            {
                "value": "square",
                "label": "Square"
            },
            {
                "value": "round",
                "label": "Round"
            }
        ]
    }
];

export function DashedBorderGeneratorPage() {
    return <CssPreviewTool name="Dashed Border Generator" description="Create dashed borders with custom dash length, gap and corner radius." fields={FIELDS} generate={dashedBorder} filename="dashed-border-generator.css" />;
}
