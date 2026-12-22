"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "maxMb",
        "label": "Maximum size per file (MB)",
        "type": "number",
        "defaultValue": "5"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { splitBySize } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return splitBySize(inputs, fields);
}

export function SplitPdfBySizePage() {
    return <FileTool name="Split PDF By Size" description="Split a large PDF into files under a size limit, for email attachments." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
