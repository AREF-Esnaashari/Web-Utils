"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { cssGrid } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "columns",
        "label": "Columns",
        "defaultValue": "3",
        "kind": "number",
        "min": 1,
        "max": 12
    },
    {
        "id": "rows",
        "label": "Rows",
        "defaultValue": "2",
        "kind": "number",
        "min": 1,
        "max": 12
    },
    {
        "id": "gap",
        "label": "Gap",
        "defaultValue": "16",
        "kind": "number",
        "min": 0,
        "max": 64
    },
    {
        "id": "responsive",
        "label": "Responsive (auto-fill)",
        "defaultValue": "false",
        "kind": "checkbox"
    },
    {
        "id": "minWidth",
        "label": "Minimum column width (px)",
        "defaultValue": "160",
        "kind": "text"
    }
];

export function CssGridGeneratorPage() {
    return <CssPreviewTool name="CSS Grid Generator" description="Generate CSS grid layouts with columns, rows and gaps." fields={FIELDS} generate={cssGrid} filename="css-grid-generator.css" />;
}
