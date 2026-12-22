"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { findDuplicates } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return findDuplicates(inputs);
}

export function DuplicateFileFinderPage() {
    return <FileTool name="Duplicate File Finder" description="Find identical files by content hash, whatever their names." accept="*/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
