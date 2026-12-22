"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "targetKb",
        "label": "Target size (KB)",
        "defaultValue": "1000",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { compressToSize } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return compressToSize(inputs, fields);
}

export function CompressPdfToSizePage() {
    return <FileTool name="Compress PDF To Size" description="Shrink a PDF under a target size, like 1 MB for email." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
