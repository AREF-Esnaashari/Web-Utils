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

export function FileChecksumPage() {
    return <FileTool name="File Checksum" description="Compute CRC32, SHA-1, SHA-256, SHA-384 and SHA-512 checksums of files." accept="*/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
