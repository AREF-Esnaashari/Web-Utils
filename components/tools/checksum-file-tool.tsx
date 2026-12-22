"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "expected",
        "label": "Expected checksum (optional)",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { fileChecksums } = await import("@/lib/file-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return fileChecksums(inputs, fields);
}

export function ChecksumFileToolPage() {
    return <FileTool name="Checksum File Tool" description="Verify downloads by computing CRC32 and SHA checksums." accept="*/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
