"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "dark",
        "label": "Shadow colour",
        "defaultValue": "#1e3a8a",
        "kind": "color"
    },
    {
        "id": "light",
        "label": "Highlight colour",
        "defaultValue": "#fbbf24",
        "kind": "color"
    }
];

export function DuotoneEffectPage() {
    return <ImageFilterTool name="Duotone Effect" description="Map an image to two colours for a bold duotone look." controls={CONTROLS} filter="duotone" />;
}
