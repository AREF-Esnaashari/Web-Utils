"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateUuids } from "@/lib/random-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "count",
        "label": "How many",
        "type": "number",
        "defaultValue": "5"
    },
    {
        "id": "version",
        "label": "Version",
        "type": "select",
        "defaultValue": "v4",
        "options": [
            {
                "value": "v4",
                "label": "v4 (random)"
            },
            {
                "value": "v7",
                "label": "v7 (time-ordered)"
            },
            {
                "value": "nil",
                "label": "Nil"
            }
        ]
    },
    {
        "id": "case",
        "label": "Letter case",
        "type": "select",
        "defaultValue": "lower",
        "options": [
            {
                "value": "lower",
                "label": "Lowercase"
            },
            {
                "value": "upper",
                "label": "Uppercase"
            }
        ]
    },
    {
        "id": "hyphens",
        "label": "Hyphens",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Keep"
            },
            {
                "value": "no",
                "label": "Remove"
            }
        ]
    },
    {
        "id": "format",
        "label": "Format",
        "type": "select",
        "defaultValue": "plain",
        "options": [
            {
                "value": "plain",
                "label": "Plain"
            },
            {
                "value": "braces",
                "label": "{braces}"
            },
            {
                "value": "urn",
                "label": "urn:uuid:"
            }
        ]
    }
];

export function UuidGeneratorPage() {
    return <FormTool name="UUID Generator" description="Generate random v4 or time-ordered v7 UUIDs." fields={FIELDS} calculate={(fields) => generateUuids(fields)} />;
}
