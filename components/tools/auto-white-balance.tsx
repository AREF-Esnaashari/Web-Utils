"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "strength",
        "label": "Strength (%)",
        "defaultValue": "100",
        "kind": "range",
        "min": 0,
        "max": 100
    }
];

export function AutoWhiteBalancePage() {
    return <ImageFilterTool name="Auto White Balance" description="Remove colour casts from photos automatically." controls={CONTROLS} filter="white-balance" />;
}
