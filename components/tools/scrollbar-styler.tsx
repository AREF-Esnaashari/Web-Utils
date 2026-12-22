"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { scrollbarStyle } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "thumb",
        "label": "Thumb colour",
        "defaultValue": "#6366f1",
        "kind": "color"
    },
    {
        "id": "track",
        "label": "Track colour",
        "defaultValue": "#e5e7eb",
        "kind": "color"
    },
    {
        "id": "width",
        "label": "Width",
        "defaultValue": "10",
        "kind": "number",
        "min": 2,
        "max": 30
    },
    {
        "id": "radius",
        "label": "Thumb radius",
        "defaultValue": "8",
        "kind": "number",
        "min": 0,
        "max": 15
    }
];

export function ScrollbarStylerPage() {
    return <CssPreviewTool name="Scrollbar Styler" description="Style scrollbars with CSS for Chrome, Edge, Safari and Firefox." fields={FIELDS} generate={scrollbarStyle} filename="scrollbar-styler.css" />;
}
