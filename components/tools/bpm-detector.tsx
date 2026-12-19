"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { bpmDetector } from "@/lib/tools/audio";

export function BpmDetectorPage() {
    return (
        <FileTool
            name="Bpm Detector"
            description="Bpm Detector works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => bpmDetector(files, fields, text)}
        />
    );
}
