"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "targetKb",
        "label": "Target size (KB)",
        "defaultValue": "200",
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
                "value": "webp",
                "label": "WebP"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { compressToSize } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return compressToSize(inputs, fields);
}

export function CompressImageToSizePage() {
    return <FileTool name="Compress Image To Size" description="Compress an image to a target size such as 100 KB." accept="image/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
