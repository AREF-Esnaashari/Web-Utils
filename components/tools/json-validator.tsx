"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { validateJson } from "@/lib/data-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "stats", rows: validateJson(text) };
}

export function JsonValidatorPage() {
    return (
        <LiveTextTool
            name="JSON Validator"
            description="Check whether JSON is valid and find the line and column of errors."
            options={OPTIONS}
            compute={compute}
            filename="json-validator.txt"
        />
    );
}
