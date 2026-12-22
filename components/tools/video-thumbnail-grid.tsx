"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "columns",
        "label": "Columns",
        "defaultValue": "4",
        "type": "number"
    },
    {
        "id": "rows",
        "label": "Rows",
        "defaultValue": "4",
        "type": "number"
    },
    {
        "id": "tileWidth",
        "label": "Thumbnail width (px)",
        "defaultValue": "320",
        "type": "number"
    },
    {
        "id": "timestamps",
        "label": "Timestamps",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Show"
            },
            {
                "value": "no",
                "label": "Hide"
            }
        ]
    },
    {
        "id": "header",
        "label": "Header with file info",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Show"
            },
            {
                "value": "no",
                "label": "Hide"
            }
        ]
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
    const { thumbnailGrid } = await import("@/lib/video/frames");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return thumbnailGrid(inputs, fields);
}

export function VideoThumbnailGridPage() {
    return <FileTool name="Video Thumbnail Grid" description="Make a contact-sheet image of evenly spaced video frames." accept="video/*,.mp4,.webm,.mov,.mkv,.m4v" multiple={false} fields={FIELDS} runTool={runTool} />;
}
