import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/thread-splitter",
    title: "Thread Splitter",
    description: "Split long drafts into numbered social threads formatted for X/Twitter (280), Bluesky (300), Threads (500), Mastodon (500), or custom limits directly in your browser.",
    keywords: [
        "thread splitter",
        "twitter thread maker",
        "x thread splitter",
        "bluesky thread formatter",
        "threads post splitter",
        "social post splitter",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Presets for X/Twitter (280), Bluesky (300), Threads (500), Mastodon (500), and custom limits",
        "Smart sentence/paragraph splitting plus manual --- split dividers",
        "Automatic 1/N numbering reservation so posts stay within character limits",
        "Accurate X/Twitter 23-character t.co URL length counting",
        "One-click per-post copy, full-thread copy, and .txt download in your browser",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
