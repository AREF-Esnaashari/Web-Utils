"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { gitBranchName } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "type",
        "label": "Prefix",
        "kind": "select",
        "defaultValue": "feature",
        "options": [
            {
                "value": "feature",
                "label": "feature/"
            },
            {
                "value": "fix",
                "label": "fix/"
            },
            {
                "value": "bugfix",
                "label": "bugfix/"
            },
            {
                "value": "hotfix",
                "label": "hotfix/"
            },
            {
                "value": "chore",
                "label": "chore/"
            },
            {
                "value": "docs",
                "label": "docs/"
            },
            {
                "value": "none",
                "label": "None"
            }
        ]
    },
    {
        "id": "ticket",
        "label": "Ticket ID (optional)",
        "kind": "text",
        "defaultValue": "",
        "hint": "e.g. WU-123"
    },
    {
        "id": "max",
        "label": "Maximum length",
        "kind": "number",
        "defaultValue": "60"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: gitBranchName(text, values) };
}

export function GitBranchNameGeneratorPage() {
    return (
        <LiveTextTool
            name="Git Branch Name Generator"
            description="Turn issue titles into clean git branch names."
            options={OPTIONS}
            compute={compute}
            filename="git-branch-name-generator.txt"
        />
    );
}
