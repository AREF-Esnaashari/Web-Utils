"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { privacyPolicy } from "@/lib/business-docs";

const FIELDS: FormToolField[] = [
    {
        "id": "company",
        "label": "Company or site name",
        "type": "text",
        "defaultValue": "Example Ltd"
    },
    {
        "id": "website",
        "label": "Website URL",
        "type": "text",
        "defaultValue": "https://example.com"
    },
    {
        "id": "email",
        "label": "Contact email",
        "type": "text",
        "defaultValue": "privacy@example.com"
    },
    {
        "id": "data",
        "label": "Data you collect (separate with ;, optional)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "thirdParties",
        "label": "Service providers (separate with ;, optional)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "cookies",
        "label": "Uses cookies",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Yes"
            },
            {
                "value": "no",
                "label": "Only essential"
            }
        ]
    },
    {
        "id": "region",
        "label": "Region sections",
        "type": "select",
        "defaultValue": "global",
        "options": [
            {
                "value": "global",
                "label": "GDPR and CCPA"
            },
            {
                "value": "eu",
                "label": "GDPR (EU/UK)"
            },
            {
                "value": "us",
                "label": "CCPA (California)"
            },
            {
                "value": "none",
                "label": "None"
            }
        ]
    },
    {
        "id": "date",
        "label": "Effective date (optional)",
        "type": "text",
        "defaultValue": ""
    }
];

export function PrivacyPolicyGeneratorPage() {
    return <FormTool name="Privacy Policy Generator" description="Generate a starter privacy policy for a website or app." fields={FIELDS} calculate={(fields) => privacyPolicy(fields)} />;
}
