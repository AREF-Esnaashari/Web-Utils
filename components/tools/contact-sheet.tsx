"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "columns",
        "label": "Columns",
        "defaultValue": "5",
        "type": "number"
    },
    {
        "id": "tile",
        "label": "Thumbnail size (px)",
        "defaultValue": "240",
        "type": "number"
    },
    {
        "id": "background",
        "label": "Background",
        "defaultValue": "#ffffff"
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
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { contactSheet } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return contactSheet(inputs, fields);
}

export function ContactSheetPage() {
    return <FileTool name="Contact Sheet" description="Make a contact sheet of many images with their file names." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
