import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";
const SPEC: ToolSeoSpec = { path: "/split-bill-calculator", title: "Split Bill Calculator", description: "Split a bill and optional tip evenly with accurate cent rounding in your browser.", keywords: ["split bill calculator", "split bill with tip", "bill sharing"], applicationCategory: "UtilitiesApplication", featureList: ["Split a bill evenly", "Add a tip percentage", "Distribute remainder cents exactly", "Runs locally in your browser"] };
export const metadata: Metadata = toolMetadata(SPEC);
export default function Layout({ children }: { children: React.ReactNode }) { return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>; }
