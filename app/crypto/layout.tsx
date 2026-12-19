import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/crypto",
    title: "UUID Generator",
    description: "Generate secure UUIDs (v4) instantly. Free online developer tool for cryptographic identifiers.",
    keywords: ["uuid generator", "guid generator", "crypto tools", "random string", "developer tools"],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Generate UUID v4 identifiers",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
