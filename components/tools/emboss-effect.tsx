"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "strength",
        "label": "Strength (%)",
        "defaultValue": "100",
        "kind": "range",
        "min": 10,
        "max": 300
    },
    {
        "id": "gray",
        "label": "Grey emboss",
        "defaultValue": "true",
        "kind": "checkbox"
    }
];

export function EmbossEffectPage() {
    return <ImageFilterTool name="Emboss Effect" description="Give an image a raised, embossed look." controls={CONTROLS} filter="emboss" />;
}
