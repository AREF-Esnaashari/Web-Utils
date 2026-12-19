import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/youtube-chapters-formatter",
    title: "Youtube Chapters Formatter",
    description: "Normalize, shift, sort, and validate YouTube video chapter timestamps against YouTube's 0:00 start, 3-chapter, and 10-second duration rules directly in your browser.",
    keywords: [
        "youtube chapters formatter",
        "youtube timestamp generator",
        "youtube chapter validator",
        "video chapters formatter",
        "youtube description timestamps",
        "youtube creator tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Parse brackets, dashes, trailing timestamps, and hour-long timestamps",
        "Validate official YouTube chapter rules (0:00 start, 3+ chapters, 10s minimum)",
        "Shift all timestamps by a positive or negative second offset",
        "Sort chronologically, remove duplicates, and inspect chapter lengths",
        "Copy or download youtube-chapters.txt 100% locally in your browser",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
