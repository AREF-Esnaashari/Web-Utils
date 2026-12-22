"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { removeBlankPages } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return removeBlankPages(inputs);
}

export function RemoveBlankPdfPagesPage() {
    return <FileTool name="Remove Blank PDF Pages" description="Find and delete blank pages from a PDF." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
