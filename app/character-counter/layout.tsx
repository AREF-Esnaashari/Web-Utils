import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/character-counter",
    title: "Character Counter",
    description: "Count characters with and without spaces, plus letters, digits, words and bytes, against an optional limit. Free, private and runs in your browser with no signup.",
    keywords: [
        "character counter",
        "character",
        "counter",
        "text utility",
        "online text tool",
        "word text processor",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Characters with and without spaces",
        "Letters, digits, spaces and punctuation",
        "Emoji-aware counting",
        "UTF-8 byte size",
        "Optional character limit with characters left",
        "Runs entirely in your browser",
        "Text never leaves your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
