"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "pages",
        "label": "Pages to delete (e.g. 2, 5-7)",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { deletePages } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return deletePages(inputs, fields);
}

export function DeletePdfPagesPage() {
    return <FileTool name="Delete PDF Pages" description="Delete selected pages from a PDF." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
