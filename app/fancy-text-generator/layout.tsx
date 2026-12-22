import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/fancy-text-generator",
    title: "Fancy Text Generator",
    description: "Turn plain text into bold, italic, script, bubble, small caps, fullwidth and other Unicode styles you can paste anywhere. Free, private and runs in your browser.",
    keywords: [
        "fancy text generator",
        "fancy",
        "text",
        "generator",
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
        "18 Unicode text styles",
        "Live preview of every style",
        "One-click copy",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
