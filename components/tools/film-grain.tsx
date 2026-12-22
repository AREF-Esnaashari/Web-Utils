"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "amount",
        "label": "Amount",
        "defaultValue": "25",
        "kind": "range",
        "min": 0,
        "max": 100
    },
    {
        "id": "seed",
        "label": "Seed",
        "defaultValue": "7",
        "kind": "range",
        "min": 1,
        "max": 999
    },
    {
        "id": "mono",
        "label": "Monochrome grain",
        "defaultValue": "true",
        "kind": "checkbox"
    }
];

export function FilmGrainPage() {
    return <ImageFilterTool name="Film Grain" description="Add natural film grain noise to a photo." controls={CONTROLS} filter="film-grain" />;
}
