"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "size",
        "label": "Logo width (% of photo)",
        "defaultValue": "20",
        "type": "number"
    },
    {
        "id": "opacity",
        "label": "Opacity (%)",
        "defaultValue": "90",
        "type": "number"
    },
    {
        "id": "margin",
        "label": "Margin (%)",
        "defaultValue": "3",
        "type": "number"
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
    const { addLogo } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return addLogo(inputs, fields);
}

export function AddLogoToImagePage() {
    return <FileTool name="Add Logo To Image" description="Put your logo on a photo in any corner." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
