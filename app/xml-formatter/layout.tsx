import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/xml-formatter",
    title: "XML Formatter & Viewer",
    description: "Pretty-print XML and inspect it with syntax highlighting. Free online XML formatter and viewer that runs entirely in your browser.",
    keywords: [
        "xml viewer",
        "xml formatter",
        "xml preview",
        "xml online",
        "online viewer",
        "syntax highlighting",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Format and preview XML in this browser",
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
