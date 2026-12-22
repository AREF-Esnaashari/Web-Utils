"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "gamma",
        "label": "Gamma",
        "defaultValue": "1.6",
        "kind": "range",
        "min": 0.2,
        "max": 4,
        "step": 0.05
    }
];

export function GammaCorrectionPage() {
    return <ImageFilterTool name="Gamma Correction" description="Brighten or darken midtones with gamma correction." controls={CONTROLS} filter="gamma" />;
}
