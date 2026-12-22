"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "square",
        "label": "Crop to square",
        "defaultValue": "true",
        "kind": "checkbox"
    },
    {
        "id": "color",
        "label": "Frame colour",
        "defaultValue": "#fafaf7",
        "kind": "color"
    }
];

export function PolaroidFrameMakerPage() {
    return <ImageFilterTool name="Polaroid Frame Maker" description="Put a photo in an instant-film style frame." controls={CONTROLS} filter="polaroid" />;
}
