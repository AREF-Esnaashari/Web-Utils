"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { dotenvIniConvert } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "direction",
        "label": "Direction",
        "kind": "select",
        "defaultValue": "env-to-ini",
        "options": [
            {
                "value": "env-to-ini",
                "label": ".env to INI"
            },
            {
                "value": "ini-to-env",
                "label": "INI to .env"
            }
        ]
    },
    {
        "id": "sections",
        "label": "SECTION__KEY names",
        "kind": "select",
        "defaultValue": "false",
        "options": [
            {
                "value": "false",
                "label": "Keep as keys"
            },
            {
                "value": "true",
                "label": "Map to INI sections"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: dotenvIniConvert(text, values) };
}

export function DotenvIniConverterPage() {
    return (
        <LiveTextTool
            name="Dotenv INI Converter"
            description="Convert .env files to INI and INI files to .env."
            options={OPTIONS}
            compute={compute}
            filename="dotenv-ini-converter.txt"
        />
    );
}
