"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { asciiBanner } from "@/lib/text-utilities";

const FIELDS: FormToolField[] = [
    {
        "id": "text",
        "label": "Text",
        "type": "textarea",
        "defaultValue": "HELLO"
    },
    {
        "id": "style",
        "label": "Style",
        "type": "select",
        "defaultValue": "hash",
        "options": [
            {
                "value": "hash",
                "label": "# hashes"
            },
            {
                "value": "block",
                "label": "█ blocks"
            },
            {
                "value": "shade",
                "label": "▓ shaded"
            },
            {
                "value": "star",
                "label": "* stars"
            },
            {
                "value": "dots",
                "label": "● dots"
            }
        ]
    },
    {
        "id": "spacing",
        "label": "Letter spacing",
        "defaultValue": "1",
        "type": "number"
    },
    {
        "id": "border",
        "label": "Border",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "No"
            },
            {
                "value": "yes",
                "label": "Yes"
            }
        ]
    }
];

export function AsciiArtBannerPage() {
    return <FormTool name="ASCII Art Banner" description="Turn text into large ASCII art banners." fields={FIELDS} calculate={(fields) => asciiBanner(fields)} />;
}
