"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { cssFilterFromColor } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "color",
        "label": "Target colour",
        "defaultValue": "#e11d48",
        "kind": "color"
    },
    {
        "id": "seed",
        "label": "Attempt",
        "defaultValue": "1",
        "kind": "number",
        "min": 1,
        "max": 999
    }
];

export function CssFilterFromColorPage() {
    return <CssPreviewTool name="CSS Filter From Color" description="Find the CSS filter that turns a black icon into any colour." fields={FIELDS} generate={cssFilterFromColor} filename="css-filter-from-color.css" />;
}
