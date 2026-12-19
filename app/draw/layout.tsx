import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/draw",
    title: "Diagram & Drawing Tool",
    description: "Create flowcharts, architecture diagrams, and whiteboards instantly in your browser.",
    keywords: ["drawing tool", "whiteboarding", "diagramming", "developer diagrams", "flowcharts", "architecture diagrams", "system design", "sketch"],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Draw flowcharts, architecture diagrams and whiteboards",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
