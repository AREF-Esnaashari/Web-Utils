"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { colorSpaceInspector } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return colorSpaceInspector(inputs);
}

export function PdfColorSpaceInspectorPage() {
    return <FileTool name="PDF Color Space Inspector" description="Check whether a PDF uses RGB, CMYK, grayscale or spot colours." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
