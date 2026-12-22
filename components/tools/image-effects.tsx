"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "effect",
        "label": "Effect",
        "defaultValue": "sketch",
        "kind": "select",
        "options": [
            {
                "value": "sketch",
                "label": "Pencil sketch"
            },
            {
                "value": "pixel-art",
                "label": "Pixel art"
            },
            {
                "value": "emboss",
                "label": "Emboss"
            },
            {
                "value": "edges",
                "label": "Line art"
            },
            {
                "value": "poster",
                "label": "Poster"
            },
            {
                "value": "noir",
                "label": "Noir"
            },
            {
                "value": "vintage",
                "label": "Vintage"
            },
            {
                "value": "dither",
                "label": "Dither"
            },
            {
                "value": "solarize",
                "label": "Solarize"
            },
            {
                "value": "duotone",
                "label": "Duotone"
            },
            {
                "value": "vignette",
                "label": "Vignette"
            },
            {
                "value": "grain",
                "label": "Film grain"
            }
        ]
    }
];

export function ImageEffectsPage() {
    return <ImageFilterTool name="Image Effects" description="Apply one-click effects like sketch, pixel art and vintage." controls={CONTROLS} filter="effect" />;
}
