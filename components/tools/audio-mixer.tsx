"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "gains",
        "label": "Volume per track in dB (e.g. 0, -6)",
        "defaultValue": ""
    },
    {
        "id": "normalize",
        "label": "Normalise to -1 dB",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Yes"
            },
            {
                "value": "no",
                "label": "Only if it would clip"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { mixAudio } = await import("@/lib/audio/files");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return mixAudio(inputs, fields);
}

export function AudioMixerPage() {
    return <FileTool name="Audio Mixer" description="Mix several audio tracks into one, with a volume for each." accept="audio/*,.mp3,.wav,.m4a,.ogg,.flac,.aac,.opus,.webm" multiple={true} fields={FIELDS} runTool={runTool} />;
}
