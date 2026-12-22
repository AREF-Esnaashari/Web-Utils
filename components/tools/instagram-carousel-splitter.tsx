"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "columns",
        "label": "Slides",
        "defaultValue": "3",
        "type": "number"
    },
    {
        "id": "rows",
        "label": "Rows",
        "defaultValue": "1",
        "type": "number"
    },
    {
        "id": "format",
        "label": "Format",
        "type": "select",
        "defaultValue": "jpeg",
        "options": [
            {
                "value": "jpeg",
                "label": "JPG"
            },
            {
                "value": "png",
                "label": "PNG"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { splitImage } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return splitImage(inputs, fields);
}

export function InstagramCarouselSplitterPage() {
    return <FileTool name="Instagram Carousel Splitter" description="Split a wide panorama into seamless Instagram carousel slides." accept="image/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
