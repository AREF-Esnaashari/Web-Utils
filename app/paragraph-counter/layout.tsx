import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/paragraph-counter",
    title: "Paragraph Counter",
    description: "Count paragraphs separated by blank lines or single line breaks, with words per paragraph. Free, private and runs in your browser with no signup.",
    keywords: [
        "paragraph counter",
        "paragraph",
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
        "Paragraphs split by blank lines or line breaks",
        "Words and sentences totals",
        "Average, longest and shortest paragraph",
        "Runs entirely in your browser",
        "Text never leaves your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
