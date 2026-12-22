"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "type",
        "label": "Colour vision",
        "defaultValue": "deuteranopia",
        "kind": "select",
        "options": [
            {
                "value": "protanopia",
                "label": "Protanopia (no red cones)"
            },
            {
                "value": "deuteranopia",
                "label": "Deuteranopia (no green cones)"
            },
            {
                "value": "tritanopia",
                "label": "Tritanopia (no blue cones)"
            },
            {
                "value": "achromatopsia",
                "label": "Achromatopsia (no colour)"
            }
        ]
    },
    {
        "id": "severity",
        "label": "Severity (%)",
        "defaultValue": "100",
        "kind": "range",
        "min": 0,
        "max": 100
    }
];

export function ColorBlindnessSimulatorPage() {
    return <ImageFilterTool name="Color Blindness Simulator" description="See how an image looks with protanopia, deuteranopia, tritanopia or achromatopsia." controls={CONTROLS} filter="cvd" />;
}
