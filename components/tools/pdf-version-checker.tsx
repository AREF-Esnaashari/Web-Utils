"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { pdfVersion } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return pdfVersion(inputs);
}

export function PdfVersionCheckerPage() {
    return <FileTool name="PDF Version Checker" description="Check the PDF version, linearization and incremental updates of PDF files." accept="application/pdf,.pdf" multiple={true} fields={FIELDS} runTool={runTool} />;
}
