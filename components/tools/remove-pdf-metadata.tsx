"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { removeMetadata } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return removeMetadata(inputs);
}

export function RemovePdfMetadataPage() {
    return <FileTool name="Remove PDF Metadata" description="Strip the author, title, software and dates from a PDF." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
