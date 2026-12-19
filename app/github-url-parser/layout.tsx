import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/github-url-parser",
    title: "Github URL Parser",
    description: "Parse a GitHub URL into its owner, repository, and resource type (issue, pull request, commit, release, tree or blob). Runs in your browser with nothing uploaded.",
    keywords: [
        "github url parser",
        "parse github url",
        "github repo url",
        "github issue url",
        "github pull request url",
        "github commit url",
        "url parser",
        "developer tool",
        "online dev utility",
        "free online tool",
        "client-side",
        "privacy first",
        "no signup",
        "web utils",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Split a GitHub URL into owner, repo and resource type",
        "Recognises repository, issue, pull request, commit, release, tree and blob URLs",
        "Shows issue and PR numbers, commit SHA, release tag and file path when present",
        "Accepts URLs with or without the https:// prefix",
        "Runs entirely in your browser",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
