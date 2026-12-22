"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "password",
        "label": "Current password",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { unlockPdf } = await import("@/lib/pdf/edit");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return unlockPdf(inputs, fields);
}

export function UnlockPdfPage() {
    return <FileTool name="Unlock PDF" description="Remove the password from a PDF you can open." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
