import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/subtitle-sync-shifter",
    title: "Subtitle Sync Shifter",
    description: "Subtitle Sync Shifter runs in your browser. Files stay on this device. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "subtitle sync shifter",
        "subtitle",
        "sync",
        "shifter",
        "audio video tool",
        "online media converter",
        "browser media editor",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Process audio or video with Subtitle Sync Shifter",
        "Runs entirely in your browser",
        "Files and inputs never leave your device",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
