"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "size",
        "label": "Pixel size",
        "defaultValue": "10",
        "kind": "range",
        "min": 2,
        "max": 64
    },
    {
        "id": "levels",
        "label": "Colour levels (0 = off)",
        "defaultValue": "0",
        "kind": "range",
        "min": 0,
        "max": 16
    }
];

export function PixelArtEffectPage() {
    return <ImageFilterTool name="Pixel Art Effect" description="Turn a photo into retro pixel art." controls={CONTROLS} filter="pixelate" />;
}
