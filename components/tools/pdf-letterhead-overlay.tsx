"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "pages",
        "label": "Pages",
        "type": "select",
        "defaultValue": "all",
        "options": [
            {
                "value": "all",
                "label": "Every page"
            },
            {
                "value": "first",
                "label": "First page only"
            }
        ]
    },
    {
        "id": "layer",
        "label": "Layer",
        "type": "select",
        "defaultValue": "behind",
        "options": [
            {
                "value": "behind",
                "label": "Behind the text"
            },
            {
                "value": "over",
                "label": "On top"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { letterheadOverlay } = await import("@/lib/pdf/edit");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return letterheadOverlay(inputs, fields);
}

export function PdfLetterheadOverlayPage() {
    return <FileTool name="PDF Letterhead Overlay" description="Put your letterhead PDF behind every page of a document." accept="application/pdf,.pdf" multiple={true} fields={FIELDS} runTool={runTool} />;
}
