"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { redactText } from "@/lib/security-text-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "emails",
        "label": "Emails",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "phones",
        "label": "Phone numbers",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "cards",
        "label": "Card numbers (Luhn-valid)",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "ips",
        "label": "IP addresses",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "urls",
        "label": "URLs",
        "kind": "checkbox",
        "defaultValue": "false"
    },
    {
        "id": "ssn",
        "label": "US SSNs",
        "kind": "checkbox",
        "defaultValue": "true"
    },
    {
        "id": "words",
        "label": "Also redact (comma-separated)",
        "kind": "text",
        "defaultValue": ""
    },
    {
        "id": "style",
        "label": "Replace with",
        "kind": "select",
        "defaultValue": "label",
        "options": [
            {
                "value": "label",
                "label": "[LABEL]"
            },
            {
                "value": "blocks",
                "label": "█ blocks"
            },
            {
                "value": "stars",
                "label": "*** stars"
            }
        ]
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: redactText(text, values) };
}

export function TextRedactorPage() {
    return (
        <LiveTextTool
            name="Text Redactor"
            description="Redact emails, phone numbers, card numbers, IPs, URLs and custom words."
            options={OPTIONS}
            compute={compute}
            filename="text-redactor.txt"
        />
    );
}
