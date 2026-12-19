"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { voiceRecorder } from "@/lib/tools/audio";

export function VoiceRecorderPage() {
    return (
        <FileTool
            name="Voice Recorder"
            description="Voice Recorder works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => voiceRecorder(files, fields, text)}
        />
    );
}
