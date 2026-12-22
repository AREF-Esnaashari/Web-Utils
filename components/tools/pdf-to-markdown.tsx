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
    const { pdfToMarkdown } = await import("@/lib/pdf/render");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return pdfToMarkdown(inputs, fields);
}

export function PdfToMarkdownPage() {
    return <FileTool name="PDF To Markdown" description="Convert PDF text to Markdown with headings and lists." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
