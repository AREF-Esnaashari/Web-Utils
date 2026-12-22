"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "which",
        "label": "Pages",
        "type": "select",
        "defaultValue": "odd",
        "options": [
            {
                "value": "odd",
                "label": "Odd pages (1, 3, 5…)"
            },
            {
                "value": "even",
                "label": "Even pages (2, 4, 6…)"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { extractOddEven } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return extractOddEven(inputs, fields);
}

export function ExtractOddEvenPagesPage() {
    return <FileTool name="Extract Odd Even Pages" description="Keep only the odd or the even pages of a PDF." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
