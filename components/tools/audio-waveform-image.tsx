"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "width",
        "label": "Width (px)",
        "defaultValue": "1600",
        "type": "number"
    },
    {
        "id": "height",
        "label": "Height (px)",
        "defaultValue": "300",
        "type": "number"
    },
    {
        "id": "color",
        "label": "Wave colour",
        "defaultValue": "#2563eb"
    },
    {
        "id": "background",
        "label": "Background",
        "defaultValue": "#ffffff"
    },
    {
        "id": "transparent",
        "label": "Transparent background",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "No"
            },
            {
                "value": "yes",
                "label": "Yes"
            }
        ]
    },
    {
        "id": "style",
        "label": "Style",
        "type": "select",
        "defaultValue": "bars",
        "options": [
            {
                "value": "bars",
                "label": "Bars"
            },
            {
                "value": "line",
                "label": "Solid"
            },
            {
                "value": "mirror-top",
                "label": "Bottom-up bars"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { waveformImage } = await import("@/lib/audio/files");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return waveformImage(inputs, fields);
}

export function AudioWaveformImagePage() {
    return <FileTool name="Audio Waveform Image" description="Turn an audio file into a waveform PNG image." accept="audio/*,.mp3,.wav,.m4a,.ogg,.flac,.aac,.opus,.webm" multiple={false} fields={FIELDS} runTool={runTool} />;
}
