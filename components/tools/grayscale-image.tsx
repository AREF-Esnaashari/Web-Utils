"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "amount",
        "label": "Intensity (%)",
        "defaultValue": "100",
        "kind": "range",
        "min": 0,
        "max": 100
    }
];

export function GrayscaleImagePage() {
    return <ImageFilterTool name="Grayscale Image" description="Turn photos black and white with adjustable intensity." controls={CONTROLS} filter="grayscale" />;
}
