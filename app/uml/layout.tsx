import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/uml",
    title: "UML Diagram Editor",
    description: "Write UML class, sequence, activity, state and use case diagrams as text and see them render live. Export SVG or PNG. Free, runs in your browser.",
    keywords: ["uml diagram editor", "uml diagram online", "class diagram generator", "sequence diagram generator", "use case diagram", "state diagram", "activity diagram", "mermaid editor", "text to uml"],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Class, sequence, activity, state and use case diagrams from text",
        "Live preview",
        "Export SVG or PNG",
        "Runs entirely in your browser",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
