"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { booklet } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return booklet(inputs);
}

export function PdfBookletPage() {
    return <FileTool name="PDF Booklet" description="Arrange a PDF as a printable, foldable booklet." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
