"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "Artist",
        "label": "Artist",
        "defaultValue": ""
    },
    {
        "id": "Copyright",
        "label": "Copyright",
        "defaultValue": ""
    },
    {
        "id": "ImageDescription",
        "label": "Description",
        "defaultValue": ""
    },
    {
        "id": "DateTimeOriginal",
        "label": "Date taken (YYYY-MM-DD HH:MM)",
        "defaultValue": ""
    },
    {
        "id": "Software",
        "label": "Software",
        "defaultValue": ""
    },
    {
        "id": "mode",
        "label": "Other EXIF fields",
        "type": "select",
        "defaultValue": "keep",
        "options": [
            {
                "value": "keep",
                "label": "Keep camera, model and orientation"
            },
            {
                "value": "replace",
                "label": "Remove everything else (incl. GPS)"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { editExif } = await import("@/lib/image/exif-write");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return editExif(inputs, fields);
}

export function ExifEditorPage() {
    return <FileTool name="EXIF Editor" description="Edit the description, artist, copyright and dates stored in a JPG photo." accept="image/jpeg,.jpg,.jpeg" multiple={false} fields={FIELDS} runTool={runTool} />;
}
