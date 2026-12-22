"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "background",
        "label": "Background for transparency",
        "defaultValue": "#ffffff"
    },
    {
        "id": "colors",
        "label": "Colours",
        "type": "select",
        "defaultValue": "256",
        "options": [
            {
                "value": "256",
                "label": "256"
            },
            {
                "value": "128",
                "label": "128"
            },
            {
                "value": "64",
                "label": "64"
            },
            {
                "value": "32",
                "label": "32"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { imageToGif } = await import("@/lib/image/gif-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return imageToGif(inputs, fields);
}

export function PngToGifPage() {
    return <FileTool name="PNG To GIF" description="Convert PNG images to GIF." accept="image/png,.png" multiple={true} fields={FIELDS} runTool={runTool} />;
}
