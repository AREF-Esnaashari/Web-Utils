"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { gifFrames } = await import("@/lib/image/gif-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return gifFrames(inputs);
}

export function GifFrameExtractorPage() {
    return <FileTool name="GIF Frame Extractor" description="Split an animated GIF into PNG frames." accept="image/gif,.gif" multiple={false} fields={FIELDS} runTool={runTool} />;
}
