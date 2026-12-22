"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "text",
        "label": "Caption",
        "defaultValue": ""
    },
    {
        "id": "position",
        "label": "Position",
        "type": "select",
        "defaultValue": "bottom",
        "options": [
            {
                "value": "top",
                "label": "Top"
            },
            {
                "value": "middle",
                "label": "Middle"
            },
            {
                "value": "bottom",
                "label": "Bottom"
            }
        ]
    },
    {
        "id": "size",
        "label": "Text size (% of height)",
        "defaultValue": "12",
        "type": "number"
    },
    {
        "id": "color",
        "label": "Text colour",
        "defaultValue": "#ffffff"
    },
    {
        "id": "upper",
        "label": "Uppercase",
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
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { gifCaption } = await import("@/lib/image/gif-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return gifCaption(inputs, fields);
}

export function AddTextToGifPage() {
    return <FileTool name="Add Text To GIF" description="Add a meme-style caption to every frame of a GIF." accept="image/gif,.gif" multiple={false} fields={FIELDS} runTool={runTool} />;
}
