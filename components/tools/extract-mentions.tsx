"use client";

import { TextExtractorTool, type ExtractorToggle } from "@/components/tool-kit/text-extractor-tool";
import { extractMentionsFromText } from "@/lib/extract-mentions";

const TOGGLES: ExtractorToggle[] = [
    { id: "includeSymbol", label: "Keep the @ symbol", defaultValue: true },
    { id: "lowercase", label: "Lowercase handles", defaultValue: false },
];

export function ExtractMentionsPage() {
    return (
        <TextExtractorTool
            name="Extract Mentions"
            description="Pull every @mention out of tweets, comments or chat logs, count repeats and copy or download the handles. Email addresses are ignored. Nothing leaves this tab."
            noun={["mention", "mentions"]}
            placeholder={"Paste text containing @mentions, for example:\nThanks @jane_doe and @web.utils for the help!"}
            filename="extract-mentions.txt"
            toggles={TOGGLES}
            sortLabels={{ asc: "A to Z", desc: "Z to A" }}
            extract={extractMentionsFromText}
        />
    );
}
