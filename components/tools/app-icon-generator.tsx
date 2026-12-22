"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "background",
        "label": "Background (or transparent)",
        "defaultValue": "transparent"
    },
    {
        "id": "padding",
        "label": "Padding (%)",
        "defaultValue": "0",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { appIcons } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return appIcons(inputs, fields);
}

export function AppIconGeneratorPage() {
    return <FileTool name="App Icon Generator" description="Generate iOS, Android and web app icons from one image." accept="image/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
