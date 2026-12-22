"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { cssLoader } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "type",
        "label": "Type",
        "defaultValue": "spinner",
        "kind": "select",
        "options": [
            {
                "value": "spinner",
                "label": "spinner"
            },
            {
                "value": "dots",
                "label": "dots"
            },
            {
                "value": "bars",
                "label": "bars"
            },
            {
                "value": "pulse",
                "label": "pulse"
            }
        ]
    },
    {
        "id": "color",
        "label": "Colour",
        "defaultValue": "#6366f1",
        "kind": "color"
    },
    {
        "id": "size",
        "label": "Size",
        "defaultValue": "48",
        "kind": "number",
        "min": 16,
        "max": 160
    },
    {
        "id": "speed",
        "label": "Duration (s)",
        "defaultValue": "1",
        "kind": "number",
        "min": 0.2,
        "max": 5,
        "step": 0.1
    }
];

export function CssLoaderGeneratorPage() {
    return <CssPreviewTool name="CSS Loader Generator" description="Create pure-CSS loading spinners, dots, bars and pulses." fields={FIELDS} generate={cssLoader} filename="css-loader-generator.css" />;
}
