"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "password",
        "label": "Current password",
        "defaultValue": ""
    },
    {
        "id": "newPassword",
        "label": "New password (blank = remove)",
        "defaultValue": ""
    },
    {
        "id": "owner",
        "label": "New owner password (optional)",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { changePdfPassword } = await import("@/lib/pdf/edit");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return changePdfPassword(inputs, fields);
}

export function ChangePdfPasswordPage() {
    return <FileTool name="Change PDF Password" description="Change or remove the password of a PDF." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
