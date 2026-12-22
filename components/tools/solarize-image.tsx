"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "threshold",
        "label": "Threshold",
        "defaultValue": "128",
        "kind": "range",
        "min": 0,
        "max": 255
    }
];

export function SolarizeImagePage() {
    return <ImageFilterTool name="Solarize Image" description="Apply a solarize effect that inverts bright tones." controls={CONTROLS} filter="solarize" />;
}
