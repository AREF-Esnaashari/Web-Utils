"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "filter",
        "label": "Extract files matching (e.g. *.png)",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { browseZip } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return browseZip(inputs, fields);
}

export function ZipBrowserPage() {
    return <FileTool name="ZIP Browser" description="Look inside ZIP files and extract only the files you need." accept=".zip,.jar,.apk,.docx,.xlsx,.epub,application/zip" multiple={false} fields={FIELDS} runTool={runTool} />;
}
