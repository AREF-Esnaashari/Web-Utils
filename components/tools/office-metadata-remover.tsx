"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { removeOfficeMetadata } = await import("@/lib/file-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return removeOfficeMetadata(inputs);
}

export function OfficeMetadataRemoverPage() {
    return <FileTool name="Office Metadata Remover" description="Remove author, company and revision metadata from DOCX, XLSX and PPTX files." accept=".docx,.xlsx,.pptx" multiple={true} fields={FIELDS} runTool={runTool} />;
}
