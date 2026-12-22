"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "bitrate",
        "label": "Bitrate",
        "type": "select",
        "defaultValue": "96",
        "options": [
            {
                "value": "32",
                "label": "32 kbps (speech)"
            },
            {
                "value": "64",
                "label": "64 kbps"
            },
            {
                "value": "96",
                "label": "96 kbps"
            },
            {
                "value": "128",
                "label": "128 kbps"
            },
            {
                "value": "160",
                "label": "160 kbps (music)"
            }
        ]
    },
    {
        "id": "channels",
        "label": "Channels",
        "type": "select",
        "defaultValue": "auto",
        "options": [
            {
                "value": "auto",
                "label": "Keep (up to stereo)"
            },
            {
                "value": "mono",
                "label": "Mono"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { audioToOpus } = await import("@/lib/audio/files");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return audioToOpus(inputs, fields);
}

export function AudioToOpusPage() {
    return <FileTool name="Audio To OPUS" description="Convert audio to small, high-quality Opus files." accept="audio/*,.mp3,.wav,.m4a,.ogg,.flac,.aac,.opus,.webm" multiple={false} fields={FIELDS} runTool={runTool} />;
}
