"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "dpi",
        "label": "Resolution",
        "type": "select",
        "defaultValue": "110",
        "options": [
            {
                "value": "72",
                "label": "72 DPI"
            },
            {
                "value": "110",
                "label": "110 DPI"
            },
            {
                "value": "150",
                "label": "150 DPI"
            }
        ]
    },
    {
        "id": "gap",
        "label": "Gap between pages (px)",
        "defaultValue": "16",
        "type": "number"
    },
    {
        "id": "format",
        "label": "Format",
        "type": "select",
        "defaultValue": "png",
        "options": [
            {
                "value": "png",
                "label": "PNG"
            },
            {
                "value": "jpeg",
                "label": "JPG"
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
    const { pdfToLongImage } = await import("@/lib/pdf/render");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return pdfToLongImage(inputs, fields);
}

export function PdfToLongImagePage() {
    return <FileTool name="PDF To Long Image" description="Stack PDF pages into one tall image." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
