"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "pages",
        "label": "Pages (last, first, all or numbers)",
        "defaultValue": "last"
    },
    {
        "id": "position",
        "label": "Position",
        "type": "select",
        "defaultValue": "bottom-right",
        "options": [
            {
                "value": "bottom-right",
                "label": "Bottom right"
            },
            {
                "value": "bottom-left",
                "label": "Bottom left"
            },
            {
                "value": "bottom-center",
                "label": "Bottom centre"
            },
            {
                "value": "top-right",
                "label": "Top right"
            },
            {
                "value": "top-left",
                "label": "Top left"
            },
            {
                "value": "center",
                "label": "Centre"
            }
        ]
    },
    {
        "id": "size",
        "label": "Width (% of page)",
        "defaultValue": "25",
        "type": "number"
    },
    {
        "id": "name",
        "label": "Name under signature",
        "defaultValue": ""
    },
    {
        "id": "date",
        "label": "Add today's date",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Yes"
            },
            {
                "value": "no",
                "label": "No"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { signPdf } = await import("@/lib/pdf/edit");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return signPdf(inputs, fields);
}

export function SignPdfPage() {
    return <FileTool name="Sign PDF" description="Place your signature image on a PDF." accept="application/pdf,.pdf,image/png,image/jpeg" multiple={true} fields={FIELDS} runTool={runTool} />;
}
