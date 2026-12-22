"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { neoBrutalism } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "sample",
        "label": "Label",
        "defaultValue": "Click me",
        "kind": "text"
    },
    {
        "id": "color",
        "label": "Fill colour",
        "defaultValue": "#fde047",
        "kind": "color"
    },
    {
        "id": "border",
        "label": "Border and shadow colour",
        "defaultValue": "#000000",
        "kind": "color"
    },
    {
        "id": "width",
        "label": "Border width",
        "defaultValue": "3",
        "kind": "number",
        "min": 1,
        "max": 10
    },
    {
        "id": "offset",
        "label": "Shadow offset",
        "defaultValue": "6",
        "kind": "number",
        "min": 0,
        "max": 30
    },
    {
        "id": "radius",
        "label": "Corner radius",
        "defaultValue": "8",
        "kind": "number",
        "min": 0,
        "max": 40
    },
    {
        "id": "background",
        "label": "Background",
        "defaultValue": "#ffffff",
        "kind": "color"
    }
];

export function NeoBrutalismGeneratorPage() {
    return <CssPreviewTool name="Neo Brutalism Generator" description="Create bold neo-brutalist boxes and buttons with hard shadows." fields={FIELDS} generate={neoBrutalism} filename="neo-brutalism-generator.css" />;
}
