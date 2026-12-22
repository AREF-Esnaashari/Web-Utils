"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "bookmarks",
        "label": "Bookmarks: Title | page, indent with 2 spaces",
        "defaultValue": "Introduction | 1"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { editBookmarks } = await import("@/lib/pdf/edit");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return editBookmarks(inputs, fields);
}

export function PdfBookmarksEditorPage() {
    return <FileTool name="PDF Bookmarks Editor" description="Add a bookmark outline to a PDF." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
