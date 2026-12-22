"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { structureInspector } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return structureInspector(inputs);
}

export function PdfStructureInspectorPage() {
    return <FileTool name="PDF Structure Inspector" description="Inspect a PDF's pages, sizes, objects, forms, bookmarks, tags and metadata." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
