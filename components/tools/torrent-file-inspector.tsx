"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { inspectTorrent } = await import("@/lib/file-formats");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return inspectTorrent(inputs);
}

export function TorrentFileInspectorPage() {
    return <FileTool name="Torrent File Inspector" description="Read a .torrent file: name, files, size, trackers and magnet link." accept=".torrent,application/x-bittorrent" multiple={false} fields={FIELDS} runTool={runTool} />;
}
