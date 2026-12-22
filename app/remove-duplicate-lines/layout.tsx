import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/remove-duplicate-lines",
    title: "Remove Duplicate Lines",
    description: "Delete repeated lines and keep the first or last copy, with case and whitespace options. Free, private and runs in your browser with no signup.",
    keywords: [
        "remove duplicate lines",
        "remove",
        "duplicate",
        "lines",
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
        "Keep the first or last occurrence",
        "Case-insensitive matching",
        "Ignore surrounding whitespace",
        "Shows how many lines were removed",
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
