import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/git-command-reference",
    title: "GIT Command Reference",
    description: "Look up Git commands by name or keyword, browse them by category, and copy syntax and examples. Free, private, runs 100% in your browser.",
    keywords: [
        "git command reference",
        "git",
        "command",
        "reference",
        "developer tool",
        "online dev utility",
        "browser code tool",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Explain a pasted Git command, with or without arguments",
        "Search and browse commands by category",
        "Copy syntax and worked examples with one click",
        "Runs entirely in your browser — nothing you type is uploaded",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
