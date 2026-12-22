"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { conventionalCommit } from "@/lib/dev-helpers";

const FIELDS: FormToolField[] = [
    {
        "id": "type",
        "label": "Type",
        "type": "select",
        "defaultValue": "feat",
        "options": [
            {
                "value": "feat",
                "label": "feat"
            },
            {
                "value": "fix",
                "label": "fix"
            },
            {
                "value": "docs",
                "label": "docs"
            },
            {
                "value": "style",
                "label": "style"
            },
            {
                "value": "refactor",
                "label": "refactor"
            },
            {
                "value": "perf",
                "label": "perf"
            },
            {
                "value": "test",
                "label": "test"
            },
            {
                "value": "build",
                "label": "build"
            },
            {
                "value": "ci",
                "label": "ci"
            },
            {
                "value": "chore",
                "label": "chore"
            },
            {
                "value": "revert",
                "label": "revert"
            }
        ]
    },
    {
        "id": "scope",
        "label": "Scope (optional)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "description",
        "label": "Description",
        "type": "text",
        "defaultValue": "add dark mode toggle"
    },
    {
        "id": "body",
        "label": "Body (optional)",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "breaking",
        "label": "Breaking change",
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
    },
    {
        "id": "breakingNote",
        "label": "Breaking change note",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "issues",
        "label": "Closes issues (e.g. 12, 34)",
        "type": "text",
        "defaultValue": ""
    }
];

export function ConventionalCommitBuilderPage() {
    return <FormTool name="Conventional Commit Builder" description="Build a Conventional Commits message with type, scope, body and footers." fields={FIELDS} calculate={(fields) => conventionalCommit(fields)} />;
}
