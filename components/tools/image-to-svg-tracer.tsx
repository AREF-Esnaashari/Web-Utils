"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "colors",
        "label": "Colours",
        "defaultValue": "16",
        "type": "number"
    },
    {
        "id": "detail",
        "label": "Detail (max side in px)",
        "defaultValue": "160",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { imageToSvg } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return imageToSvg(inputs, fields);
}

export function ImageToSvgTracerPage() {
    return <FileTool name="Image To SVG Tracer" description="Convert logos, icons and pixel art into SVG vector files." accept="image/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
