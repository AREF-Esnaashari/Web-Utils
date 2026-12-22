import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/sentence-counter",
    title: "Sentence Counter",
    description: "Count sentences and see average, longest and shortest sentence length. Free, private and runs in your browser with no signup.",
    keywords: [
        "sentence counter",
        "sentence",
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
        "Sentence count that skips abbreviations and decimals",
        "Average words per sentence",
        "Longest and shortest sentence",
        "Question and exclamation counts",
        "Runs entirely in your browser",
        "Text never leaves your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
