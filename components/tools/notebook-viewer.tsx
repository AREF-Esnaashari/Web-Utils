"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { viewNotebook } = await import("@/lib/file-formats");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return viewNotebook(inputs);
}

export function NotebookViewerPage() {
    return <FileTool name="Notebook Viewer" description="View Jupyter .ipynb notebooks with outputs, and export HTML or Python." accept=".ipynb,application/json" multiple={false} fields={FIELDS} runTool={runTool} />;
}
