"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "values",
        "label": "Values (Field = value per line; run once blank to list fields)",
        "defaultValue": ""
    },
    {
        "id": "flatten",
        "label": "Flatten after filling",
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
    const { fillForm } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return fillForm(inputs, fields);
}

export function FillPdfFormPage() {
    return <FileTool name="Fill PDF Form" description="Fill in PDF form fields and optionally flatten them." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
