"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "dpi",
        "label": "DPI",
        "type": "select",
        "defaultValue": "300",
        "options": [
            {
                "value": "72",
                "label": "72"
            },
            {
                "value": "96",
                "label": "96"
            },
            {
                "value": "150",
                "label": "150"
            },
            {
                "value": "200",
                "label": "200"
            },
            {
                "value": "300",
                "label": "300"
            },
            {
                "value": "600",
                "label": "600"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { changeDpi } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return changeDpi(inputs, fields);
}

export function ImageDpiChangerPage() {
    return <FileTool name="Image DPI Changer" description="Change the DPI stored in PNG and JPG files without resampling." accept="image/png,image/jpeg,.png,.jpg,.jpeg" multiple={true} fields={FIELDS} runTool={runTool} />;
}
