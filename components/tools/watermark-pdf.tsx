"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "text",
        "label": "Watermark text",
        "type": "text",
        "defaultValue": "CONFIDENTIAL"
    },
    {
        "id": "opacity",
        "label": "Opacity (%)",
        "type": "number",
        "defaultValue": "20"
    },
    {
        "id": "angle",
        "label": "Angle (°)",
        "type": "number",
        "defaultValue": "45"
    },
    {
        "id": "fontSize",
        "label": "Font size (0 = auto)",
        "type": "number",
        "defaultValue": "0"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { watermark } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return watermark(inputs, fields);
}

export function WatermarkPdfPage() {
    return <FileTool name="Watermark PDF" description="Add a diagonal text watermark to every page of a PDF." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
