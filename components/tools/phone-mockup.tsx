"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "device",
        "label": "Device",
        "defaultValue": "phone",
        "kind": "select",
        "options": [
            {
                "value": "phone",
                "label": "Phone"
            },
            {
                "value": "tablet",
                "label": "Tablet"
            }
        ]
    },
    {
        "id": "color",
        "label": "Frame colour",
        "defaultValue": "#1f2937",
        "kind": "color"
    }
];

export function PhoneMockupPage() {
    return <ImageFilterTool name="Phone Mockup" description="Place a screenshot inside a phone or tablet frame." controls={CONTROLS} filter="device" defaultFormat="png" />;
}
