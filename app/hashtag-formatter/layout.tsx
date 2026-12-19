import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";
const SPEC: ToolSeoSpec = {
    path: "/hashtag-formatter",
    title: "Hashtag Formatter",
    description: "Format and deduplicate hashtags in your browser.",
    keywords: ["hashtag formatter", "format hashtags", "remove duplicate hashtags"],
    applicationCategory: "UtilitiesApplication",
    featureList: ["Format hashtags from words or tags", "Remove duplicate hashtags", "Choose spaces or new lines", "Runs locally in your browser"],
};
export const metadata: Metadata = toolMetadata(SPEC);
export default function Layout({ children }: { children: React.ReactNode }) { return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>; }
