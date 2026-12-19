"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { extractUrls } from "@/lib/tools/text";

export function ExtractUrlsPage() {
    return (
        <TextTool
            name="Extract Urls"
            description="Extract Urls transforms pasted text on this device."
            transform={(text, fields) => extractUrls(text, fields)}
        />
    );
}
