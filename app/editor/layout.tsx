import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/editor",
    title: "Online Text Editor with Tabs",
    description: "Notepad++-style text editor in the browser: tabs, syntax highlighting for Markdown, JSON, HTML, JavaScript, SQL, Python and more, and auto-save. Runs entirely in your browser.",
    keywords: ["text editor", "online text editor", "notepad online", "notepad++ online", "code editor", "Monaco editor", "editor with tabs"],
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
