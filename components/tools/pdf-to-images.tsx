"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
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
            },
            {
                "value": "webp",
                "label": "WebP"
            }
        ]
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
    const { pdfToImages } = await import("@/lib/pdf/render");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return pdfToImages(inputs, fields);
}

export function PdfToImagesPage() {
    return <FileTool name="PDF To Images" description="Turn every PDF page into PNG, JPG or WebP images." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
