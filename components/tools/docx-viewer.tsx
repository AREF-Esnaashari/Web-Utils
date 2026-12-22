"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { viewDocx } = await import("@/lib/file-formats");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return viewDocx(inputs);
}

export function DocxViewerPage() {
    return <FileTool name="DOCX Viewer" description="Read Word .docx files in the browser and save them as HTML or Markdown." accept=".docx" multiple={false} fields={FIELDS} runTool={runTool} />;
}
