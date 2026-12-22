import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/uppercase",
    title: "Uppercase Converter",
    description: "Convert text to UPPERCASE instantly, with full Unicode support, copy and .txt download. Free, private and runs entirely in your browser.",
    keywords: [
        "uppercase",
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
        "Convert any text to UPPERCASE as you type",
        "Live output while you type, with copy and .txt download",
        "Unicode aware: accents, ß, Greek and Cyrillic convert correctly",
        "Runs entirely in your browser; text never leaves your device",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
