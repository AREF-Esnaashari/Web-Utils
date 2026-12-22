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
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { pptxToPdf } = await import("@/lib/pdf/edit");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return pptxToPdf(inputs, fields);
}

export function PptxToPdfPage() {
    return <FileTool name="PPTX To PDF" description="Convert PowerPoint slide text into a PDF handout." accept=".pptx" multiple={false} fields={FIELDS} runTool={runTool} />;
}
