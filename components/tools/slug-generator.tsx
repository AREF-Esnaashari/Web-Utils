"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { slugify } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "separator",
        "label": "Separator",
        "kind": "select",
        "defaultValue": "hyphen",
        "options": [
            {
                "value": "hyphen",
                "label": "Hyphen (-)"
            },
            {
                "value": "underscore",
                "label": "Underscore (_)"
            }
        ]
    },
    {
        "id": "lowercase",
        "label": "Letter case",
        "kind": "select",
        "defaultValue": "true",
        "options": [
            {
                "value": "true",
                "label": "Lowercase"
            },
            {
                "value": "false",
                "label": "Keep case"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: slugify(text, values) };
}

export function SlugGeneratorPage() {
    return (
        <LiveTextTool
            name="Slug Generator"
            description="Turn titles into URL-friendly slugs, one per line."
            options={OPTIONS}
            compute={compute}
            filename="slug-generator.txt"
        />
    );
}
