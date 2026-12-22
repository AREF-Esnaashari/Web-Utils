"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { decodeHtmlEntities } from "@/lib/text-tools";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: decodeHtmlEntities(text) };
}

export function HtmlEntityDecoderPage() {
    return (
        <LiveTextTool
            name="HTML Entity Decoder"
            description="Decode HTML entities like &amp;, &#39; and &eacute; to characters."
            options={OPTIONS}
            compute={compute}
            filename="html-entity-decoder.txt"
        />
    );
}
