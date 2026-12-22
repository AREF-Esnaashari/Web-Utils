"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "degrees",
        "label": "Rotate",
        "type": "select",
        "defaultValue": "90",
        "options": [
            {
                "value": "0",
                "label": "None"
            },
            {
                "value": "90",
                "label": "90° clockwise"
            },
            {
                "value": "180",
                "label": "180°"
            },
            {
                "value": "270",
                "label": "90° anticlockwise"
            }
        ]
    },
    {
        "id": "flip",
        "label": "Flip",
        "type": "select",
        "defaultValue": "none",
        "options": [
            {
                "value": "none",
                "label": "None"
            },
            {
                "value": "horizontal",
                "label": "Horizontal"
            },
            {
                "value": "vertical",
                "label": "Vertical"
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
    const { batchRotate } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return batchRotate(inputs, fields);
}

export function BatchImageRotatePage() {
    return <FileTool name="Batch Image Rotate" description="Rotate or flip many images at once." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
