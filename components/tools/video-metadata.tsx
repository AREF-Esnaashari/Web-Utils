"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [];

async function runTool(files: File[]) {
    const { videoMetadata } = await import("@/lib/video/frames");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return videoMetadata(inputs);
}

export function VideoMetadataPage() {
    return <FileTool name="Video Metadata" description="Show duration, resolution, bitrate, container and codecs of a video file." accept="video/*,.mp4,.webm,.mov,.mkv,.m4v" multiple={false} fields={FIELDS} runTool={runTool} />;
}
