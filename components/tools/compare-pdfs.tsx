"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { comparePdfs } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return comparePdfs(inputs);
}

export function ComparePdfsPage() {
    return <FileTool name="Compare Pdfs" description="Find text differences between two PDF versions, page by page." accept="application/pdf,.pdf" multiple={true} fields={FIELDS} runTool={runTool} />;
}
