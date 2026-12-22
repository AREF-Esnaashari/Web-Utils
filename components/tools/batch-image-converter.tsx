"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "format",
        "label": "Convert to",
        "type": "select",
        "defaultValue": "webp",
        "options": [
            {
                "value": "webp",
                "label": "WebP"
            },
            {
                "value": "jpeg",
                "label": "JPG"
            },
            {
                "value": "png",
                "label": "PNG"
            }
        ]
    },
    {
        "id": "quality",
        "label": "Quality (1 to 100)",
        "defaultValue": "85",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { batchConvert } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return batchConvert(inputs, fields);
}

export function BatchImageConverterPage() {
    return <FileTool name="Batch Image Converter" description="Convert many images to PNG, JPG or WebP at once." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
