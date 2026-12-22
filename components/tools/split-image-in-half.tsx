"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "part",
        "label": "Half",
        "defaultValue": "left",
        "kind": "select",
        "options": [
            {
                "value": "left",
                "label": "Left half"
            },
            {
                "value": "right",
                "label": "Right half"
            },
            {
                "value": "top",
                "label": "Top half"
            },
            {
                "value": "bottom",
                "label": "Bottom half"
            }
        ]
    }
];

export function SplitImageInHalfPage() {
    return <ImageFilterTool name="Split Image In Half" description="Cut an image into left and right or top and bottom halves." controls={CONTROLS} filter="split" />;
}
