import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/webcam-recorder",
    title: "Webcam Recorder",
    description:
        "Record webcam video and microphone audio directly in your browser with device selection, resolution and bitrate presets, pause/resume, and local download. Nothing is uploaded.",
    keywords: [
        "webcam recorder",
        "record webcam online",
        "camera video recorder",
        "browser webcam recorder",
        "free online tool",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Select any connected camera and microphone by name, or record video-only",
        "Target 480p, 720p, 1080p, or 4K resolution and Compact, Standard, or High Quality bitrate",
        "Live camera preview with mirror toggle, audio input meter, pause/resume, and elapsed timer",
        "Instant local video playback and timestamped WebM/MP4 download",
        "Runs 100% locally in your browser — recordings never leave your device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
