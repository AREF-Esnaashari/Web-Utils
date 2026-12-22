"use client";

import { TextExtractorTool, type ExtractorToggle } from "@/components/tool-kit/text-extractor-tool";
import { extractHashtagsFromText } from "@/lib/extract-hashtags";

const TOGGLES: ExtractorToggle[] = [
    { id: "includeSymbol", label: "Keep the # symbol", defaultValue: true },
    { id: "lowercase", label: "Lowercase tags", defaultValue: false },
];

export function ExtractHashtagsPage() {
    return (
        <TextExtractorTool
            name="Extract Hashtags"
            description="Pull every #hashtag out of posts, captions or comments in any language, count repeats and copy or download the tags. Nothing leaves this tab."
            noun={["hashtag", "hashtags"]}
            placeholder={"Paste text containing hashtags, for example:\nShipping day! #webdev #JavaScript #opensource"}
            filename="extract-hashtags.txt"
            toggles={TOGGLES}
            sortLabels={{ asc: "A to Z", desc: "Z to A" }}
            extract={extractHashtagsFromText}
        />
    );
}
