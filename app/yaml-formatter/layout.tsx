import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/yaml-formatter",
    title: "YAML Formatter & Validator",
    description: "Validate and re-indent YAML online with syntax highlighting. Free YAML formatter that runs entirely in your browser, so nothing is uploaded.",
    keywords: [
        "yaml viewer",
        "yaml formatter",
        "yaml preview",
        "yaml online",
        "online viewer",
        "syntax highlighting",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Format and preview YAML in this browser",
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
