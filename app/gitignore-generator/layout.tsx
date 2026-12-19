import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/gitignore-generator",
    title: "Gitignore Generator",
    description:
        "Generate clean .gitignore files from language, framework, editor, and OS templates (Node.js, Python, Next.js, Rust, Go, VS Code, macOS) plus custom rules. Free, private, runs 100% in your browser.",
    keywords: [
        "gitignore generator",
        "create gitignore",
        "gitignore templates",
        "node gitignore",
        "python gitignore",
        "nextjs gitignore",
        "developer tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "24 built-in .gitignore templates for languages, frameworks, secrets, editors, and operating systems",
        "One-click stack presets, search filter, and custom ignore pattern support",
        "Automatic duplicate-rule removal, section headers, and alphabetical sorting",
        "Copy or download a ready-to-commit .gitignore file directly in your browser",
        "Runs entirely in your browser — nothing is uploaded",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
