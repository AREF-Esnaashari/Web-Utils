import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/serp-snippet-preview",
    title: "SERP Snippet Preview",
    description: "Preview how a page title, URL and meta description appear in Google results on desktop and mobile, with pixel-width truncation. Free, private and runs in your browser.",
    keywords: [
        "serp snippet preview",
        "serp",
        "snippet",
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
        "Desktop and mobile Google result previews",
        "Pixel-width title and description truncation",
        "Breadcrumb URL display",
        "Length warnings and copy-ready meta tags",
        "Runs entirely in your browser",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
