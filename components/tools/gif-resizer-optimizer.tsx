"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "width",
        "label": "Width (px)",
        "defaultValue": "320",
        "type": "number"
    },
    {
        "id": "colors",
        "label": "Colours",
        "type": "select",
        "defaultValue": "128",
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
        "id": "skip",
        "label": "Keep frames",
        "type": "select",
        "defaultValue": "1",
        "options": [
            {
                "value": "1",
                "label": "All"
            },
            {
                "value": "2",
                "label": "Every 2nd"
            },
            {
                "value": "3",
                "label": "Every 3rd"
            }
        ]
    },
    {
        "id": "background",
        "label": "Background for transparency",
        "defaultValue": "#ffffff"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { gifResize } = await import("@/lib/image/gif-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return gifResize(inputs, fields);
}

export function GifResizerOptimizerPage() {
    return <FileTool name="GIF Resizer Optimizer" description="Resize animated GIFs and shrink them by reducing colours or frames." accept="image/gif,.gif" multiple={false} fields={FIELDS} runTool={runTool} />;
}
