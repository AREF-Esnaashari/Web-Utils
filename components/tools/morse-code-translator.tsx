"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { morse } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "mode",
        "label": "Mode",
        "kind": "select",
        "defaultValue": "auto",
        "options": [
            {
                "value": "auto",
                "label": "Detect"
            },
            {
                "value": "encode",
                "label": "Text to Morse"
            },
            {
                "value": "decode",
                "label": "Morse to text"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: morse(text, values) };
}

export function MorseCodeTranslatorPage() {
    return (
        <LiveTextTool
            name="Morse Code Translator"
            description="Translate text to Morse code and Morse code back to text."
            options={OPTIONS}
            compute={compute}
            filename="morse-code-translator.txt"
        />
    );
}
