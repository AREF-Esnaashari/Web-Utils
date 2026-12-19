"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { quoteCardMaker } from "@/lib/tools/image";

export function QuoteCardMakerPage() {
    return (
        <FileTool
            name="Quote Card Maker"
            description="Quote Card Maker builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => quoteCardMaker(files, fields, text)}
        />
    );
}
