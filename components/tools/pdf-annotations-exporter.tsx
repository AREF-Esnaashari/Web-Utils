"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { exportAnnotations } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return exportAnnotations(inputs);
}

export function PdfAnnotationsExporterPage() {
    return <FileTool name="PDF Annotations Exporter" description="Export comments, highlights and notes from a PDF as text." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
