"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { sizeAnalysis } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return sizeAnalysis(inputs);
}

export function PdfSizeAnalyzerPage() {
    return <FileTool name="PDF Size Analyzer" description="See what makes a PDF large: images, fonts or page content." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
