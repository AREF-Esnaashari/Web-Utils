"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "order",
        "label": "New order (e.g. 3, 1-2, 5r, 4x)",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { organizePages } = await import("@/lib/pdf/edit");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return organizePages(inputs, fields);
}

export function PdfPageOrganizerPage() {
    return <FileTool name="PDF Page Organizer" description="Reorder, rotate and delete PDF pages in one step." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
