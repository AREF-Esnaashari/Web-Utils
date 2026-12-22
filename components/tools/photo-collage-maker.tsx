"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "size",
        "label": "Size",
        "type": "select",
        "defaultValue": "1600x1600",
        "options": [
            {
                "value": "1600x1600",
                "label": "Square 1600"
            },
            {
                "value": "1080x1350",
                "label": "Portrait 1080×1350"
            },
            {
                "value": "1920x1080",
                "label": "Wide 1920×1080"
            },
            {
                "value": "1080x1920",
                "label": "Story 1080×1920"
            }
        ]
    },
    {
        "id": "columns",
        "label": "Columns (0 = auto)",
        "defaultValue": "0",
        "type": "number"
    },
    {
        "id": "gap",
        "label": "Gap (px)",
        "defaultValue": "12",
        "type": "number"
    },
    {
        "id": "radius",
        "label": "Corner radius (px)",
        "defaultValue": "0",
        "type": "number"
    },
    {
        "id": "background",
        "label": "Background",
        "defaultValue": "#ffffff"
    },
    {
        "id": "fit",
        "label": "Fit",
        "type": "select",
        "defaultValue": "cover",
        "options": [
            {
                "value": "cover",
                "label": "Fill cells"
            },
            {
                "value": "contain",
                "label": "Show whole photo"
            }
        ]
    },
    {
        "id": "format",
        "label": "Format",
        "type": "select",
        "defaultValue": "jpeg",
        "options": [
            {
                "value": "jpeg",
                "label": "JPG"
            },
            {
                "value": "png",
                "label": "PNG"
            },
            {
                "value": "webp",
                "label": "WebP"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { photoCollage } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return photoCollage(inputs, fields);
}

export function PhotoCollageMakerPage() {
    return <FileTool name="Photo Collage Maker" description="Arrange photos in a grid collage." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
