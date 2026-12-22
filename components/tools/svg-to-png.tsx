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
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { svgToPng } = await import("@/lib/svg-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return svgToPng(inputs, fields);
}

export function SvgToPngPage() {
    return <FileTool name="SVG To PNG" description="Convert SVG to PNG at any scale." accept="image/svg+xml,.svg" multiple={true} fields={FIELDS} runTool={runTool} />;
}
