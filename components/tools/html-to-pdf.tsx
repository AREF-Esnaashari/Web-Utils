"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "paper",
        "label": "Paper",
        "type": "select",
        "defaultValue": "a4",
        "options": [
            {
                "value": "a4",
                "label": "A4"
            },
            {
                "value": "letter",
                "label": "Letter"
            }
        ]
    },
    {
        "id": "orientation",
        "label": "Orientation",
        "type": "select",
        "defaultValue": "portrait",
        "options": [
            {
                "value": "portrait",
                "label": "Portrait"
            },
            {
                "value": "landscape",
                "label": "Landscape"
            }
        ]
    },
    {
        "id": "margin",
        "label": "Margin (pt)",
        "defaultValue": "40",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { htmlToPdf } = await import("@/lib/pdf/edit");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return htmlToPdf(inputs, fields);
}

export function HtmlToPdfPage() {
    return <FileTool name="HTML To PDF" description="Convert an HTML file to a PDF using your browser's layout." accept=".html,.htm,text/html" multiple={false} fields={FIELDS} runTool={runTool} />;
}
