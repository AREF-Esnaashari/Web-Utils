"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "scale",
        "label": "Scale",
        "defaultValue": "2",
        "type": "number"
    },
    {
        "id": "width",
        "label": "Width in px (0 = use scale)",
        "defaultValue": "0",
        "type": "number"
    },
    {
        "id": "quality",
        "label": "Quality (1 to 100)",
        "defaultValue": "92",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { svgToWebp } = await import("@/lib/svg-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return svgToWebp(inputs, fields);
}

export function SvgToWebpPage() {
    return <FileTool name="SVG To WEBP" description="Convert SVG to WebP images." accept="image/svg+xml,.svg" multiple={true} fields={FIELDS} runTool={runTool} />;
}
