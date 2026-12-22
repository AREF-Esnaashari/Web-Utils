"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "columns",
        "label": "Pages across",
        "defaultValue": "3",
        "type": "number"
    },
    {
        "id": "rows",
        "label": "Pages down",
        "defaultValue": "3",
        "type": "number"
    },
    {
        "id": "overlap",
        "label": "Overlap (%)",
        "defaultValue": "5",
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
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { splitImage } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return splitImage(inputs, fields);
}

export function PosterSplitterPage() {
    return <FileTool name="Poster Splitter" description="Split a large image into printable pages with an overlap for gluing." accept="image/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
