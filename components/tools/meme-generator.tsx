"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "top",
        "label": "Top text",
        "defaultValue": ""
    },
    {
        "id": "bottom",
        "label": "Bottom text",
        "defaultValue": ""
    },
    {
        "id": "size",
        "label": "Text size (%)",
        "defaultValue": "11",
        "type": "number"
    },
    {
        "id": "upper",
        "label": "Uppercase",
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
    const { makeMeme } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return makeMeme(inputs, fields);
}

export function MemeGeneratorPage() {
    return <FileTool name="Meme Generator" description="Make classic memes with top and bottom text." accept="image/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
