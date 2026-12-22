"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "mode",
        "label": "Which frames",
        "type": "select",
        "defaultValue": "count",
        "options": [
            {
                "value": "count",
                "label": "Evenly spaced"
            },
            {
                "value": "interval",
                "label": "Every N seconds"
            },
            {
                "value": "times",
                "label": "At given times"
            }
        ]
    },
    {
        "id": "count",
        "label": "How many (evenly spaced)",
        "defaultValue": "10",
        "type": "number"
    },
    {
        "id": "interval",
        "label": "Every N seconds",
        "defaultValue": "1",
        "type": "number"
    },
    {
        "id": "times",
        "label": "Times (e.g. 0:05, 12.5)",
        "defaultValue": ""
    },
    {
        "id": "format",
        "label": "Format",
        "type": "select",
        "defaultValue": "png",
        "options": [
            {
                "value": "png",
                "label": "PNG"
            },
            {
                "value": "jpeg",
                "label": "JPG"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { extractFrames } = await import("@/lib/video/frames");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return extractFrames(inputs, fields);
}

export function VideoFrameExtractorPage() {
    return <FileTool name="Video Frame Extractor" description="Save frames from a video as PNG or JPG images." accept="video/*,.mp4,.webm,.mov,.mkv,.m4v" multiple={false} fields={FIELDS} runTool={runTool} />;
}
