"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "title",
        "label": "Book title (optional)",
        "defaultValue": ""
    },
    {
        "id": "password",
        "label": "Password (if the PDF has one)",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { pdfToEpub } = await import("@/lib/pdf/render");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return pdfToEpub(inputs, fields);
}

export function PdfToEpubPage() {
    return <FileTool name="PDF To EPUB" description="Convert a text PDF into a reflowable EPUB e-book." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
