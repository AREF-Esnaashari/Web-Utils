import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/html-validator",
    title: "HTML Validator",
    description: "Validate HTML in your browser: check for a missing DOCTYPE, missing html, head or body tags, mismatched closing tags and unclosed tags, with line numbers. Free, private, no uploads.",
    keywords: [
        "html validator",
        "html validation",
        "validate html online",
        "html checker",
        "unclosed tag checker",
        "missing doctype",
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
        "Check for a missing DOCTYPE and missing html, head or body tags",
        "Report mismatched closing tags and unclosed tags with line and column",
        "Valid and invalid samples to try",
        "Copy the validation report",
        "Runs entirely in your browser — markup never leaves your device",
        "Free, no signup",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
