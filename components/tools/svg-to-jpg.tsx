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
        "id": "background",
        "label": "Background",
        "defaultValue": "#ffffff"
    },
    {
        "id": "quality",
        "label": "Quality (1 to 100)",
        "defaultValue": "92",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { svgToJpg } = await import("@/lib/svg-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return svgToJpg(inputs, fields);
}

export function SvgToJpgPage() {
    return <FileTool name="SVG To JPG" description="Convert SVG to JPG with a background colour." accept="image/svg+xml,.svg" multiple={true} fields={FIELDS} runTool={runTool} />;
}
