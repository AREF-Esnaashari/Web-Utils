"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "steps",
        "label": "Steps (separate with ;)",
        "defaultValue": "resize maxSide=1600; sharpen"
    },
    {
        "id": "format",
        "label": "Format",
        "type": "select",
        "defaultValue": "keep",
        "options": [
            {
                "value": "keep",
                "label": "Same as input"
            },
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
    const { batchTransform } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return batchTransform(inputs, fields);
}

export function BatchImageProcessorPage() {
    return <FileTool name="Batch Image Processor" description="Run a chain of image filters on many images at once." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
