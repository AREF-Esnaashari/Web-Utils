"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "password",
        "label": "Password",
        "defaultValue": ""
    },
    {
        "id": "confirm",
        "label": "Confirm password",
        "defaultValue": ""
    },
    {
        "id": "name",
        "label": "ZIP name",
        "defaultValue": "encrypted"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { encryptedZip } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return encryptedZip(inputs, fields);
}

export function EncryptedZipCreatorPage() {
    return <FileTool name="Encrypted ZIP Creator" description="Create AES-256 password-protected ZIP files." accept="*/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
