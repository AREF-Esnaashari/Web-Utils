"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { viewPlist } = await import("@/lib/file-formats");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return viewPlist(inputs);
}

export function PlistViewerPage() {
    return <FileTool name="Plist Viewer" description="View XML and binary Apple property lists as readable JSON." accept=".plist,application/x-plist,application/xml" multiple={false} fields={FIELDS} runTool={runTool} />;
}
