"use client";

import { VideoConverterPage } from "@/components/tool-kit/video-converter-tool";

export function Mp4ToWebmPage() {
    return <VideoConverterPage name="MP4 To WebM" description="Convert MP4 video to WebM in your browser. Files stay on this device." defaultFormat="webm" />;
}
