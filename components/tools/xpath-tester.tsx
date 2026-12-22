"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { xpathTest } from "@/lib/parsers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "path",
        "label": "XPath",
        "kind": "text",
        "defaultValue": "//book/title",
        "hint": "e.g. //book[@lang='en']/title, /catalog/book[1], //@id, //title/text()"
    },
    {
        "id": "output",
        "label": "Show",
        "kind": "select",
        "defaultValue": "xml",
        "options": [
            {
                "value": "xml",
                "label": "Matching XML"
            },
            {
                "value": "text",
                "label": "Text content"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: xpathTest(text, values) };
}

export function XpathTesterPage() {
    return (
        <LiveTextTool
            name="XPath Tester"
            description="Test XPath expressions against XML."
            options={OPTIONS}
            compute={compute}
            filename="xpath-tester.txt"
        />
    );
}
