import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/word-counter",
    title: "Word Counter",
    description: "Count words, characters, lines and reading time in this tab. Nothing is uploaded.",
    keywords: ["word counter", "character counter", "line counter", "reading time calculator"],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "Count words, characters and lines",
        "Estimate reading time",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
