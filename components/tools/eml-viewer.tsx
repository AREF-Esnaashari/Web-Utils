"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { viewEml } = await import("@/lib/file-formats");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return viewEml(inputs);
}

export function EmlViewerPage() {
    return <FileTool name="EML Viewer" description="Open .eml email files: headers, body, attachments and authentication." accept=".eml,message/rfc822" multiple={false} fields={FIELDS} runTool={runTool} />;
}
