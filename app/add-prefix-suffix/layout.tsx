import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/add-prefix-suffix",
    title: "Add Prefix Suffix",
    description: "Add text to the start and/or end of every line, such as quotes, commas or bullet marks. Free, private and runs in your browser with no signup.",
    keywords: [
        "add prefix suffix",
        "add",
        "prefix",
        "suffix",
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
        "Add a prefix, a suffix or both",
        "Wrap lines in quotes or add trailing commas",
        "Optionally skip empty lines",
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
