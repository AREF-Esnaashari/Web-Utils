import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/video-converter",
    title: "Video Converter",
    description: "Convert video files between browser-supported formats or extract audio as WAV. Nothing is uploaded. Free, private, runs in your browser.",
    keywords: [
        "video converter",
        "convert video",
        "video to webm",
        "video to mp4",
        "video to wav",
        "extract audio from video",
        "browser video converter",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Convert video to WebM, MP4 or WAV audio",
        "Choose resolution, frame rate and quality",
        "Keep or drop the audio track",
        "Preview and download the converted file",
        "Runs entirely in your browser",
        "Files and inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
