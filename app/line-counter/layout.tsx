import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/line-counter",
    title: "Line Counter",
    description: "Count total, non-empty, empty and unique lines, plus line lengths. Free, private and runs in your browser with no signup.",
    keywords: [
        "line counter",
        "line",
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
        "Total, non-empty and empty lines",
        "Unique line count",
        "Longest and average line length",
        "Handles Windows and Unix line endings",
        "Runs entirely in your browser",
        "Text never leaves your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
