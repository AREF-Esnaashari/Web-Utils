"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "device",
        "label": "Device",
        "defaultValue": "laptop",
        "kind": "select",
        "options": [
            {
                "value": "laptop",
                "label": "Laptop"
            },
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

export function LaptopMockupPage() {
    return <ImageFilterTool name="Laptop Mockup" description="Place a screenshot on a laptop screen." controls={CONTROLS} filter="device" defaultFormat="png" />;
}
