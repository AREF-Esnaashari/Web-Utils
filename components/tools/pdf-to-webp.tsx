"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "quality",
        "label": "Quality (1 to 100)",
        "defaultValue": "90",
        "type": "number"
    },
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
        "id": "pages",
        "label": "Pages (e.g. 1-3, 5; blank = all)",
        "defaultValue": ""
    },
    {
        "id": "password",
        "label": "Password (if the PDF has one)",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { pdfToWebp } = await import("@/lib/pdf/render");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return pdfToWebp(inputs, fields);
}

export function PdfToWebpPage() {
    return <FileTool name="PDF To WEBP" description="Convert PDF pages to WebP images." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
