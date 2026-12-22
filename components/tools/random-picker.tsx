"use client";

import { Button } from "@/components/ui/button";
import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { pickFromList } from "@/lib/random-tools";

const OPTIONS: LiveTextOption[] = [
    {
        "id": "count",
        "label": "How many to pick",
        "kind": "number",
        "defaultValue": "1"
    },
    {
        "id": "repeat",
        "label": "Allow the same item twice",
        "kind": "checkbox",
        "defaultValue": "false"
    }
];

function compute(text: string, values: Record<string, string>): LiveTextResult {
    return { kind: "text", text: pickFromList(text, values) };
}

export function RandomPickerPage() {
    return (
        <LiveTextTool
            name="Random Picker"
            description="Pick one or more random items from a list."
            options={OPTIONS}
            compute={compute}
            filename="random-picker.txt"
            extraActions={(refresh) => (
                <Button type="button" variant="outline" size="sm" onClick={refresh}>
                    Pick again
                </Button>
            )}
        />
    );
}
