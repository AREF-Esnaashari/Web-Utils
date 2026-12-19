import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/video-to-mp3",
    title: "Video To MP3",
    description:
        "Extract audio tracks from video and audio files (MP4, WebM, MOV, MKV, WAV, M4A, OGG) and encode real MP3 files at 64–320 kbps in your browser. Files stay on this device.",
    keywords: [
        "video to mp3",
        "extract audio from video",
        "mp4 to mp3",
        "webm to mp3",
        "mov to mp3",
        "browser mp3 converter",
        "audio extractor",
        "offline mp3 encoder",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Extract audio tracks from video or audio files and encode real MPEG MP3 files in your browser",
        "Choose 64–320 kbps MP3 bitrate, mono/stereo channel mixdown, start/end trim range, and peak normalization",
        "Encode off the main thread in a Web Worker with live progress and cancellation support",
        "Preview the resulting MP3 track in-page before downloading",
        "100% client-side — videos and audio never leave your device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
