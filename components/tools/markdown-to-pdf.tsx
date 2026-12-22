"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "title",
        "label": "Title (optional)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "markdown",
        "label": "Treat as Markdown",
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
    const { textFileIntoPdf } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return textFileIntoPdf(inputs, fields);
}

export function MarkdownToPdfPage() {
    return <FileTool name="Markdown To PDF" description="Convert a Markdown file to a clean, readable PDF." accept=".md,.markdown,text/markdown,text/plain" multiple={false} fields={FIELDS} runTool={runTool} />;
}
