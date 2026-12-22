"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "preset",
        "label": "Filter",
        "defaultValue": "vintage",
        "kind": "select",
        "options": [
            {
                "value": "vintage",
                "label": "Vintage"
            },
            {
                "value": "warm",
                "label": "Warm"
            },
            {
                "value": "cool",
                "label": "Cool"
            },
            {
                "value": "noir",
                "label": "Noir"
            },
            {
                "value": "vivid",
                "label": "Vivid"
            },
            {
                "value": "faded",
                "label": "Faded"
            },
            {
                "value": "dramatic",
                "label": "Dramatic"
            }
        ]
    },
    {
        "id": "amount",
        "label": "Strength (%)",
        "defaultValue": "100",
        "kind": "range",
        "min": 0,
        "max": 100
    }
];

export function ImageFiltersPage() {
    return <ImageFilterTool name="Image Filters" description="Apply photo filter presets like vintage, warm, cool, noir and vivid." controls={CONTROLS} filter="preset" />;
}
