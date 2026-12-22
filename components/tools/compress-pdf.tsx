"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "mode",
        "label": "Level",
        "type": "select",
        "defaultValue": "lossless",
        "options": [
            {
                "value": "lossless",
                "label": "Lossless (repack objects)"
            },
            {
                "value": "medium",
                "label": "Medium (130 DPI images)"
            },
            {
                "value": "strong",
                "label": "Strong (96 DPI images)"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { compressPdf } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return compressPdf(inputs, fields);
}

export function CompressPdfPage() {
    return <FileTool name="Compress PDF" description="Make PDFs smaller, losslessly or by downsampling pages." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
