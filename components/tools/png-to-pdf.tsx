"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { imagesIntoPdf } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return imagesIntoPdf(inputs);
}

export function PngToPdfPage() {
    return <FileTool name="PNG To PDF" description="Combine PNG images into a PDF." accept="image/png,.png" multiple={true} fields={FIELDS} runTool={runTool} />;
}
