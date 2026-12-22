"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "grade",
        "label": "Grade",
        "defaultValue": "teal-orange",
        "kind": "select",
        "options": [
            {
                "value": "teal-orange",
                "label": "Teal and orange"
            },
            {
                "value": "cinematic",
                "label": "Cinematic"
            },
            {
                "value": "matte",
                "label": "Matte"
            },
            {
                "value": "bleach-bypass",
                "label": "Bleach bypass"
            },
            {
                "value": "cross-process",
                "label": "Cross process"
            },
            {
                "value": "sunset",
                "label": "Sunset"
            },
            {
                "value": "cold-steel",
                "label": "Cold steel"
            },
            {
                "value": "kodachrome-style",
                "label": "Rich slide film"
            }
        ]
    },
    {
        "id": "amount",
        "label": "Amount (%)",
        "defaultValue": "100",
        "kind": "range",
        "min": 0,
        "max": 100
    }
];

export function LutColorGradingPage() {
    return <ImageFilterTool name="LUT Color Grading" description="Apply film-style colour grades to photos." controls={CONTROLS} filter="grade" />;
}
