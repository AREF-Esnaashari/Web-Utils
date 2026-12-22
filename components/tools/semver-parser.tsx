"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { parseSemver } from "@/lib/dev-codecs";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "stats", rows: parseSemver(text) };
}

export function SemverParserPage() {
    return (
        <LiveTextTool
            name="Semver Parser"
            description="Parse a semantic version into major, minor, patch, pre-release and build."
            options={OPTIONS}
            compute={compute}
            filename="semver-parser.txt"
        />
    );
}
