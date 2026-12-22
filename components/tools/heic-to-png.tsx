"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { heicToPng } = await import("@/lib/image/heic");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return heicToPng(inputs);
}

export function HeicToPngPage() {
    return <FileTool name="HEIC To PNG" description="Convert HEIC photos to lossless PNG." accept="image/heic,image/heif,.heic,.heif" multiple={true} fields={FIELDS} runTool={runTool} />;
}
