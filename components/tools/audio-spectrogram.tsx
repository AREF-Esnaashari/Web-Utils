"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "width",
        "label": "Width (px)",
        "defaultValue": "1200",
        "type": "number"
    },
    {
        "id": "height",
        "label": "Height (px)",
        "defaultValue": "512",
        "type": "number"
    },
    {
        "id": "fft",
        "label": "FFT size",
        "type": "select",
        "defaultValue": "2048",
        "options": [
            {
                "value": "512",
                "label": "512"
            },
            {
                "value": "1024",
                "label": "1024"
            },
            {
                "value": "2048",
                "label": "2048"
            },
            {
                "value": "4096",
                "label": "4096"
            },
            {
                "value": "8192",
                "label": "8192"
            }
        ]
    },
    {
        "id": "scale",
        "label": "Frequency scale",
        "type": "select",
        "defaultValue": "log",
        "options": [
            {
                "value": "log",
                "label": "Logarithmic"
            },
            {
                "value": "linear",
                "label": "Linear"
            }
        ]
    },
    {
        "id": "range",
        "label": "Dynamic range (dB)",
        "defaultValue": "90",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { spectrogramImage } = await import("@/lib/audio/files");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return spectrogramImage(inputs, fields);
}

export function AudioSpectrogramPage() {
    return <FileTool name="Audio Spectrogram" description="Render a spectrogram image showing frequencies over time." accept="audio/*,.mp3,.wav,.m4a,.ogg,.flac,.aac,.opus,.webm" multiple={false} fields={FIELDS} runTool={runTool} />;
}
