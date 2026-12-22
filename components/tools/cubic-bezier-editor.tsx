"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { cubicBezier } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "x1",
        "label": "x1",
        "defaultValue": "0.25",
        "kind": "number",
        "min": 0,
        "max": 1,
        "step": 0.01
    },
    {
        "id": "y1",
        "label": "y1",
        "defaultValue": "0.1",
        "kind": "number",
        "min": -1,
        "max": 2,
        "step": 0.01
    },
    {
        "id": "x2",
        "label": "x2",
        "defaultValue": "0.25",
        "kind": "number",
        "min": 0,
        "max": 1,
        "step": 0.01
    },
    {
        "id": "y2",
        "label": "y2",
        "defaultValue": "1",
        "kind": "number",
        "min": -1,
        "max": 2,
        "step": 0.01
    },
    {
        "id": "duration",
        "label": "Transition duration (s)",
        "defaultValue": "0.4",
        "kind": "number",
        "min": 0.1,
        "max": 5,
        "step": 0.1
    }
];

export function CubicBezierEditorPage() {
    return <CssPreviewTool name="Cubic Bezier Editor" description="Design custom CSS easing curves with cubic-bezier()." fields={FIELDS} generate={cubicBezier} filename="cubic-bezier-editor.css" />;
}
