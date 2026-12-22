import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/title-case",
    title: "Title Case Converter",
    description: "Convert text to Title Case with minor words lowercased and acronyms such as NASA kept intact. Free, private and runs entirely in your browser.",
    keywords: [
        "title case",
        "title",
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
        "Capitalise headlines with minor words (a, of, the) kept lowercase",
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
