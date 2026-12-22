"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { tomlJsonConvert } from "@/lib/parsers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "direction",
        "label": "Direction",
        "kind": "select",
        "defaultValue": "toml-to-json",
        "options": [
            {
                "value": "toml-to-json",
                "label": "TOML to JSON"
            },
            {
                "value": "json-to-toml",
                "label": "JSON to TOML"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: tomlJsonConvert(text, values) };
}

export function TomlJsonConverterPage() {
    return (
        <LiveTextTool
            name="TOML JSON Converter"
            description="Convert TOML to JSON and JSON to TOML."
            options={OPTIONS}
            compute={compute}
            filename="toml-json-converter.txt"
        />
    );
}
