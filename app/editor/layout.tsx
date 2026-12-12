import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/editor",
    title: "Code Editor & Formatter",
    description: "Browser-based code editor with syntax highlighting and formatting for JSON, YAML, HTML, JavaScript, TypeScript, SQL, Markdown and more. Runs entirely in your browser.",
    keywords: ["code editor", "online editor", "JSON formatter", "syntax highlighter", "Monaco editor", "browser IDE", "code formatter"],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Edit JSON, YAML, HTML, JavaScript, TypeScript, SQL and Markdown",
        "Syntax highlighting and formatting",
        "Runs entirely in your browser",
        "Nothing is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
