import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/voice-recorder",
    title: "Voice Recorder",
    description:
        "Record microphone audio directly in your browser with device selection, pause/resume, live waveform meter, and lossless 16-bit WAV or WebM/OGG export. Nothing is uploaded.",
    keywords: [
        "voice recorder",
        "online audio recorder",
        "record microphone in browser",
        "wav voice recorder",
        "free online tool",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Select any connected microphone by name with echo cancellation, noise suppression, and auto gain controls",
        "Live input waveform visualization and dBFS level monitor during recording",
        "Pause, resume, and stop with instant waveform preview and audio playback",
        "Export recordings locally as lossless 16-bit PCM WAV or browser-native WebM/OGG",
        "Runs 100% locally in your browser — audio never leaves your device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
