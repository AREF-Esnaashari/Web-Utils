"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { fontInspector } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return fontInspector(inputs);
}

export function PdfFontInspectorPage() {
    return <FileTool name="PDF Font Inspector" description="List the fonts in a PDF and whether they are embedded." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
