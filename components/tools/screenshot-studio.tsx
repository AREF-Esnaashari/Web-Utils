"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "padding",
        "label": "Padding (%)",
        "defaultValue": "8",
        "kind": "range",
        "min": 0,
        "max": 30
    },
    {
        "id": "from",
        "label": "Gradient start",
        "defaultValue": "#6366f1",
        "kind": "color"
    },
    {
        "id": "to",
        "label": "Gradient end",
        "defaultValue": "#ec4899",
        "kind": "color"
    },
    {
        "id": "radius",
        "label": "Corner radius (%)",
        "defaultValue": "3",
        "kind": "range",
        "min": 0,
        "max": 15
    },
    {
        "id": "shadow",
        "label": "Shadow (%)",
        "defaultValue": "40",
        "kind": "range",
        "min": 0,
        "max": 100
    }
];

export function ScreenshotStudioPage() {
    return <ImageFilterTool name="Screenshot Studio" description="Make screenshots look polished with a gradient background, padding, rounded corners and shadow." controls={CONTROLS} filter="studio" defaultFormat="png" />;
}
