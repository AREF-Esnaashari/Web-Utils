"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "columns",
        "label": "Columns",
        "defaultValue": "3",
        "type": "number"
    },
    {
        "id": "rows",
        "label": "Rows",
        "defaultValue": "3",
        "type": "number"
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
    const { splitImage } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return splitImage(inputs, fields);
}

export function ImageSplitterPage() {
    return <FileTool name="Image Splitter" description="Split an image into a grid of tiles, for example for Instagram grids." accept="image/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
