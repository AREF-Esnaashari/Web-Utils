"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { viewMsg } = await import("@/lib/file-formats");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return viewMsg(inputs);
}

export function OutlookMsgViewerPage() {
    return <FileTool name="Outlook MSG Viewer" description="Open Outlook .msg files without Outlook." accept=".msg,application/vnd.ms-outlook" multiple={false} fields={FIELDS} runTool={runTool} />;
}
