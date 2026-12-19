"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { speakerTest } from "@/lib/tools/audio";

export function SpeakerTestPage() {
    return (
        <FileTool
            name="Speaker Test"
            description="Speaker Test works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => speakerTest(files, fields, text)}
        />
    );
}
