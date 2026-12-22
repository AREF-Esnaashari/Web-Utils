"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "mode",
        "label": "Mode",
        "type": "select",
        "defaultValue": "max",
        "options": [
            {
                "value": "max",
                "label": "Maximum side"
            },
            {
                "value": "percent",
                "label": "Percentage"
            },
            {
                "value": "exact",
                "label": "Width and height"
            }
        ]
    },
    {
        "id": "maxSide",
        "label": "Maximum side (px)",
        "defaultValue": "1600",
        "type": "number"
    },
    {
        "id": "percent",
        "label": "Percent",
        "defaultValue": "50",
        "type": "number"
    },
    {
        "id": "width",
        "label": "Width (px)",
        "defaultValue": "",
        "type": "number"
    },
    {
        "id": "height",
        "label": "Height (px)",
        "defaultValue": "",
        "type": "number"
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
    },
    {
        "id": "quality",
        "label": "Quality (1 to 100)",
        "defaultValue": "85",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { batchResize } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return batchResize(inputs, fields);
}

export function BatchImageResizerPage() {
    return <FileTool name="Batch Image Resizer" description="Resize many images at once by size or percentage." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
