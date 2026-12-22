"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "password",
        "label": "Password (if the PDF has one)",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { pdfToHtml } = await import("@/lib/pdf/render");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return pdfToHtml(inputs, fields);
}

export function PdfToHtmlPage() {
    return <FileTool name="PDF To HTML" description="Convert a PDF to clean, semantic HTML." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
