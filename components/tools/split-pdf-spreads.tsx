"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "direction",
        "label": "Cut",
        "type": "select",
        "defaultValue": "vertical-cut",
        "options": [
            {
                "value": "vertical-cut",
                "label": "Down the middle (left | right)"
            },
            {
                "value": "horizontal-cut",
                "label": "Across the middle (top / bottom)"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { splitSpreads } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return splitSpreads(inputs, fields);
}

export function SplitPdfSpreadsPage() {
    return <FileTool name="Split PDF Spreads" description="Split two-page scanned spreads into single pages." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
