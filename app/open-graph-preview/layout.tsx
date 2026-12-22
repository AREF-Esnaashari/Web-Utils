import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/open-graph-preview",
    title: "Open Graph Preview",
    description: "Paste page HTML or enter Open Graph tags to preview link cards for Facebook, X, LinkedIn and Slack, with missing-tag warnings. Free, private and runs in your browser.",
    keywords: [
        "open graph preview",
        "open",
        "graph",
        "preview",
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
        "Extracts og:, twitter: and fallback tags from pasted HTML",
        "Facebook, X, LinkedIn and Slack card previews",
        "Resolves relative image URLs",
        "Missing and overlong tag warnings",
        "Copy generated meta tags",
        "Runs entirely in your browser",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
