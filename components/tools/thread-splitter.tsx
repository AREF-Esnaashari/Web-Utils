"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { threadSplitter } from "@/lib/tools/text";

export function ThreadSplitterPage() {
    return (
        <TextTool
            name="Thread Splitter"
            description="Thread Splitter builds social or marketing text on this device."
            transform={(text, fields) => threadSplitter(text, fields)}
        />
    );
}
