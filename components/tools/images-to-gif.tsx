"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "delay",
        "label": "Delay per frame (ms)",
        "defaultValue": "500",
        "type": "number"
    },
    {
        "id": "width",
        "label": "Width (px)",
        "defaultValue": "480",
        "type": "number"
    },
    {
        "id": "fit",
        "label": "Fit",
        "type": "select",
        "defaultValue": "contain",
        "options": [
            {
                "value": "contain",
                "label": "Fit inside"
            },
            {
                "value": "cover",
                "label": "Fill and crop"
            }
        ]
    },
    {
        "id": "background",
        "label": "Background",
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
            },
            {
                "value": "16",
                "label": "16"
            }
        ]
    },
    {
        "id": "loop",
        "label": "Loop",
        "type": "select",
        "defaultValue": "forever",
        "options": [
            {
                "value": "forever",
                "label": "Forever"
            },
            {
                "value": "once",
                "label": "Play once"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { imagesToGif } = await import("@/lib/image/gif-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return imagesToGif(inputs, fields);
}

export function ImagesToGifPage() {
    return <FileTool name="Images To GIF" description="Turn a set of images into an animated GIF." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
