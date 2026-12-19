import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/android-xml-viewer",
    title: "Android XML Layout Viewer",
    description: "Preview Android XML layout files with attribute-aware highlighting. Free online Android layout viewer that runs entirely in your browser.",
    keywords: [
        "android xml viewer",
        "android xml formatter",
        "android xml preview",
        "android xml online",
        "online viewer",
        "syntax highlighting",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Format and preview Android XML in this browser",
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
