"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { epubToText } = await import("@/lib/file-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return epubToText(inputs);
}

export function EpubToTextPage() {
    return <FileTool name="EPUB To Text" description="Extract the text of an EPUB e-book in reading order." accept="application/epub+zip,.epub" multiple={false} fields={FIELDS} runTool={runTool} />;
}
