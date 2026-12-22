import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/sentence-case",
    title: "Sentence Case Converter",
    description: "Convert text to Sentence case, capitalising the first letter of each sentence and the pronoun I. Free, private and runs entirely in your browser.",
    keywords: [
        "sentence case",
        "sentence",
        "case",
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
        "Capitalise the first letter of every sentence and line",
        "Keeps acronyms and mixed-case words such as NASA and iPhone",
        "Live output while you type, with copy and .txt download",
        "Unicode aware: accents, ß, Greek and Cyrillic convert correctly",
        "Runs entirely in your browser; text never leaves your device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
