import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/reading-time-calculator",
    title: "Reading Time Calculator",
    description: "Estimate how long text takes to read silently or aloud at a speed you choose. Free, private and runs in your browser with no signup.",
    keywords: [
        "reading time calculator",
        "reading",
        "time",
        "calculator",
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
        "Silent reading time estimate",
        "Speaking time for talks and videos",
        "Adjustable words-per-minute speeds",
        "Word, sentence and paragraph totals",
        "Runs entirely in your browser",
        "Text never leaves your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
