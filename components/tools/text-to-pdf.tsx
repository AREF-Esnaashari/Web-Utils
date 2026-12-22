"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "title",
        "label": "Title (optional)",
        "type": "text",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { textFileIntoPdf } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return textFileIntoPdf(inputs, fields);
}

export function TextToPdfPage() {
    return <FileTool name="Text To PDF" description="Convert a plain-text file to a PDF." accept=".txt,text/plain" multiple={false} fields={FIELDS} runTool={runTool} />;
}
