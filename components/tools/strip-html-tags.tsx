"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { stripHtmlTags } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "keepBreaks",
        "label": "Keep line breaks for <br>, <p> and block tags",
        "kind": "checkbox",
        "defaultValue": "true"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: stripHtmlTags(text, values) };
}

export function StripHtmlTagsPage() {
    return (
        <LiveTextTool
            name="Strip HTML Tags"
            description="Remove HTML tags, scripts and comments and decode entities to plain text."
            options={OPTIONS}
            compute={compute}
            filename="strip-html-tags.txt"
        />
    );
}
