"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { extractImages } = await import("@/lib/pdf/more");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return extractImages(inputs);
}

export function ExtractPdfImagesPage() {
    return <FileTool name="Extract PDF Images" description="Save the images embedded in a PDF at full resolution." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
