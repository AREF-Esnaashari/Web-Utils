"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "password",
        "label": "Password",
        "defaultValue": ""
    },
    {
        "id": "confirm",
        "label": "Confirm password",
        "defaultValue": ""
    },
    {
        "id": "owner",
        "label": "Owner password (optional)",
        "defaultValue": ""
    },
    {
        "id": "print",
        "label": "Printing",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Allow"
            },
            {
                "value": "no",
                "label": "Block"
            }
        ]
    },
    {
        "id": "copy",
        "label": "Copying text",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Allow"
            },
            {
                "value": "no",
                "label": "Block"
            }
        ]
    },
    {
        "id": "modify",
        "label": "Editing",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Allow"
            },
            {
                "value": "no",
                "label": "Block"
            }
        ]
    },
    {
        "id": "annotate",
        "label": "Comments",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Allow"
            },
            {
                "value": "no",
                "label": "Block"
            }
        ]
    },
    {
        "id": "fillForms",
        "label": "Form filling",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Allow"
            },
            {
                "value": "no",
                "label": "Block"
            }
        ]
    },
    {
        "id": "assemble",
        "label": "Page changes",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Allow"
            },
            {
                "value": "no",
                "label": "Block"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { protectPdf } = await import("@/lib/pdf/edit");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return protectPdf(inputs, fields);
}

export function ProtectPdfPage() {
    return <FileTool name="Protect PDF" description="Add a password to a PDF with AES encryption." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
