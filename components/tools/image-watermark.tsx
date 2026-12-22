"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "text",
        "label": "Text",
        "defaultValue": "© Your Name"
    },
    {
        "id": "size",
        "label": "Size (%)",
        "defaultValue": "6",
        "type": "number"
    },
    {
        "id": "opacity",
        "label": "Opacity (%)",
        "defaultValue": "35",
        "type": "number"
    },
    {
        "id": "color",
        "label": "Colour",
        "defaultValue": "#ffffff"
    },
    {
        "id": "tile",
        "label": "Repeat across image",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "No"
            },
            {
                "value": "yes",
                "label": "Yes"
            }
        ]
    },
    {
        "id": "position",
        "label": "Position",
        "type": "select",
        "defaultValue": "bottom-right",
        "options": [
            {
                "value": "top-left",
                "label": "Top left"
            },
            {
                "value": "top",
                "label": "Top"
            },
            {
                "value": "top-right",
                "label": "Top right"
            },
            {
                "value": "left",
                "label": "Left"
            },
            {
                "value": "center",
                "label": "Centre"
            },
            {
                "value": "right",
                "label": "Right"
            },
            {
                "value": "bottom-left",
                "label": "Bottom left"
            },
            {
                "value": "bottom",
                "label": "Bottom"
            },
            {
                "value": "bottom-right",
                "label": "Bottom right"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { watermarkImage } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return watermarkImage(inputs, fields);
}

export function ImageWatermarkPage() {
    return <FileTool name="Image Watermark" description="Watermark images with text or a logo, single or tiled." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
