import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/video-editor",
    title: "Video Editor",
    description: "Trim a video and adjust brightness, contrast, saturation, rotation, and flip — then export the clip as WebM. Runs entirely in your browser, nothing is uploaded.",
    keywords: [
        "video editor",
        "trim video online",
        "video cropper",
        "video filter online",
        "rotate video online",
        "flip video online",
        "webm export",
        "browser video editor",
        "free video trimmer",
    ],
    applicationCategory: "MultimediaApplication",
    featureList: [
        "Trim video clips by dragging in/out points",
        "Adjust brightness, contrast, and saturation",
        "Rotate in 90° steps and flip horizontally or vertically",
        "Grayscale, sepia, and invert filters",
        "Export the trimmed clip as WebM",
        "Runs entirely client-side — no upload",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
