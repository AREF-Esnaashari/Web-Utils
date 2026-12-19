import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";
const SPEC: ToolSeoSpec = { path: "/fancy-to-plain-text", title: "Fancy to Plain Text", description: "Normalize compatible styled Unicode text to plain text in your browser.", keywords: ["fancy to plain text", "unicode normalization", "remove fancy text"], applicationCategory: "UtilitiesApplication", featureList: ["Normalize styled Unicode text", "Optionally remove strike and underline overlays", "Copy plain text", "Runs locally in your browser"] };
export const metadata: Metadata = toolMetadata(SPEC);
export default function Layout({ children }: { children: React.ReactNode }) { return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>; }
