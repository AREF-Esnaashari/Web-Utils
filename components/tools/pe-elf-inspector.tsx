"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { inspectBinary } = await import("@/lib/file-formats");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return inspectBinary(inputs);
}

export function PeElfInspectorPage() {
    return <FileTool name="PE ELF Inspector" description="Inspect Windows .exe/.dll and Linux ELF binaries." accept=".exe,.dll,.sys,.so,.elf,.bin,application/octet-stream" multiple={false} fields={FIELDS} runTool={runTool} />;
}
