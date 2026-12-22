"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { escapeString } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "format",
        "label": "Format",
        "kind": "select",
        "defaultValue": "json",
        "options": [
            {
                "value": "json",
                "label": "JSON"
            },
            {
                "value": "javascript",
                "label": "JavaScript"
            },
            {
                "value": "html",
                "label": "HTML"
            },
            {
                "value": "sql",
                "label": "SQL"
            },
            {
                "value": "csv",
                "label": "CSV"
            },
            {
                "value": "url",
                "label": "URL"
            }
        ]
    },
    {
        "id": "mode",
        "label": "Mode",
        "kind": "select",
        "defaultValue": "escape",
        "options": [
            {
                "value": "escape",
                "label": "Escape"
            },
            {
                "value": "unescape",
                "label": "Unescape"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: escapeString(text, values) };
}

export function StringEscaperPage() {
    return (
        <LiveTextTool
            name="String Escaper"
            description="Escape or unescape strings for JSON, JavaScript, HTML, SQL, CSV and URLs."
            options={OPTIONS}
            compute={compute}
            filename="string-escaper.txt"
        />
    );
}
