import type { Metadata } from "next";
import { ToolSeoLayout, toolMetadata, type ToolSeoSpec } from "@/lib/seo/tool-seo";

const SPEC: ToolSeoSpec = {
    path: "/html-preview",
    title: "HTML Viewer & Live Preview",
    description: "Preview HTML as you type, with one-click Bootstrap 5 and Tailwind CSS, then open the result full page. Free online HTML viewer that runs in your browser.",
    keywords: [
        "html viewer",
        "html formatter",
        "html preview",
        "html online",
        "online viewer",
        "syntax highlighting",
    ],
    applicationCategory: "DeveloperApplication",
    featureList: [
        "Format and preview HTML in this browser",
        "Syntax highlighting",
        "Nothing is uploaded",
        "Free, no signup",
        "Runs entirely client-side",
    ],
};

export const metadata: Metadata = toolMetadata(SPEC);

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ToolSeoLayout spec={SPEC}>{children}</ToolSeoLayout>;
}
