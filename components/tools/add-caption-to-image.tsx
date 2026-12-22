"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "text",
        "label": "Caption",
        "defaultValue": "When the code works on the first try"
    },
    {
        "id": "barPosition",
        "label": "Bar",
        "type": "select",
        "defaultValue": "top",
        "options": [
            {
                "value": "top",
                "label": "Above"
            },
            {
                "value": "bottom",
                "label": "Below"
            }
        ]
    },
    {
        "id": "barSize",
        "label": "Bar height (%)",
        "defaultValue": "18",
        "type": "number"
    },
    {
        "id": "barColor",
        "label": "Bar colour",
        "defaultValue": "#ffffff"
    },
    {
        "id": "color",
        "label": "Text colour",
        "defaultValue": "#111111"
    },
    {
        "id": "size",
        "label": "Text size (% of bar)",
        "defaultValue": "34",
        "type": "number"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { addCaption } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return addCaption(inputs, fields);
}

export function AddCaptionToImagePage() {
    return <FileTool name="Add Caption To Image" description="Add a caption bar above or below a photo." accept="image/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
