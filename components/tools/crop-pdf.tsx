"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "top",
        "label": "Top",
        "defaultValue": "5",
        "type": "number"
    },
    {
        "id": "right",
        "label": "Right",
        "defaultValue": "5",
        "type": "number"
    },
    {
        "id": "bottom",
        "label": "Bottom",
        "defaultValue": "5",
        "type": "number"
    },
    {
        "id": "left",
        "label": "Left",
        "defaultValue": "5",
        "type": "number"
    },
    {
        "id": "unit",
        "label": "Unit",
        "type": "select",
        "defaultValue": "%",
        "options": [
            {
                "value": "%",
                "label": "% of page"
            },
            {
                "value": "mm",
                "label": "mm"
            },
            {
                "value": "pt",
                "label": "points"
            }
        ]
    },
    {
        "id": "pages",
        "label": "Pages (e.g. 1-3, 5; blank = all)",
        "defaultValue": ""
    },
    {
        "id": "hard",
        "label": "Also shrink page size",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "No (crop box)"
            },
            {
                "value": "yes",
                "label": "Yes (media box)"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { cropPdf } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return cropPdf(inputs, fields);
}

export function CropPdfPage() {
    return <FileTool name="Crop PDF" description="Trim the edges of PDF pages." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
