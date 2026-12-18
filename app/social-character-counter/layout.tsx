import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/social-character-counter",
    title: "Social Character Counter",
    description: "Check live character, grapheme, hashtag, mention, and X URL-weighted counts against X/Twitter, Bluesky, Threads, Mastodon, Instagram, LinkedIn, TikTok, and YouTube limits.",
    keywords: [
        "social character counter",
        "twitter character counter",
        "bluesky character limit",
        "linkedin character counter",
        "instagram caption counter",
        "social media counter",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Live character, grapheme, UTF-8 byte, word, hashtag, and URL metrics",
        "Accurate X/Twitter 23-character t.co URL weighting and Bluesky grapheme counting",
        "Preview-fold indicators for Instagram (~125), LinkedIn (~210), TikTok, and YouTube",
        "Zero uploads — copy post, copy summary, or download report.txt in your browser",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
