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

export function SepiaFilterPage() {
    return <ImageFilterTool name="Sepia Filter" description="Give photos a warm, antique sepia tone." controls={CONTROLS} filter="sepia" />;
}
