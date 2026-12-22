"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "reverse",
        "label": "Back pages are in reverse order",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Yes (flipped stack)"
            },
            {
                "value": "no",
                "label": "No"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { interleaveScans } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return interleaveScans(inputs, fields);
}

export function InterleavePdfScansPage() {
    return <FileTool name="Interleave PDF Scans" description="Merge separately scanned front and back pages into one double-sided PDF." accept="application/pdf,.pdf" multiple={true} fields={FIELDS} runTool={runTool} />;
}
