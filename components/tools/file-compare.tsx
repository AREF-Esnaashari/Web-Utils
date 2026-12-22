"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { compareFiles } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return compareFiles(inputs);
}

export function FileComparePage() {
    return <FileTool name="File Compare" description="Compare two files: text line diff or binary byte comparison." accept="*/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
