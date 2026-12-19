"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { hashtagSuggester } from "@/lib/tools/text";

export function HashtagSuggesterPage() {
    return (
        <TextTool
            name="Hashtag Suggester"
            description="Hashtag Suggester builds social or marketing text on this device."
            transform={(text, fields) => hashtagSuggester(text, fields)}
        />
    );
}
