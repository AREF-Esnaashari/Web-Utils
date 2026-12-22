"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "strength",
        "label": "Strength (%)",
        "defaultValue": "60",
        "kind": "range",
        "min": 0,
        "max": 100
    },
    {
        "id": "size",
        "label": "Clear centre (%)",
        "defaultValue": "55",
        "kind": "range",
        "min": 5,
        "max": 95
    }
];

export function VignetteEffectPage() {
    return <ImageFilterTool name="Vignette Effect" description="Darken the edges of a photo with a vignette." controls={CONTROLS} filter="vignette" />;
}
