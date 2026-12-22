"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "order",
        "label": "New page order",
        "type": "text",
        "defaultValue": "",
        "placeholder": "e.g. 3, 1, 2 or 5-1"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { reorderPages } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return reorderPages(inputs, fields);
}

export function ReorderPdfPagesPage() {
    return <FileTool name="Reorder PDF Pages" description="Rearrange PDF pages into any order." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
