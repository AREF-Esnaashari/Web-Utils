import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/video-to-gif",
    title: "Video To GIF",
    description: "Turn a clip from a video into an animated GIF. Nothing is uploaded.",
    keywords: ["video to gif", "convert video to gif", "mp4 to gif", "make gif from video"],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Turn a clip from a video into an animated GIF",
        "Choose the clip range, frame rate and output width, with an optional loop",
        "Download the GIF named after the source video",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
