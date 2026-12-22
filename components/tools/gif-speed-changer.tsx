"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "speed",
        "label": "Speed (%)",
        "defaultValue": "200",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { gifSpeed } = await import("@/lib/image/gif-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return gifSpeed(inputs, fields);
}

export function GifSpeedChangerPage() {
    return <FileTool name="GIF Speed Changer" description="Speed up or slow down an animated GIF without losing quality." accept="image/gif,.gif" multiple={false} fields={FIELDS} runTool={runTool} />;
}
