"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { accessibilityCheck } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return accessibilityCheck(inputs);
}

export function PdfAccessibilityCheckerPage() {
    return <FileTool name="PDF Accessibility Checker" description="Check a PDF for common accessibility problems." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
