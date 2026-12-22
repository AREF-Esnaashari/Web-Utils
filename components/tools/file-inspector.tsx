"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { inspectFile } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return inspectFile(inputs);
}

export function FileInspectorPage() {
    return <FileTool name="File Inspector" description="Inspect a file's type, size, hash, entropy and first bytes." accept="*/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
