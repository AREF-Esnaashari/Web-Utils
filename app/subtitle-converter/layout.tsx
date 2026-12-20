import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/subtitle-converter",
    title: "Subtitle Converter",
    description: "Convert subtitles between SRT, WebVTT (.vtt), ASS/SSA, YouTube SBV, and plain-text transcripts directly in your browser. Files never leave your device.",
    keywords: [
        "subtitle converter",
        "srt to vtt",
        "vtt to srt",
        "ass to srt",
        "sbv converter",
        "subtitle format converter",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Convert between SRT, WebVTT, ASS/SSA, YouTube SBV, and plain text",
        "Auto-detect input format or override manually",
        "Strip ASS override blocks and inline HTML/WebVTT cue tags",
        "Runs entirely in your browser with zero uploads",
        "Copy output or download in the target subtitle format",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
