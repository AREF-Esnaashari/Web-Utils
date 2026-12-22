"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "levels",
        "label": "Levels",
        "defaultValue": "2",
        "kind": "range",
        "min": 2,
        "max": 16
    },
    {
        "id": "color",
        "label": "Keep colour",
        "defaultValue": "false",
        "kind": "checkbox"
    }
];

export function ImageDitheringPage() {
    return <ImageFilterTool name="Image Dithering" description="Dither images to a few colours with Floyd-Steinberg error diffusion." controls={CONTROLS} filter="dither" />;
}
