import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";
const SPEC: ToolSeoSpec = { path: "/meta-tag-generator", title: "Meta Tag Generator", description: "Generate escaped HTML and Open Graph meta tags locally in your browser.", keywords: ["meta tag generator", "Open Graph", "HTML metadata"], applicationCategory: "UtilitiesApplication", featureList: ["Generate title and description tags", "Add canonical and Open Graph URLs", "Escape HTML safely", "Runs locally in your browser"] };
export const metadata: Metadata = toolMetadata(SPEC);
export default function Layout({ children }: { children: React.ReactNode }) { return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>; }
