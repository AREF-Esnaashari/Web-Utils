"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "ratio",
        "label": "Ratio",
        "type": "select",
        "defaultValue": "1:1",
        "options": [
            {
                "value": "1:1",
                "label": "1:1"
            },
            {
                "value": "4:3",
                "label": "4:3"
            },
            {
                "value": "3:2",
                "label": "3:2"
            },
            {
                "value": "16:9",
                "label": "16:9"
            },
            {
                "value": "9:16",
                "label": "9:16"
            },
            {
                "value": "4:5",
                "label": "4:5"
            },
            {
                "value": "2:3",
                "label": "2:3"
            }
        ]
    },
    {
        "id": "position",
        "label": "Keep",
        "type": "select",
        "defaultValue": "center",
        "options": [
            {
                "value": "start",
                "label": "Left or top"
            },
            {
                "value": "center",
                "label": "Centre"
            },
            {
                "value": "end",
                "label": "Right or bottom"
            }
        ]
    },
    {
        "id": "format",
        "label": "Format",
        "type": "select",
        "defaultValue": "keep",
        "options": [
            {
                "value": "keep",
                "label": "Same as input"
            },
            {
                "value": "png",
                "label": "PNG"
            },
            {
                "value": "jpeg",
                "label": "JPG"
            },
            {
                "value": "webp",
                "label": "WebP"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { batchCropRatio } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return batchCropRatio(inputs, fields);
}

export function BatchCropToRatioPage() {
    return <FileTool name="Batch Crop To Ratio" description="Crop many images to the same aspect ratio." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
