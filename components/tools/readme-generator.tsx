"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { readme } from "@/lib/dev-helpers";

const FIELDS: FormToolField[] = [
    {
        "id": "name",
        "label": "Project name",
        "type": "text",
        "defaultValue": "my-project"
    },
    {
        "id": "description",
        "label": "Description",
        "type": "text",
        "defaultValue": "A short description of what it does."
    },
    {
        "id": "repo",
        "label": "GitHub repo (owner/name, optional)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "features",
        "label": "Features (separate with ;)",
        "type": "text",
        "defaultValue": "Fast; Private; Free"
    },
    {
        "id": "install",
        "label": "Install command (optional)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "usage",
        "label": "Usage command (optional)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "license",
        "label": "License",
        "type": "text",
        "defaultValue": "MIT"
    },
    {
        "id": "author",
        "label": "Author (optional)",
        "type": "text",
        "defaultValue": ""
    }
];

export function ReadmeGeneratorPage() {
    return <FormTool name="README Generator" description="Generate a README.md with description, features, install, usage and license." fields={FIELDS} calculate={(fields) => readme(fields)} />;
}
