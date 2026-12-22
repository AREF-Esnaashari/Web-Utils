"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { splitByBookmarks } = await import("@/lib/pdf/edit");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return splitByBookmarks(inputs);
}

export function SplitPdfByBookmarksPage() {
    return <FileTool name="Split PDF By Bookmarks" description="Split a PDF into one file per top-level bookmark." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
