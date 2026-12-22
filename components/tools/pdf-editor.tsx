"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "edits",
        "label": "Text: page, x %, y % from top, size, text (one per line)",
        "defaultValue": "1, 10, 10, 14, Approved"
    },
    {
        "id": "font",
        "label": "Font",
        "type": "select",
        "defaultValue": "sans",
        "options": [
            {
                "value": "sans",
                "label": "Helvetica"
            },
            {
                "value": "bold",
                "label": "Helvetica Bold"
            },
            {
                "value": "serif",
                "label": "Times"
            },
            {
                "value": "mono",
                "label": "Courier"
            }
        ]
    },
    {
        "id": "color",
        "label": "Colour",
        "defaultValue": "#000000"
    },
    {
        "id": "box",
        "label": "Draw a box around text",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "No"
            },
            {
                "value": "yes",
                "label": "Yes"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { addTextToPdf } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return addTextToPdf(inputs, fields);
}

export function PdfEditorPage() {
    return <FileTool name="PDF Editor" description="Add text and notes anywhere on PDF pages." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
