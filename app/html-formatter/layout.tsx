import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/html-formatter",
    title: "HTML Formatter",
    description: "Format HTML online: paste markup and get it indented and readable, with inline text kept on one line. Free, private, runs 100% in your browser with no uploads.",
    keywords: [
        "html formatter",
        "html beautifier",
        "indent html",
        "format html online",
        "html",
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
        "Indent nested HTML tags with 2 spaces, 4 spaces or tabs",
        "Keep text-only and inline elements on one line",
        "Copy the formatted HTML or download it as a .html file",
        "Runs entirely in your browser — markup never leaves your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
