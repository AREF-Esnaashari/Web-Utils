import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/social-character-counter",
    title: "Social Character Counter",
    description: "Social Character Counter runs in your browser. Files stay on this device. Free, private, runs 100% in your browser with no file uploads.",
    keywords: [
        "social character counter",
        "social",
        "character",
        "counter",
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
        "Build social and marketing assets with Social Character Counter",
        "Runs entirely in your browser",
        "Files and inputs never leave your device",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
