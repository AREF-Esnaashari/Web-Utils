"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "mode",
        "label": "Mode",
        "type": "select",
        "defaultValue": "remove",
        "options": [
            {
                "value": "remove",
                "label": "Remove BOM"
            },
            {
                "value": "add",
                "label": "Add UTF-8 BOM"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { removeBom } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return removeBom(inputs, fields);
}

export function BomRemoverPage() {
    return <FileTool name="BOM Remover" description="Remove or add the byte order mark (BOM) in text files." accept=".txt,.csv,.json,.xml,.html,.js,.ts,.md,text/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
