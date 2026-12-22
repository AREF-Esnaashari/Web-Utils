"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "country",
        "label": "Size",
        "type": "select",
        "defaultValue": "eu",
        "options": [
            {
                "value": "eu",
                "label": "35×45 mm (EU, UK, India and more)"
            },
            {
                "value": "us",
                "label": "2×2 in (US)"
            },
            {
                "value": "ca",
                "label": "50×70 mm (Canada)"
            },
            {
                "value": "cn",
                "label": "33×48 mm (China)"
            },
            {
                "value": "jp",
                "label": "35×45 mm (Japan)"
            },
            {
                "value": "au",
                "label": "35×45 mm (Australia)"
            }
        ]
    },
    {
        "id": "zoom",
        "label": "Zoom (%)",
        "defaultValue": "100",
        "type": "number"
    },
    {
        "id": "offsetX",
        "label": "Move left/right (%)",
        "defaultValue": "0",
        "type": "number"
    },
    {
        "id": "offsetY",
        "label": "Move up/down (%)",
        "defaultValue": "0",
        "type": "number"
    },
    {
        "id": "background",
        "label": "Background",
        "defaultValue": "#ffffff"
    },
    {
        "id": "guides",
        "label": "Face guide",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "No"
            },
            {
                "value": "yes",
                "label": "Show"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { passportPhoto } = await import("@/lib/image/multi");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return passportPhoto(inputs, fields);
}

export function PassportPhotoMakerPage() {
    return <FileTool name="Passport Photo Maker" description="Make passport and visa photos at the right size, with a 6×4 print sheet." accept="image/*" multiple={false} fields={FIELDS} runTool={runTool} />;
}
