"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateRandomAddresses } from "@/lib/random-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "type",
        "label": "Type",
        "type": "select",
        "defaultValue": "ipv4",
        "options": [
            {
                "value": "ipv4",
                "label": "Public IPv4"
            },
            {
                "value": "private",
                "label": "Private IPv4 (RFC 1918)"
            },
            {
                "value": "ipv6",
                "label": "IPv6"
            },
            {
                "value": "mac",
                "label": "MAC address"
            }
        ]
    },
    {
        "id": "count",
        "label": "How many",
        "type": "number",
        "defaultValue": "5"
    },
    {
        "id": "separator",
        "label": "MAC separator",
        "type": "select",
        "defaultValue": ":",
        "options": [
            {
                "value": ":",
                "label": ":"
            },
            {
                "value": "-",
                "label": "-"
            }
        ]
    }
];

export function RandomIpMacGeneratorPage() {
    return <FormTool name="Random IP MAC Generator" description="Generate random public or private IPv4, IPv6 and MAC addresses for testing." fields={FIELDS} calculate={(fields) => generateRandomAddresses(fields)} />;
}
