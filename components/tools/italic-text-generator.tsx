"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { italicText } from "@/lib/text-styles";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "family",
        "label": "Font",
        "kind": "select",
        "defaultValue": "serif",
        "options": [
            {
                "value": "serif",
                "label": "Serif 𝑖𝑡𝑎𝑙𝑖𝑐"
            },
            {
                "value": "sans",
                "label": "Sans 𝘪𝘵𝘢𝘭𝘪𝘤"
            }
        ]
    },
    {
        "id": "weight",
        "label": "Weight",
        "kind": "select",
        "defaultValue": "normal",
        "options": [
            {
                "value": "normal",
                "label": "Normal"
            },
            {
                "value": "bold",
                "label": "Bold 𝒊𝒕𝒂𝒍𝒊𝒄"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: italicText(text, values) };
}

export function ItalicTextGeneratorPage() {
    return (
        <LiveTextTool
            name="Italic Text Generator"
            description="Turn text into 𝘪𝘵𝘢𝘭𝘪𝘤 Unicode letters you can paste anywhere."
            options={OPTIONS}
            compute={compute}
            filename="italic-text-generator.txt"
        />
    );
}
