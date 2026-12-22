"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "mode",
        "label": "Mode",
        "type": "select",
        "defaultValue": "encode",
        "options": [
            {
                "value": "encode",
                "label": "Hide a message"
            },
            {
                "value": "decode",
                "label": "Reveal a message"
            }
        ]
    },
    {
        "id": "message",
        "label": "Message to hide",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { steganography } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return steganography(inputs, fields);
}

export function ImageSteganographyPage() {
    return <FileTool name="Image Steganography" description="Hide a secret text message inside an image, or reveal one." accept="image/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
