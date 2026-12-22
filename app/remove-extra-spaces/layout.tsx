import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/remove-extra-spaces",
    title: "Remove Extra Spaces",
    description: "Collapse repeated spaces into one, keeping your line breaks intact. Free, private and runs in your browser with no signup.",
    keywords: [
        "remove extra spaces",
        "remove",
        "extra",
        "spaces",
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
        "Collapse double spaces into one",
        "Convert tabs and non-breaking spaces",
        "Keeps line breaks",
        "Fix spaces before punctuation",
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
