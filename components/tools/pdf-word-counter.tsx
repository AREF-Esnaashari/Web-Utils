"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { wordCount } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return wordCount(inputs);
}

export function PdfWordCounterPage() {
    return <FileTool name="PDF Word Counter" description="Count the words, characters and pages in PDF files." accept="application/pdf,.pdf" multiple={true} fields={FIELDS} runTool={runTool} />;
}
