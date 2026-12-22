"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "layout",
        "label": "Layout",
        "type": "select",
        "defaultValue": "auto",
        "options": [
            {
                "value": "auto",
                "label": "Automatic"
            },
            {
                "value": "single",
                "label": "Single block"
            },
            {
                "value": "sparse",
                "label": "Scattered text"
            }
        ]
    },
    {
        "id": "enhance",
        "label": "Enhance contrast",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Yes"
            },
            {
                "value": "no",
                "label": "No"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { imageToText } = await import("@/lib/ocr");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return imageToText(inputs, fields);
}

export function ImageToTextPage() {
    return <FileTool name="Image To Text" description="Extract text from images and screenshots with OCR." accept="image/*" multiple={true} fields={FIELDS} runTool={runTool} />;
}
