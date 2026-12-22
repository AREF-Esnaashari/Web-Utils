"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "mode",
        "label": "Mode",
        "type": "select",
        "defaultValue": "read",
        "options": [
            {
                "value": "read",
                "label": "Read .ics files"
            },
            {
                "value": "create",
                "label": "Create an event"
            }
        ]
    },
    {
        "id": "title",
        "label": "Event title (create)",
        "defaultValue": ""
    },
    {
        "id": "start",
        "label": "Start, e.g. 2025-06-01 14:00",
        "defaultValue": ""
    },
    {
        "id": "end",
        "label": "End (optional)",
        "defaultValue": ""
    },
    {
        "id": "minutes",
        "label": "Duration in minutes",
        "defaultValue": "60",
        "type": "number"
    },
    {
        "id": "location",
        "label": "Location",
        "defaultValue": ""
    },
    {
        "id": "description",
        "label": "Description",
        "defaultValue": ""
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { icsTool } = await import("@/lib/file-formats");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return icsTool(inputs, fields);
}

export function IcsCalendarToolPage() {
    return <FileTool name="ICS Calendar Tool" description="Read .ics calendar files as a list and CSV, or create an event file." accept=".ics,text/calendar" multiple={true} fields={FIELDS} runTool={runTool} />;
}
