"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { imagesIntoPdf } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return imagesIntoPdf(inputs);
}

export function JpgToPdfPage() {
    return <FileTool name="JPG To PDF" description="Combine JPG photos into a PDF." accept="image/jpeg,.jpg,.jpeg" multiple={true} fields={FIELDS} runTool={runTool} />;
}
