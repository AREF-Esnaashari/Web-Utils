"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { detectFileType } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return detectFileType(inputs);
}

export function FileTypeDetectorPage() {
    return <FileTool name="File Type Detector" description="Find out what a file really is from its contents, not its extension." accept="*/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
