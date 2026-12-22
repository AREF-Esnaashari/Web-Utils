"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { jsonPathTest } from "@/lib/parsers";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "path",
        "label": "JSONPath",
        "kind": "text",
        "defaultValue": "$..name",
        "hint": "e.g. $.store.book[*].title or $..book[?(@.price < 10)]"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: jsonPathTest(text, values) };
}

export function JsonpathTesterPage() {
    return (
        <LiveTextTool
            name="JSONPath Tester"
            description="Test JSONPath expressions against your JSON."
            options={OPTIONS}
            compute={compute}
            filename="jsonpath-tester.txt"
        />
    );
}
