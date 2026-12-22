"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "levels",
        "label": "Levels per channel",
        "defaultValue": "4",
        "kind": "range",
        "min": 2,
        "max": 16
    }
];

export function PosterizeImagePage() {
    return <ImageFilterTool name="Posterize Image" description="Reduce an image to a few colour levels for a poster look." controls={CONTROLS} filter="posterize" />;
}
