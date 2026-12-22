"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "gap",
        "label": "Gap (px)",
        "defaultValue": "0",
        "type": "number"
    },
    {
        "id": "match",
        "label": "Match heights",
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
        "id": "background",
        "label": "Background",
        "defaultValue": "#ffffff"
    },
    {
        "id": "format",
        "label": "Format",
        "type": "select",
        "defaultValue": "png",
        "options": [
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
    const { stitchHorizontal } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return stitchHorizontal(inputs, fields);
}

export function StitchImagesHorizontalPage() {
    return <FileTool name="Stitch Images Horizontal" description="Join images side by side into one wide image." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
