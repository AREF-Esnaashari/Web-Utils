"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "page",
        "label": "Image page size",
        "type": "select",
        "defaultValue": "a4",
        "options": [
            {
                "value": "a4",
                "label": "A4 with margins"
            },
            {
                "value": "image",
                "label": "Same as image"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { combinePdfAndImages } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return combinePdfAndImages(inputs, fields);
}

export function CombinePdfAndImagesPage() {
    return <FileTool name="Combine PDF And Images" description="Merge PDFs and images into one PDF in any order." accept="application/pdf,.pdf,image/png,image/jpeg" multiple={true} fields={FIELDS} runTool={runTool} />;
}
