"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "pages",
        "label": "Pages (e.g. 1-3, 5; blank = all)",
        "defaultValue": "1"
    },
    {
        "id": "position",
        "label": "Position",
        "type": "select",
        "defaultValue": "center",
        "options": [
            {
                "value": "top-left",
                "label": "Top left"
            },
            {
                "value": "top",
                "label": "Top"
            },
            {
                "value": "top-right",
                "label": "Top right"
            },
            {
                "value": "center",
                "label": "Centre"
            },
            {
                "value": "bottom-left",
                "label": "Bottom left"
            },
            {
                "value": "bottom",
                "label": "Bottom"
            },
            {
                "value": "bottom-right",
                "label": "Bottom right"
            }
        ]
    },
    {
        "id": "size",
        "label": "Width (% of page)",
        "defaultValue": "40",
        "type": "number"
    },
    {
        "id": "opacity",
        "label": "Opacity (%)",
        "defaultValue": "100",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { addImageToPdf } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return addImageToPdf(inputs, fields);
}

export function AddImageToPdfPage() {
    return <FileTool name="Add Image To PDF" description="Place an image or logo on PDF pages." accept="application/pdf,.pdf,image/png,image/jpeg" multiple={true} fields={FIELDS} runTool={runTool} />;
}
