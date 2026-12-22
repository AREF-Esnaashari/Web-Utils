import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/caption-formatter",
    title: "Caption Formatter",
    description: "Format social media captions with kept line breaks, tidy hashtags and per-platform length and preview limits. Free, private and runs in your browser.",
    keywords: [
        "caption formatter",
        "caption",
        "formatter",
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
        "Keeps blank lines on Instagram",
        "Hashtag cleanup and dedupe",
        "Per-platform limits and preview cut",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
