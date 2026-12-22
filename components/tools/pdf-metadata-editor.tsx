"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "title",
        "label": "Title",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "author",
        "label": "Author",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "subject",
        "label": "Subject",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "keywords",
        "label": "Keywords (comma-separated)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "creator",
        "label": "Creator",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "producer",
        "label": "Producer",
        "type": "text",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { editMetadata } = await import("@/lib/pdf/tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return editMetadata(inputs, fields);
}

export function PdfMetadataEditorPage() {
    return <FileTool name="PDF Metadata Editor" description="Edit a PDF's title, author, subject, keywords, creator and producer." accept="application/pdf,.pdf" multiple={false} fields={FIELDS} runTool={runTool} />;
}
