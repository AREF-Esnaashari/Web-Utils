"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "pages",
        "label": "Pages to extract (e.g. 1-3, 8, odd, even)",
        "defaultValue": ""
    },
    {
        "id": "separate",
        "label": "Output",
        "type": "select",
        "defaultValue": "one",
        "options": [
            {
                "value": "one",
                "label": "One PDF"
            },
            {
                "value": "yes",
                "label": "One PDF per page"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { extractPages } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return extractPages(inputs, fields);
}

export function ExtractPdfPagesPage() {
    return <FileTool name="Extract PDF Pages" description="Pull chosen pages out of a PDF into a new file." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
