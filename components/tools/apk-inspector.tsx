"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { inspectApk } = await import("@/lib/file-formats");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return inspectApk(inputs);
}

export function ApkInspectorPage() {
    return <FileTool name="APK Inspector" description="Read an Android APK's package name, version, SDKs and permissions." accept=".apk,application/vnd.android.package-archive" multiple={false} fields={FIELDS} runTool={runTool} />;
}
