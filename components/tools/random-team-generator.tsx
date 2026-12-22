"use client";

import { Button } from "@/components/ui/button";
import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { makeTeams } from "@/lib/random-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "by",
        "label": "Split by",
        "kind": "select",
        "defaultValue": "count",
        "options": [
            {
                "value": "count",
                "label": "Number of teams"
            },
            {
                "value": "size",
                "label": "Team size"
            }
        ]
    },
    {
        "id": "n",
        "label": "Number",
        "kind": "number",
        "defaultValue": "2"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: makeTeams(text, values) };
}

export function RandomTeamGeneratorPage() {
    return (
        <LiveTextTool
            name="Random Team Generator"
            description="Split a list of names into random, balanced teams."
            options={OPTIONS}
            compute={compute}
            filename="random-team-generator.txt"
            extraActions={(refresh) => (
                <Button type="button" variant="outline" size="sm" onClick={refresh}>
                    Shuffle again
                </Button>
            )}
        />
    );
}
