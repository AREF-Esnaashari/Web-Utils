"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { cssBlob } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "seed",
        "label": "Seed",
        "defaultValue": "7",
        "kind": "number",
        "min": 1,
        "max": 99999
    },
    {
        "id": "c1",
        "label": "Colour 1",
        "defaultValue": "#06b6d4",
        "kind": "color"
    },
    {
        "id": "c2",
        "label": "Colour 2",
        "defaultValue": "#6366f1",
        "kind": "color"
    },
    {
        "id": "animate",
        "label": "Morph animation",
        "defaultValue": "false",
        "kind": "checkbox"
    }
];

export function CssBlobGeneratorPage() {
    return <CssPreviewTool name="CSS Blob Generator" description="Make organic blob shapes with pure CSS border-radius." fields={FIELDS} generate={cssBlob} filename="css-blob-generator.css" />;
}
