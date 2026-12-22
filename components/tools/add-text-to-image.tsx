"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "text",
        "label": "Text",
        "defaultValue": "Hello"
    },
    {
        "id": "size",
        "label": "Size (% of height)",
        "defaultValue": "7",
        "type": "number"
    },
    {
        "id": "color",
        "label": "Colour",
        "defaultValue": "#ffffff"
    },
    {
        "id": "outline",
        "label": "Outline",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Yes"
            },
            {
                "value": "no",
                "label": "No"
            }
        ]
    },
    {
        "id": "box",
        "label": "Background box",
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
        "defaultValue": "bottom",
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
    },
    {
        "id": "font",
        "label": "Font",
        "defaultValue": "system-ui, sans-serif"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { addTextToImage } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return addTextToImage(inputs, fields);
}

export function AddTextToImagePage() {
    return <FileTool name="Add Text To Image" description="Write text on an image with outline, colour and position." accept="image/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
