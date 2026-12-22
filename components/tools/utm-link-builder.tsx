"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { utmLink } from "@/lib/dev-helpers";

const FIELDS: FormToolField[] = [
    {
        "id": "url",
        "label": "Landing page URL",
        "type": "text",
        "defaultValue": "https://example.com/pricing"
    },
    {
        "id": "source",
        "label": "utm_source",
        "type": "text",
        "defaultValue": "newsletter"
    },
    {
        "id": "medium",
        "label": "utm_medium",
        "type": "text",
        "defaultValue": "email"
    },
    {
        "id": "campaign",
        "label": "utm_campaign",
        "type": "text",
        "defaultValue": "spring_sale"
    },
    {
        "id": "term",
        "label": "utm_term (optional)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "content",
        "label": "utm_content (optional)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "id",
        "label": "utm_id (optional)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "lowercase",
        "label": "Normalise values",
        "type": "select",
        "defaultValue": "yes",
        "options": [
            {
                "value": "yes",
                "label": "Lowercase, spaces to _"
            },
            {
                "value": "no",
                "label": "Keep as typed"
            }
        ]
    }
];

export function UtmLinkBuilderPage() {
    return <FormTool name="UTM Link Builder" description="Build campaign URLs with utm_source, utm_medium and utm_campaign." fields={FIELDS} calculate={(fields) => utmLink(fields)} />;
}
