"use client";

import { VideoConverterPage } from "@/components/tool-kit/video-converter-tool";

export function WebmToMp4Page() {
    return <VideoConverterPage name="WebM To MP4" description="Convert WebM video to MP4 in your browser. Files stay on this device." defaultFormat="mp4" />;
}
