"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";
import { imageToAscii } from "@/lib/image/filters";

const CONTROLS: ImageControl[] = [
    {
        "id": "columns",
        "label": "Width (characters)",
        "defaultValue": "100",
        "kind": "range",
        "min": 20,
        "max": 250
    },
    {
        "id": "ramp",
        "label": "Characters",
        "defaultValue": "standard",
        "kind": "select",
        "options": [
            {
                "value": "standard",
                "label": "Standard"
            },
            {
                "value": "detailed",
                "label": "Detailed"
            },
            {
                "value": "blocks",
                "label": "Blocks"
            }
        ]
    },
    {
        "id": "invert",
        "label": "Invert (for dark backgrounds)",
        "defaultValue": "false",
        "kind": "checkbox"
    }
];

const report: NonNullable<Parameters<typeof ImageFilterTool>[0]["report"]> = (img, values) => imageToAscii(img, Number(values.columns), values.ramp, values.invert === "true");

export function ImageToAsciiPage() {
    return <ImageFilterTool name="Image To ASCII" description="Convert a picture into ASCII art text." controls={CONTROLS} report={report} reportFile="image-to-ascii.txt" />;
}
