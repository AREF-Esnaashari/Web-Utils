"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "dpi",
        "label": "Resolution",
        "type": "select",
        "defaultValue": "150",
        "options": [
            {
                "value": "100",
                "label": "100"
            },
            {
                "value": "150",
                "label": "150"
            },
            {
                "value": "200",
                "label": "200"
            },
            {
                "value": "300",
                "label": "300"
            }
        ]
    },
    {
        "id": "password",
        "label": "Password (if any)",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { grayscalePdf } = await import("@/lib/pdf/render");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return grayscalePdf(inputs, fields);
}

export function GrayscalePdfPage() {
    return <FileTool name="Grayscale PDF" description="Convert a colour PDF to black and white for printing." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
