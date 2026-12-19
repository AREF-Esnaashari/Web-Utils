import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/tap-tempo",
    title: "Tap Tempo",
    description: "Tap in time with a beat to measure its tempo in BPM. Tap the button or Space key, clap into the microphone, or tap along to a file. Runs in your browser and uploads nothing.",
    keywords: [
        "tap tempo",
        "bpm tapper",
        "tap bpm counter",
        "tempo detector",
        "metronome",
        "beats per minute",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Measure BPM by tapping a button or pressing Space",
        "Tap along to a loaded audio or video file, or clap into the microphone",
        "Play a metronome click at the measured tempo",
        "Copy or download the tempo result",
        "Runs entirely in your browser; nothing is uploaded",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
