import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/emoji-picker",
    title: "Emoji Picker",
    description: "Search and copy emoji by name or keyword, with skin tones, code points and HTML entities. Free, private and runs in your browser.",
    keywords: [
        "emoji picker",
        "emoji",
        "picker",
        "social media tool",
        "marketing utility",
        "link generator",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "UtilitiesApplication",
    featureList: [
        "300+ emoji in 9 categories",
        "Keyword search and skin tones",
        "Copy emoji, code point or entity",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
