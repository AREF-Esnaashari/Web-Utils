import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/screen-recorder",
    title: "Screen Recorder",
    description: "Record your screen in the browser and download it as a WebM video. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "screen recorder",
        "record screen online",
        "screen capture",
        "video recorder",
        "audio video tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Capture a screen, window or tab with the browser capture picker",
        "Stop recording manually, or it stops automatically after 60 seconds",
        "Preview the clip and download it as a WebM file",
        "Runs entirely in your browser — recordings never leave your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
