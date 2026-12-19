import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/svg-viewer",
    title: "SVG Viewer & Editor",
    description: "Paste SVG code and preview the graphic instantly next to the highlighted markup, then download it. Free SVG viewer that runs in your browser.",
    keywords: [
        "svg viewer",
        "svg formatter",
        "svg preview",
        "svg online",
        "online viewer",
        "syntax highlighting",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Format and preview SVG in this browser",
        "Syntax highlighting",
        "Nothing is uploaded",
        "Free, no signup",
        "Runs entirely client-side",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
