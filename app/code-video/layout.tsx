import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/code-video",
    title: "Code Typing Video Generator",
    description: "Turn any code snippet into a typing-animation video. Pick a theme, speed, and resolution, then export as 4K/120fps MP4 or a PNG — all in your browser.",
    keywords: [
        "code video generator",
        "coding typing animation",
        "code snippet video",
        "programming video maker",
        "code to video",
        "carbon alternative",
        "4k code video",
        "code screenshot",
        "code to mp4",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Typing-animation video export up to 4K at 120fps (MP4)",
        "PNG export of the fully-typed code block",
        "Syntax highlighting for 20+ languages",
        "Adjustable typing speed, syntax theme, and background",
        "Runs entirely client-side — no upload",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
