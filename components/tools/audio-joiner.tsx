"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "gap",
        "label": "Gap between files (seconds)",
        "defaultValue": "0",
        "type": "number"
    },
    {
        "id": "crossfade",
        "label": "Crossfade (seconds)",
        "defaultValue": "0",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { joinAudio } = await import("@/lib/audio/files");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return joinAudio(inputs, fields);
}

export function AudioJoinerPage() {
    return <FileTool name="Audio Joiner" description="Join several audio files into one track, with an optional gap or crossfade." accept="audio/*,.mp3,.wav,.m4a,.ogg,.flac,.aac,.opus,.webm" multiple={true} fields={FIELDS} runTool={runTool} />;
}
