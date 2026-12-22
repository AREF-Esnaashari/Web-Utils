"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { viewOdt } = await import("@/lib/file-formats");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return viewOdt(inputs);
}

export function OdtViewerPage() {
    return <FileTool name="ODT Viewer" description="Read OpenDocument text (.odt) files and save them as HTML." accept=".odt,application/vnd.oasis.opendocument.text" multiple={false} fields={FIELDS} runTool={runTool} />;
}
