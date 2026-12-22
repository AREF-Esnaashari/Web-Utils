"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "dpi",
        "label": "Resolution",
        "type": "select",
        "defaultValue": "150",
        "options": [
            {
                "value": "72",
                "label": "72 DPI (screen)"
            },
            {
                "value": "150",
                "label": "150 DPI"
            },
            {
                "value": "200",
                "label": "200 DPI"
            },
            {
                "value": "300",
                "label": "300 DPI (print)"
            }
        ]
    },
    {
        "id": "password",
        "label": "Password (if the PDF has one)",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { rasterizePdf } = await import("@/lib/pdf/render");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return rasterizePdf(inputs, fields);
}

export function RasterizePdfPage() {
    return <FileTool name="Rasterize PDF" description="Flatten a PDF so every page becomes an image." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
