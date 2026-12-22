"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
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
                "value": "webp",
                "label": "WebP"
            }
        ]
    },
    {
        "id": "quality",
        "label": "Quality (1 to 100)",
        "defaultValue": "75",
        "type": "number"
    },
    {
        "id": "maxSide",
        "label": "Maximum side (px)",
        "defaultValue": "4096",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { batchCompress } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return batchCompress(inputs, fields);
}

export function BatchImageCompressorPage() {
    return <FileTool name="Batch Image Compressor" description="Compress many images at once." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
