"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { formFields } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return formFields(inputs);
}

export function PdfFormFieldsInspectorPage() {
    return <FileTool name="PDF Form Fields Inspector" description="List every form field in a PDF with its type, value and options." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
