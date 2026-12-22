"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { linkInBio } from "@/lib/interactive-helpers";

const FIELDS: FormToolField[] = [
    {
        "id": "name",
        "label": "Name",
        "defaultValue": "Your Name"
    },
    {
        "id": "bio",
        "label": "Short bio",
        "type": "textarea",
        "defaultValue": "Designer and writer."
    },
    {
        "id": "links",
        "label": "Links (Label | URL, one per line)",
        "type": "textarea",
        "defaultValue": "Portfolio | https://example.com\nNewsletter | https://example.com/newsletter\nEmail me | mailto:you@example.com"
    },
    {
        "id": "theme",
        "label": "Theme",
        "type": "select",
        "defaultValue": "light",
        "options": [
            {
                "value": "light",
                "label": "Light"
            },
            {
                "value": "dark",
                "label": "Dark"
            }
        ]
    },
    {
        "id": "accent",
        "label": "Accent colour",
        "defaultValue": "#7c3aed"
    }
];

export function LinkInBioBuilderPage() {
    return <FormTool name="Link In Bio Builder" description="Build a simple link-in-bio page as a single HTML file you can host anywhere." fields={FIELDS} calculate={(fields) => linkInBio(fields)} />;
}
