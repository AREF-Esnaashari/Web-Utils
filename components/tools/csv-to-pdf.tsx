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
    const { csvIntoPdf } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return csvIntoPdf(inputs, fields);
}

export function CsvToPdfPage() {
    return <FileTool name="CSV To PDF" description="Turn a CSV spreadsheet into a printable PDF table." accept=".csv,text/csv,.tsv,text/tab-separated-values" multiple={false} fields={FIELDS} runTool={runTool} />;
}
