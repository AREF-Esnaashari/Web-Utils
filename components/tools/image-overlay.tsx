"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "size",
        "label": "Overlay width (% of base)",
        "defaultValue": "100",
        "type": "number"
    },
    {
        "id": "opacity",
        "label": "Opacity (%)",
        "defaultValue": "50",
        "type": "number"
    },
    {
        "id": "blend",
        "label": "Blend",
        "type": "select",
        "defaultValue": "source-over",
        "options": [
            {
                "value": "source-over",
                "label": "Normal"
            },
            {
                "value": "multiply",
                "label": "Multiply"
            },
            {
                "value": "screen",
                "label": "Screen"
            },
            {
                "value": "overlay",
                "label": "Overlay"
            },
            {
                "value": "darken",
                "label": "Darken"
            },
            {
                "value": "lighten",
                "label": "Lighten"
            },
            {
                "value": "difference",
                "label": "Difference"
            }
        ]
    },
    {
        "id": "position",
        "label": "Position",
        "type": "select",
        "defaultValue": "center",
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
    const { overlayImage } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return overlayImage(inputs, fields);
}

export function ImageOverlayPage() {
    return <FileTool name="Image Overlay" description="Layer one image over another with opacity and blend modes." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
