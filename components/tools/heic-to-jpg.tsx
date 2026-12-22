"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "quality",
        "label": "Quality (1 to 100)",
        "defaultValue": "90",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { heicToJpg } = await import("@/lib/image/heic");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return heicToJpg(inputs, fields);
}

export function HeicToJpgPage() {
    return <FileTool name="HEIC To JPG" description="Convert iPhone HEIC photos to JPG." accept="image/heic,image/heif,.heic,.heif" multiple={true} fields={FIELDS} runTool={runTool} />;
}
