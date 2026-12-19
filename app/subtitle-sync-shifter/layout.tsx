import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/subtitle-sync-shifter",
    title: "Subtitle Sync Shifter",
    description: "Shift and align SRT, VTT, ASS and SSA subtitle timings in your browser. Files stay on this device.",
    keywords: [
        "subtitle sync shifter",
        "shift subtitles",
        "subtitle offset",
        "sync subtitles with video",
        "srt shifter",
        "vtt shifter",
        "ass subtitle editor",
        "subtitle timing",
        "audio video tool",
        "browser media editor",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Shift every subtitle cue by a positive or negative offset",
        "Align the first cue to a target time and keep the rest in sync",
        "Supports SRT, VTT, ASS and SSA files",
        "Preview and download the shifted subtitle file",
        "Runs entirely in your browser",
        "Files and inputs never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
