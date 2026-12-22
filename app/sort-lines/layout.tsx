import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/sort-lines",
    title: "Sort Lines",
    description: "Sort lines alphabetically, naturally, numerically or by length, ascending or descending. Free, private and runs in your browser with no signup.",
    keywords: [
        "sort lines",
        "sort",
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
        "Alphabetical, natural, numeric and length sorting",
        "Ascending or descending order",
        "Optional case-sensitive comparison",
        "Remove empty lines while sorting",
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
