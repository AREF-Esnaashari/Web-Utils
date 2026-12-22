import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/line-numbers",
    title: "Line Numbers",
    description: "Add line numbers to text with a custom start, step, separator and padding. Free, private and runs in your browser with no signup.",
    keywords: [
        "line numbers",
        "line",
        "numbers",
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
        "Custom start number and step",
        "Dot, parenthesis, colon, dash, tab or space separator",
        "Pad numbers to an equal width",
        "Skip numbering on empty lines",
        "Live output with copy and download",
        "Runs entirely in your browser",
        "Text never leaves your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
