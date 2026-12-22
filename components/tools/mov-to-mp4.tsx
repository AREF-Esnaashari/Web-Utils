"use client";

import { VideoConverterPage } from "@/components/tool-kit/video-converter-tool";

export function MovToMp4Page() {
    return <VideoConverterPage name="MOV To MP4" description="Convert MOV video to MP4 in your browser. Files stay on this device." defaultFormat="mp4" />;
}
