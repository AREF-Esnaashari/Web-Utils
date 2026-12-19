"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { textToSpeech } from "@/lib/tools/audio";

export function TextToSpeechPage() {
    return (
        <FileTool
            name="Text To Speech"
            description="Text To Speech works with audio or video in this browser."
            accept="audio/*,video/*"
            multiple={false}
            runTool={(files, fields, text) => textToSpeech(files, fields, text)}
        />
    );
}
