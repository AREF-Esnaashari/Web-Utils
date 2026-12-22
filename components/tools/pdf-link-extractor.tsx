"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "format",
        "label": "Output",
        "type": "select",
        "defaultValue": "list",
        "options": [
            {
                "value": "list",
                "label": "List with page numbers"
            },
            {
                "value": "csv",
                "label": "CSV"
            }
        ]
    },
    {
        "id": "unique",
        "label": "Remove duplicates",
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
    const { extractLinks } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return extractLinks(inputs, fields);
}

export function PdfLinkExtractorPage() {
    return <FileTool name="PDF Link Extractor" description="Extract every web link from a PDF." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
