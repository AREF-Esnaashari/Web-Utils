"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";
import { base64Report } from "@/lib/image/reports";

const CONTROLS: ImageControl[] = [
    {
        "id": "format",
        "label": "Output",
        "defaultValue": "dataurl",
        "kind": "select",
        "options": [
            {
                "value": "dataurl",
                "label": "Data URL"
            },
            {
                "value": "raw",
                "label": "Raw Base64"
            },
            {
                "value": "css",
                "label": "CSS background"
            },
            {
                "value": "html",
                "label": "HTML <img>"
            },
            {
                "value": "markdown",
                "label": "Markdown"
            },
            {
                "value": "json",
                "label": "JSON"
            }
        ]
    }
];

const report: NonNullable<Parameters<typeof ImageFilterTool>[0]["report"]> = async (_img, values, file) => base64Report(new Uint8Array(await file.arrayBuffer()), file.type, values.format);

export function ImageToBase64Page() {
    return <ImageFilterTool name="Image To Base64" description="Convert an image to a Base64 data URL, CSS, HTML or Markdown snippet." controls={CONTROLS} report={report} reportFile="image-to-base64.txt" />;
}
