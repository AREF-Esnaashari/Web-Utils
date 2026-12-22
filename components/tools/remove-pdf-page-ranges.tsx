"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "pages",
        "label": "Pages to remove",
        "type": "text",
        "defaultValue": "",
        "placeholder": "e.g. 1, 3-5, 9-"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { removePageRanges } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return removePageRanges(inputs, fields);
}

export function RemovePdfPageRangesPage() {
    return <FileTool name="Remove PDF Page Ranges" description="Delete pages or page ranges from a PDF." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
