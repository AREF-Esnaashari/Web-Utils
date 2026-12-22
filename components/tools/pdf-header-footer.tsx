"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "header",
        "label": "Header",
        "defaultValue": ""
    },
    {
        "id": "footer",
        "label": "Footer",
        "defaultValue": "Page {page} of {pages}"
    },
    {
        "id": "align",
        "label": "Align",
        "type": "select",
        "defaultValue": "center",
        "options": [
            {
                "value": "left",
                "label": "left"
            },
            {
                "value": "center",
                "label": "center"
            },
            {
                "value": "right",
                "label": "right"
            }
        ]
    },
    {
        "id": "size",
        "label": "Font size",
        "defaultValue": "10",
        "type": "number"
    },
    {
        "id": "pages",
        "label": "Pages (e.g. 1-3, 5; blank = all)",
        "defaultValue": ""
    },
    {
        "id": "skipFirst",
        "label": "Skip first page",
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
    const { headerFooter } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return headerFooter(inputs, fields);
}

export function PdfHeaderFooterPage() {
    return <FileTool name="PDF Header Footer" description="Add headers and footers with page numbers, dates and file names." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
